/// USAGE:
/// ts-node index.ts <schema> <postgresUrl>

import { DataSource } from 'typeorm';

async function clearStateSchema(schema: string, postgresUrl: string) {

    const connection = new DataSource({
        type: 'postgres',
        url: postgresUrl,
    })

    await connection.initialize();

    console.log('connection', await connection);

    try {
        // Begin a transaction with serializable isolation level
        await connection.transaction(async (entityManager) => {
  
            // Safely disable all foreign key constraints
            await entityManager.query('SET session_replication_role = replica');

            // Drop all tables within the schema
            await entityManager.query(`DROP SCHEMA ${schema} CASCADE`);

            // Re-enable foreign key constraints
            await entityManager.query('SET session_replication_role = default');


        });
      } catch (error) {
        // If an error occurs, roll back the transaction
        await connection.query("ROLLBACK");
        throw error;
      } finally {
        // Close the connection
        await connection.close();
      }

}

async function main(args: string[]) {
    const schema = args[0];
    const postgresUrl = args[1];
    console.info(`Clearing schema ${schema} at ${postgresUrl}`)
    await clearStateSchema(schema, postgresUrl);
}

const args = process.argv.slice(2);

main(args);
