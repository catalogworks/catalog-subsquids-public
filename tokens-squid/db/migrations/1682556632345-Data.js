module.exports = class Data1682556632345 {
    name = 'Data1682556632345'

    async up(db) {
        await db.query(`CREATE TABLE "token_transfer_event" ("id" character varying NOT NULL, "address" text, "block_number" numeric, "block_timestamp" TIMESTAMP WITH TIME ZONE, "from" text, "to" text, "token_id" character varying, "token_contract" text, "token_index" numeric, "transaction_hash" text, CONSTRAINT "PK_5b2f6067d8df0266c11e3a5d5a4" PRIMARY KEY ("id"))`)
        await db.query(`CREATE INDEX "IDX_a3f070ab33ea1e3937de56add9" ON "token_transfer_event" ("block_number") `)
        await db.query(`CREATE INDEX "IDX_ab6ba84b289dd74139245dbe7d" ON "token_transfer_event" ("block_timestamp") `)
        await db.query(`CREATE INDEX "IDX_5a1499639051ebfabde55defef" ON "token_transfer_event" ("token_id") `)
        await db.query(`CREATE INDEX "IDX_c25293900851278e8c9bdbb9ad" ON "token_transfer_event" ("token_index") `)
        await db.query(`CREATE INDEX "IDX_6428751769c2155039fa2babcf" ON "token_transfer_event" ("transaction_hash") `)
        await db.query(`CREATE TABLE "token" ("id" character varying NOT NULL, "created_at_block_number" numeric, "created_at_block_timestamp" TIMESTAMP WITH TIME ZONE, "created_at_tx_hash" text, "creator" text, "name" text, "owner" text, "symbol" text, "token_contract" text, "token_id" text, "token_uri" text, "token_index" numeric, "created_at_transfer_event_id" character varying, CONSTRAINT "PK_82fae97f905930df5d62a702fc9" PRIMARY KEY ("id"))`)
        await db.query(`CREATE INDEX "IDX_52604f0795a038a689d5bb68f0" ON "token" ("created_at_transfer_event_id") `)
        await db.query(`CREATE INDEX "IDX_983a1f38757856d72d7bb96cb9" ON "token" ("created_at_block_number") `)
        await db.query(`CREATE INDEX "IDX_cc4a163564cee218b33b444ece" ON "token" ("created_at_block_timestamp") `)
        await db.query(`CREATE INDEX "IDX_d195f36e699b191cf089cd6a02" ON "token" ("created_at_tx_hash") `)
        await db.query(`CREATE INDEX "IDX_82789f08262e8858f7b788528b" ON "token" ("creator") `)
        await db.query(`CREATE INDEX "IDX_6617bb96cbce3c4330f6ba1611" ON "token" ("owner") `)
        await db.query(`CREATE INDEX "IDX_bfe4c10affecd0fc68befcb138" ON "token" ("token_contract") `)
        await db.query(`CREATE INDEX "IDX_cab3c454b0419a03584a3990ce" ON "token" ("token_id") `)
        await db.query(`CREATE INDEX "IDX_f2499f18e78f377786af65263d" ON "token" ("token_index") `)
        await db.query(`ALTER TABLE "token_transfer_event" ADD CONSTRAINT "FK_5a1499639051ebfabde55defef9" FOREIGN KEY ("token_id") REFERENCES "token"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`)
        await db.query(`ALTER TABLE "token" ADD CONSTRAINT "FK_52604f0795a038a689d5bb68f0f" FOREIGN KEY ("created_at_transfer_event_id") REFERENCES "token_transfer_event"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`)
    }

    async down(db) {
        await db.query(`DROP TABLE "token_transfer_event"`)
        await db.query(`DROP INDEX "public"."IDX_a3f070ab33ea1e3937de56add9"`)
        await db.query(`DROP INDEX "public"."IDX_ab6ba84b289dd74139245dbe7d"`)
        await db.query(`DROP INDEX "public"."IDX_5a1499639051ebfabde55defef"`)
        await db.query(`DROP INDEX "public"."IDX_c25293900851278e8c9bdbb9ad"`)
        await db.query(`DROP INDEX "public"."IDX_6428751769c2155039fa2babcf"`)
        await db.query(`DROP TABLE "token"`)
        await db.query(`DROP INDEX "public"."IDX_52604f0795a038a689d5bb68f0"`)
        await db.query(`DROP INDEX "public"."IDX_983a1f38757856d72d7bb96cb9"`)
        await db.query(`DROP INDEX "public"."IDX_cc4a163564cee218b33b444ece"`)
        await db.query(`DROP INDEX "public"."IDX_d195f36e699b191cf089cd6a02"`)
        await db.query(`DROP INDEX "public"."IDX_82789f08262e8858f7b788528b"`)
        await db.query(`DROP INDEX "public"."IDX_6617bb96cbce3c4330f6ba1611"`)
        await db.query(`DROP INDEX "public"."IDX_bfe4c10affecd0fc68befcb138"`)
        await db.query(`DROP INDEX "public"."IDX_cab3c454b0419a03584a3990ce"`)
        await db.query(`DROP INDEX "public"."IDX_f2499f18e78f377786af65263d"`)
        await db.query(`ALTER TABLE "token_transfer_event" DROP CONSTRAINT "FK_5a1499639051ebfabde55defef9"`)
        await db.query(`ALTER TABLE "token" DROP CONSTRAINT "FK_52604f0795a038a689d5bb68f0f"`)
    }
}
