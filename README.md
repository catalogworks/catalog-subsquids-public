## catalog-subsquids

```
                         __                     _     __
  _____      _______  __/ /_  _________ ___  __(_)___/ /____
 / ___/_____/ ___/ / / / __ \/ ___/ __ `/ / / / / __  / ___/
/ /__/_____(__  ) /_/ / /_/ (__  ) /_/ / /_/ / / /_/ (__  )
\___/     /____/\__,_/_.___/____/\__, /\__,_/_/\__,_/____/
                                   /_/

    API V2 ("SQUIDWARD")
```

____


## Info

This repository hosts an npm workspace based monorepo, containing subsquids.

Please note: This monorepo is experimental and a work in progress.


```mermaid
flowchart LR
    ar1[eth-mainnet-archive] -.-> z1
	ar1[eth-mainnet-archive] -.-> z2
    ar1[eth-mainnet-archive] -.-> z3
    ar1[eth-mainnet-archive] -.-> c1
    ar1[eth-mainnet-archive] -.-> t1
    ar1[eth-mainnet-archive] -.-> z32
    ar2[base-mainnet-archive] -.-> cr1
    ar2[base-mainnet-archive] -.-> cs1
    ar2[base-mainnet-archive] -.-> crf1
    z1(zora-v1 squid) ---> s[(squid-postgres)]
    z2(zora-v2 squid) ---> s[(squid-postgres)]
    z3(zora-v3 squid) ---> s[(squid-postgres)]
    c1(catalog squid) ---> s[(squid-postgres)]
    t1(tokens squid) ---> s[(squid-postgres)]
    z32(zora-v3auctions squid) ---> s[(squid-postgres)]
    cr1(catalogrelease squid) ---> s[(squid-postgres)]
    cs1(cosigns squid) ---> s[(squid-postgres)]
    crf1(crfactory squid) ---> s[(squid-postgres)]



    s[(squid-postgres)] <-.-> sh(squid hasura instance - GraphQL API)
sh ---> h1(catalog-prod Hasura)

```

____


### Development

__Note: this workspace is for usage with `npm` / `pnpm` only. subsquids are not compatible with `yarn`. This repository has not yet been updated to utilize bun. In production, NodeJS runtime is used across squids.__


```bash
cd catalog-subsquids && pnpm install
```

____

### Production

`catalog-subsquids` is deployed as a monorepo on Railway in production. Each squid is deployed as it's own service. All squid processors feed into a single Postgres(timescaleDB) instance, which is connected to the production `squidward` Hasura cloud instance to serve the GraphQL API.

[`erpc`](./erpc/) is deployed as an RPC endpoint aggregate + cache system in production. This allows for de-deduplication of RPC requests given the high volume of usage across all deployed squids.

__Note: Squids often error out due to RPC provider errors, even with ERPC deployed (although much less frequently). In production, manual restarts are often necessary and this service requires a high degree of observability.__


____

### Dashboard

This repository contains a NextJS application under `/dashboard`, used for monitoring the current status of squid processors in production deployments. 

In production, the dashboard is deployed on Vercel. 

____


### Running `squidward` hasura instance locally

This process requires the `catalogdb-cli` to be installed.
You can install the latest version from [here](https://github.com/catalogworks/catalogdb-cli/releases/latest)


#### Step 1

To get a local dump of the production `squidward` database, run the following from the root of this repository:

```bash
npm run backup-dump
```

This command will execute the `local-backup` command via `catalogdb-cli`, which triggers a pg_dump (executed either via your local `pg_dump` or via docker depending on your version and the remote database version), and upload the backup to our cloud storage bucket.

If the latest backup to the cloud storage bucket is less than 10 minutes old, `catalogdb-cli` will instead download and unpack that backup for usage.


#### Step 2

Once that process has completed, run the following command:

```bash
npm run dcu-localdb
```

This will run a local version of the `squidward` hasura instance, using the backup file we just created in step 1. 


#### Step 3

Run the following command to apply metadata and migrations to your local `squidward` hasura instance

```bash
npm run hasura-init
```

Once this has completed, the local hasura instance is ready to use.


____



### Running locally (Docker Compose)

The root level `docker-compose.yaml` configuration is setup to provide:

- Processor and Postgres instance for all `*-squid` directories
- Hasura GraphQL Server, connected to a single postgres databases

Copy `.env.local` to `.env`

Begin all services with `npm run dcu`.

This command will make a backup of the production database, and save a local dump to the `hasura` workspace. The services will pickup indexing at the last block from the dumped production database, instantly synced.

After starting up the container, apply local metadata and migrations to the database by running:
`npm run hasura-init`

The local Hasura console instance can be located at `http://localhost:6942/console`



To manually run the production database backup/dump:
`npm run backup-dump`

Please note that this script requires manual input of the production `PGPASSWORD`

____


### Running locally with forked mainnet (Docker Compose)

The root level `localfork.docker-compose.yaml` configuration is setup to provide:

- Processor and Postgres instance for all `*-squid` directories
- Hasura GraphQL Server, connected to a single postgres databases
- Anvil ETH Node, running a forked mainnet instance


**Please note:**
You'll need to ensure you've setup `.env` files in both `./localarchive` and `./localsquidinit`


Copy `.env.local` to `.env`

Manually run a backup if you have not already done so, with `npm run backup-dump`. This command will make a backup of the production database, and save a local dump to the `hasura` workspace. Please note that this script requires manual input of the production `PGPASSWORD`

Setup `.env` in [localsquidinit](./localsquidinit/). Create your own RPC endpoint using any wallet at [drpc](https://drpc.org/), use this endpoint for `FORK_URL`.

In order to have an accurate starting block to use for the fork, run `npm run local-init`. This script will setup a temporary postgres instance to read the production backup, calculate the minimum block height required, write the ENV var in [/hasura/.env](./hasura/) and then remove the temporary postgres container. Once this process has completed, we can proceed with starting up the squidward instance.

To start up squidward locally, run `npm run dcu-localf`. This process is estimated to take around ~45s to boot up. You'll know it's completed when seeing repeated logs from different squid processor instances displaying their sync status and block height. 

If this process fails due to a docker related error (e.g. hasura-network not avaialable), try exiting out and running `npm run docker-reset` and restart the process. You may have to manually remove containers/images from docker if this persists. 



After starting up the container, apply local metadata and migrations to the hasura database by running:
`npm run hasura-init`

- The local Hasura console instance can be located at `http://localhost:6942/console`
- The local Anvil RPC can be used at `http://localhost:8545`. The chainId is set to `1337` to prevent conflicts and accidental mainnet transactions. Ensure you've configured your wallet with this RPC before proceeding to client based interactions!


## Troubleshooting

RPC errors from squid processors on start/initialization:

- Ensure your local backup is up-to-date with production. This prevents the archive worker from being used inside the squid processors.


Port already allocated errors:

- Delete/remove any currently running docker containers, restart. 

____


### License

View: [LICENSE](./LICENSE)

____


