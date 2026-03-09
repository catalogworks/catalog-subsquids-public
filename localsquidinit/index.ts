/// localsquidinit
/// This script is used to set up a local squidward forked mainnet environment. The script sets up a temporary postgres container,
/// imports the latest dump file, and calculates the minimum block height required for the fork. The minimum block height is then
/// set as an environment variable in ./hasura/.env and the container is removed.

import { IDatabase, IMain } from "pg-promise";
import * as dotenv from "dotenv";
import Docker from "dockerode";
import shell from "shelljs";
import fs from "fs";
import path from "path";
const waitOn = require("wait-on");

dotenv.config();

const docker = new Docker({
  socketPath: process.env.DOCKER_SOCKET_PATH || "/var/run/docker.sock",
});
const DATABASE_NAME = "temp_db"; // Temporary database name
const USERNAME = "postgres"; // Default postgres username
const PASSWORD = "password"; // Default postgres password
const DUMP_FILE_PATH = path.resolve(
  __dirname,
  process.env.DUMP_FILE_PATH ||
    "../hasura/Docker/docker-entrypoint-initdb.d/latest.dump"
);
const POSTGRES_IMAGE = "postgres"; // Docker postgres image
const POSTGRES_PORT = 6967;

const pgp: IMain = require("pg-promise")();
let db: IDatabase<any>;

const checkDatabaseConnection = async (config: any) => {
  try {
    db = pgp(config);
    await db.connect();
    return true;
  } catch (err) {
    console.log("Database connection failed, retrying in 5 seconds...");
    await new Promise((resolve) => setTimeout(resolve, 5000));
    return false;
  }
};
console.log("Pulling the Postgres image...");
docker.pull(POSTGRES_IMAGE, function (err: any, stream: any) {
  docker.modem.followProgress(stream, onFinished, onProgress);

  function onFinished(err: any, output: any) {
    if (err) {
      console.error("Error pulling Postgres image:", err);
    } else {
      console.log(
        "Successfully pulled Postgres image. Starting Postgres container..."
      );
      startPostgresContainer().then(async (container) => {
        const config = {
          host: "localhost",
          port: POSTGRES_PORT,
          database: DATABASE_NAME,
          user: USERNAME,
          password: PASSWORD,
        };

        let isDatabaseConnected = false;
        while (!isDatabaseConnected) {
          isDatabaseConnected = await checkDatabaseConnection(config);
        }

        await waitOn({ resources: [`tcp:${config.host}:${config.port}`] });
        db = pgp(config);

        // Import data from the dump file
        console.log("Importing data from the dump file...");
        shell.exec(
          `docker exec -i ${container.id} pg_restore -U ${USERNAME} -d ${DATABASE_NAME} < ${DUMP_FILE_PATH}`
        );

        getMinBlockHeight()
          .then((minBlockHeight) => {
            console.log("Min block height:", minBlockHeight);
            // Setting the environment variable
            process.env["MIN_BLOCK_HEIGHT"] = minBlockHeight.toString();

            const envFilePath = path.resolve(__dirname, "../localarchive/.env");
            const envKey = "MIN_BLOCK_HEIGHT";
            const envValue = minBlockHeight.toString();

            // Read the existing env file
            let envData = "";
            if (fs.existsSync(envFilePath)) {
              envData = fs.readFileSync(envFilePath, "utf8");
            } else {
              console.error(
                `Error: .env file does not exist at ${envFilePath}`
              );
            }

            // Update or create the key-value pair
            let updatedEnvData = "";
            const envLines = envData.split("\n");
            let keyFound = false;
            for (const line of envLines) {
              if (line.startsWith(envKey + "=")) {
                updatedEnvData += `${envKey}=${envValue}\n`;
                keyFound = true;
              } else {
                updatedEnvData += line + "\n";
              }
            }
            if (!keyFound) {
              updatedEnvData += `${envKey}=${envValue}\n`;
            }

            // Write the updated env data to the file
            fs.writeFileSync(envFilePath, updatedEnvData.trim());

            // Disconnect from the database
            pgp.end();

            // Remove the container
            console.log("Removing the container...");
            stopPostgresContainer(container);
          })
          .catch((err) => console.error(err));
      });
    }
  }

  function onProgress(event: any) {
    console.log(event);
  }
});

const startPostgresContainer = async () => {
  console.log("Starting Postgres container...");
  const container = await docker.createContainer({
    Image: POSTGRES_IMAGE,
    Env: [`POSTGRES_PASSWORD=${PASSWORD}`, `POSTGRES_DB=${DATABASE_NAME}`],
    ExposedPorts: { "5432/tcp": {} },
    HostConfig: {
      PortBindings: { "5432/tcp": [{ HostPort: "6967" }] },
      Binds: [`${DUMP_FILE_PATH}:/dumpfile`],
    },
  });
  await container.start();
  return container;
};

const stopPostgresContainer = async (container: Docker.Container) => {
  console.log("Stopping Postgres container...");
  await container.stop();
  await container.remove();
};

const getMinBlockHeight = async () => {
  const schemas = [
    "zorav1",
    "zorav2",
    "zorav3",
    "zorav3auctions",
    "tokens",
    "catalog",
  ];
  let minBlockHeight = Infinity;

  for (let schema of schemas) {
    // Query the block height
    const res = await db.any(
      `SELECT MIN(height) as max_height FROM ${schema}.hot_block`
    );
    const blockHeight = res[0].max_height;

    // Update minBlockHeight if necessary
    if (blockHeight < minBlockHeight) {
      minBlockHeight = blockHeight;
    }
  }

  return minBlockHeight - 1;
};
