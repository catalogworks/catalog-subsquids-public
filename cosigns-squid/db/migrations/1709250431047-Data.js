module.exports = class Data1709250431047 {
    name = 'Data1709250431047'

    async up(db) {
        await db.query(`ALTER TABLE "cosign_token_purchased" ADD "recipient" text`)
        await db.query(`CREATE INDEX "IDX_ec5732fdcf2df5a1ba14bb730e" ON "cosign_token_purchased" ("recipient") `)
    }

    async down(db) {
        await db.query(`ALTER TABLE "cosign_token_purchased" DROP COLUMN "recipient"`)
        await db.query(`DROP INDEX "public"."IDX_ec5732fdcf2df5a1ba14bb730e"`)
    }
}
