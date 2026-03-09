module.exports = class Data1687285365174 {
  name = "Data1687285365174";

  async up(db) {
    await db.query(
      `CREATE TABLE "v3_ask" ("id" character varying NOT NULL, "currency_address" text NOT NULL, "amount" numeric NOT NULL, "buyer" text, "finder" text, "finders_fee_bps" numeric, "seller" text NOT NULL, "seller_funds_recipient" text NOT NULL, "status" character varying(9) NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "created_at_timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at_block_number" numeric NOT NULL, "created_at_tx_hash" text NOT NULL, "finalized_at_timestamp" TIMESTAMP WITH TIME ZONE, "finalized_at_block_number" numeric, "finalized_at_tx_hash" text, "canceled_at_timestamp" TIMESTAMP WITH TIME ZONE, "canceled_at_block_number" numeric, "canceled_at_tx_hash" text, "token_index" numeric, CONSTRAINT "PK_2702a3927f36f47474264881260" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_89bbb124446cde82a74f424e09" ON "v3_ask" ("currency_address") `
    );
    await db.query(
      `CREATE INDEX "IDX_bc896feb4d1be4e869576a73b0" ON "v3_ask" ("amount") `
    );
    await db.query(
      `CREATE INDEX "IDX_c3e7f60c168dc3b1afcd65c674" ON "v3_ask" ("buyer") `
    );
    await db.query(
      `CREATE INDEX "IDX_d2a00744871cfb8d2e5300483d" ON "v3_ask" ("finder") `
    );
    await db.query(
      `CREATE INDEX "IDX_b150943fdec10dc3a489f8db87" ON "v3_ask" ("finders_fee_bps") `
    );
    await db.query(
      `CREATE INDEX "IDX_4393a4f658df37e174b0ba1659" ON "v3_ask" ("seller") `
    );
    await db.query(
      `CREATE INDEX "IDX_a913fa4ec2ba48a46a11a915d6" ON "v3_ask" ("seller_funds_recipient") `
    );
    await db.query(
      `CREATE INDEX "IDX_cf9b5c8919c5f5af3913524330" ON "v3_ask" ("status") `
    );
    await db.query(
      `CREATE INDEX "IDX_da41d83744fcebde08327ea370" ON "v3_ask" ("token_contract") `
    );
    await db.query(
      `CREATE INDEX "IDX_3d8aca3f4e99997b94e2b9a8ce" ON "v3_ask" ("token_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_39c434df7a3fe3a36e76604fea" ON "v3_ask" ("created_at_timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_6fa1363c549131d518ed7e19f6" ON "v3_ask" ("created_at_block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_f9976bce86881ab4811794ce36" ON "v3_ask" ("created_at_tx_hash") `
    );
    await db.query(
      `CREATE INDEX "IDX_aeb7500ca930b5c6f544ecd5d9" ON "v3_ask" ("finalized_at_timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_b88c50b2483be47ac40a5b9c25" ON "v3_ask" ("finalized_at_block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_4249cfc1adca982d4d460d32b2" ON "v3_ask" ("finalized_at_tx_hash") `
    );
    await db.query(
      `CREATE INDEX "IDX_1e3e514cc1bd341a5b1bb3c0b3" ON "v3_ask" ("canceled_at_timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_8961896e8b13d43136a23f6c1c" ON "v3_ask" ("canceled_at_block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_632a6995e3517259c855914de2" ON "v3_ask" ("canceled_at_tx_hash") `
    );
    await db.query(
      `CREATE INDEX "IDX_6435a9875ac5e86cd4ef750e3b" ON "v3_ask" ("token_index") `
    );
    await db.query(
      `CREATE TABLE "v3_offer" ("id" character varying NOT NULL, "currency_address" text NOT NULL, "amount" numeric NOT NULL, "offerer" text NOT NULL, "finders_fee_bps" numeric, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "created_at_timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at_block_number" numeric NOT NULL, "created_at_tx_hash" text NOT NULL, "finalized_at_timestamp" TIMESTAMP WITH TIME ZONE, "finalized_at_block_number" numeric, "finalized_at_tx_hash" text, "canceled_at_timestamp" TIMESTAMP WITH TIME ZONE, "canceled_at_block_number" numeric, "canceled_at_tx_hash" text, "token_index" numeric, "status" character varying(9) NOT NULL, CONSTRAINT "PK_35cf26a4eaf84857d6e9f932d40" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_9c282fb2049c0b05d5c5182683" ON "v3_offer" ("currency_address") `
    );
    await db.query(
      `CREATE INDEX "IDX_51e61b7fe3bc1703b87c34ca6a" ON "v3_offer" ("amount") `
    );
    await db.query(
      `CREATE INDEX "IDX_a6cb03e62cdc8b6bb7834f40b8" ON "v3_offer" ("offerer") `
    );
    await db.query(
      `CREATE INDEX "IDX_6306bcfdfdccbb7bb40b058a2c" ON "v3_offer" ("finders_fee_bps") `
    );
    await db.query(
      `CREATE INDEX "IDX_5738b3dde5bd85c401245ed3ca" ON "v3_offer" ("token_contract") `
    );
    await db.query(
      `CREATE INDEX "IDX_ff0b0fc96dce0b24ca168375b8" ON "v3_offer" ("token_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_f728ba9ce97f1c0a2e225ab8c3" ON "v3_offer" ("created_at_timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_2c99e18f6cab2342d92b5ffe71" ON "v3_offer" ("created_at_block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_76dd45a11299ab6de5f2b2a0c4" ON "v3_offer" ("created_at_tx_hash") `
    );
    await db.query(
      `CREATE INDEX "IDX_ece7a00917059de3678f437d83" ON "v3_offer" ("finalized_at_timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_ee8645751a2ee493e757973752" ON "v3_offer" ("finalized_at_block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_52ffaa0c249166981a7f6a92a1" ON "v3_offer" ("finalized_at_tx_hash") `
    );
    await db.query(
      `CREATE INDEX "IDX_4f63c39242d7a1491be83cf1d6" ON "v3_offer" ("canceled_at_timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_7213fd520629beac57f4fbf3ea" ON "v3_offer" ("canceled_at_block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_b170e7d138f0d3bef20cfb7b14" ON "v3_offer" ("canceled_at_tx_hash") `
    );
    await db.query(
      `CREATE INDEX "IDX_0a13da7c476a491a55428ec460" ON "v3_offer" ("token_index") `
    );
    await db.query(
      `CREATE INDEX "IDX_5514f5928f9267918c363b0848" ON "v3_offer" ("status") `
    );
    await db.query(
      `CREATE TABLE "v3_offer_created_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "offer_id" character varying, CONSTRAINT "PK_c53506c68b329ca80654419c80a" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_4d365828671630a1a1871d567d" ON "v3_offer_created_event" ("offer_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_1ce63dfab07459989deb8a697c" ON "v3_offer_created_event" ("timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_1e336e42dcdd36b7ccdfeacd9c" ON "v3_offer_created_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_4d8b028f6eebeac6222e8c571b" ON "v3_offer_created_event" ("transaction_hash") `
    );
    await db.query(
      `CREATE TABLE "v3_offer_updated_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "amount" numeric NOT NULL, "prev_amount" numeric NOT NULL, "offer_id" character varying, CONSTRAINT "PK_ac1d1a7caa79ff6f95865de2aca" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_e4a065d7251dccb043fc41a397" ON "v3_offer_updated_event" ("offer_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_9b19e79be3b18b8d167d202016" ON "v3_offer_updated_event" ("timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_a980d72f4def5904e9410fd504" ON "v3_offer_updated_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_301958f4c9f97e1622228cf7e5" ON "v3_offer_updated_event" ("transaction_hash") `
    );
    await db.query(
      `CREATE INDEX "IDX_8e5ac7df2eac6b721f580d3ea2" ON "v3_offer_updated_event" ("amount") `
    );
    await db.query(
      `CREATE INDEX "IDX_2e3fc2c7bd75f8ee94f45c5fee" ON "v3_offer_updated_event" ("prev_amount") `
    );
    await db.query(
      `CREATE TABLE "v3_offer_canceled_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "offer_id" character varying, CONSTRAINT "PK_36791ed59e62ef0d9e01789c7b6" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_86214583c2b3cfb601c70883be" ON "v3_offer_canceled_event" ("offer_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_8fc6a9425479bf20370376b9c3" ON "v3_offer_canceled_event" ("timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_2098c7531c5fd9028ff8da086b" ON "v3_offer_canceled_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_163ed2a8c1699ff20f41b418d0" ON "v3_offer_canceled_event" ("transaction_hash") `
    );
    await db.query(
      `CREATE TABLE "v3_offer_filled_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "seller" text, "finder" text, "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "offer_id" character varying, CONSTRAINT "PK_2e568ddd7222107daefd2643fd8" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_2860d9f357a98d431444d3c142" ON "v3_offer_filled_event" ("offer_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_4997a97224457db89bc573602b" ON "v3_offer_filled_event" ("timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_6fb93992161007ca77fe4a4624" ON "v3_offer_filled_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_cd5c6e535299af0bf578778e96" ON "v3_offer_filled_event" ("transaction_hash") `
    );
    await db.query(
      `CREATE TABLE "v3_ask_created_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "ask_id" character varying, CONSTRAINT "PK_24769191ed9ca77f1f9c4ea0852" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_1405e394ba642cc1ddd058168a" ON "v3_ask_created_event" ("ask_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_fd3b69fcd4aacc61194dc2b531" ON "v3_ask_created_event" ("timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_b79803d5c0148bd1338096254a" ON "v3_ask_created_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_e4796b793e2d7bc56d2d864186" ON "v3_ask_created_event" ("transaction_hash") `
    );
    await db.query(
      `CREATE TABLE "v3_ask_price_updated_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "amount" numeric NOT NULL, "prev_amount" numeric NOT NULL, "ask_id" character varying, CONSTRAINT "PK_49f28fe168b2f4163f560d99862" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_45cce41a127a8e5bbba237a41d" ON "v3_ask_price_updated_event" ("ask_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_610f5993ec7a96ef126b75e916" ON "v3_ask_price_updated_event" ("timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_a4d1e19055b218128b8cc0297a" ON "v3_ask_price_updated_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_e6c5aeaa9579a2c632577479b8" ON "v3_ask_price_updated_event" ("transaction_hash") `
    );
    await db.query(
      `CREATE INDEX "IDX_c055a3367efad23fcc0acf68fd" ON "v3_ask_price_updated_event" ("amount") `
    );
    await db.query(
      `CREATE INDEX "IDX_719dfd1544f27892fb5632c248" ON "v3_ask_price_updated_event" ("prev_amount") `
    );
    await db.query(
      `CREATE TABLE "v3_ask_canceled_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "ask_id" character varying, CONSTRAINT "PK_51fe93d5cd8ebbad33db15ad9f6" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_75e945aee4c23072c838f7c17d" ON "v3_ask_canceled_event" ("ask_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_353b4b359f62be79bdfa5c4076" ON "v3_ask_canceled_event" ("timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_9377548f566d07adf551a630d2" ON "v3_ask_canceled_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_8e14fc398ac667a8e32a7a6fbe" ON "v3_ask_canceled_event" ("transaction_hash") `
    );
    await db.query(
      `CREATE TABLE "v3_ask_filled_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "buyer" text, "finder" text, "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "ask_id" character varying, CONSTRAINT "PK_192c6cc68ff55d7702bf9fb57c3" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_b47738dbe79a998095ba38f93d" ON "v3_ask_filled_event" ("ask_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_9b4a7aee0cfcb6f8c1281fa7ac" ON "v3_ask_filled_event" ("timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_6baccf48480dfbd8c3e8884f71" ON "v3_ask_filled_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_f851d55cb41a62bf651415940f" ON "v3_ask_filled_event" ("transaction_hash") `
    );
    await db.query(
      `CREATE TABLE "exchange_details" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "amount" numeric NOT NULL, CONSTRAINT "PK_e5b1d4fc71bf47243729503c6cd" PRIMARY KEY ("id"))`
    );

    await db.query(
      `CREATE TABLE "exchange_executed_event" ("id" character varying NOT NULL, "user_a" text NOT NULL, "user_b" text NOT NULL, "block_timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, "exchange_details_a_id" character varying, "exchange_details_b_id" character varying, CONSTRAINT "PK_b853d5ae00b6ef78a1fc155381b" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_2f10b94c541bd2d8f560ba54ab" ON "exchange_executed_event" ("exchange_details_a_id") `
    );
    await db.query(
      `CREATE INDEX "IDX_9bfc8c11d6c51fd969a06664e3" ON "exchange_executed_event" ("exchange_details_b_id") `
    );
    await db.query(
      `CREATE TABLE "royalty_payout_event" ("id" character varying NOT NULL, "token_contract" text NOT NULL, "token_id" numeric NOT NULL, "recipient" text NOT NULL, "amount" numeric NOT NULL, "block_timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "block_number" numeric NOT NULL, "transaction_hash" text NOT NULL, CONSTRAINT "PK_5fc5e1a5073ca86073aaa577467" PRIMARY KEY ("id"))`
    );
    await db.query(
      `CREATE INDEX "IDX_3d01ebb473f1db2a81fd70c8bc" ON "royalty_payout_event" ("block_timestamp") `
    );
    await db.query(
      `CREATE INDEX "IDX_80a448fa0eaece2eef14b3d08c" ON "royalty_payout_event" ("block_number") `
    );
    await db.query(
      `CREATE INDEX "IDX_f9a5760c0a837dde838b77a5f1" ON "royalty_payout_event" ("transaction_hash") `
    );
    await db.query(
      `ALTER TABLE "v3_offer_created_event" ADD CONSTRAINT "FK_4d365828671630a1a1871d567d3" FOREIGN KEY ("offer_id") REFERENCES "v3_offer"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "v3_offer_updated_event" ADD CONSTRAINT "FK_e4a065d7251dccb043fc41a3976" FOREIGN KEY ("offer_id") REFERENCES "v3_offer"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "v3_offer_canceled_event" ADD CONSTRAINT "FK_86214583c2b3cfb601c70883be3" FOREIGN KEY ("offer_id") REFERENCES "v3_offer"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "v3_offer_filled_event" ADD CONSTRAINT "FK_2860d9f357a98d431444d3c1427" FOREIGN KEY ("offer_id") REFERENCES "v3_offer"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "v3_ask_created_event" ADD CONSTRAINT "FK_1405e394ba642cc1ddd058168ae" FOREIGN KEY ("ask_id") REFERENCES "v3_ask"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "v3_ask_price_updated_event" ADD CONSTRAINT "FK_45cce41a127a8e5bbba237a41d4" FOREIGN KEY ("ask_id") REFERENCES "v3_ask"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "v3_ask_canceled_event" ADD CONSTRAINT "FK_75e945aee4c23072c838f7c17df" FOREIGN KEY ("ask_id") REFERENCES "v3_ask"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "v3_ask_filled_event" ADD CONSTRAINT "FK_b47738dbe79a998095ba38f93d8" FOREIGN KEY ("ask_id") REFERENCES "v3_ask"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "exchange_executed_event" ADD CONSTRAINT "FK_2f10b94c541bd2d8f560ba54ab1" FOREIGN KEY ("exchange_details_a_id") REFERENCES "exchange_details"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "exchange_executed_event" ADD CONSTRAINT "FK_9bfc8c11d6c51fd969a06664e36" FOREIGN KEY ("exchange_details_b_id") REFERENCES "exchange_details"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
  }

  async down(db) {
    await db.query(`DROP TABLE "v3_ask"`);
    await db.query(`DROP INDEX "public"."IDX_89bbb124446cde82a74f424e09"`);
    await db.query(`DROP INDEX "public"."IDX_bc896feb4d1be4e869576a73b0"`);
    await db.query(`DROP INDEX "public"."IDX_c3e7f60c168dc3b1afcd65c674"`);
    await db.query(`DROP INDEX "public"."IDX_d2a00744871cfb8d2e5300483d"`);
    await db.query(`DROP INDEX "public"."IDX_b150943fdec10dc3a489f8db87"`);
    await db.query(`DROP INDEX "public"."IDX_4393a4f658df37e174b0ba1659"`);
    await db.query(`DROP INDEX "public"."IDX_a913fa4ec2ba48a46a11a915d6"`);
    await db.query(`DROP INDEX "public"."IDX_cf9b5c8919c5f5af3913524330"`);
    await db.query(`DROP INDEX "public"."IDX_da41d83744fcebde08327ea370"`);
    await db.query(`DROP INDEX "public"."IDX_3d8aca3f4e99997b94e2b9a8ce"`);
    await db.query(`DROP INDEX "public"."IDX_39c434df7a3fe3a36e76604fea"`);
    await db.query(`DROP INDEX "public"."IDX_6fa1363c549131d518ed7e19f6"`);
    await db.query(`DROP INDEX "public"."IDX_f9976bce86881ab4811794ce36"`);
    await db.query(`DROP INDEX "public"."IDX_aeb7500ca930b5c6f544ecd5d9"`);
    await db.query(`DROP INDEX "public"."IDX_b88c50b2483be47ac40a5b9c25"`);
    await db.query(`DROP INDEX "public"."IDX_4249cfc1adca982d4d460d32b2"`);
    await db.query(`DROP INDEX "public"."IDX_1e3e514cc1bd341a5b1bb3c0b3"`);
    await db.query(`DROP INDEX "public"."IDX_8961896e8b13d43136a23f6c1c"`);
    await db.query(`DROP INDEX "public"."IDX_632a6995e3517259c855914de2"`);
    await db.query(`DROP INDEX "public"."IDX_6435a9875ac5e86cd4ef750e3b"`);
    await db.query(`DROP TABLE "v3_offer"`);
    await db.query(`DROP INDEX "public"."IDX_9c282fb2049c0b05d5c5182683"`);
    await db.query(`DROP INDEX "public"."IDX_51e61b7fe3bc1703b87c34ca6a"`);
    await db.query(`DROP INDEX "public"."IDX_a6cb03e62cdc8b6bb7834f40b8"`);
    await db.query(`DROP INDEX "public"."IDX_6306bcfdfdccbb7bb40b058a2c"`);
    await db.query(`DROP INDEX "public"."IDX_5738b3dde5bd85c401245ed3ca"`);
    await db.query(`DROP INDEX "public"."IDX_ff0b0fc96dce0b24ca168375b8"`);
    await db.query(`DROP INDEX "public"."IDX_f728ba9ce97f1c0a2e225ab8c3"`);
    await db.query(`DROP INDEX "public"."IDX_2c99e18f6cab2342d92b5ffe71"`);
    await db.query(`DROP INDEX "public"."IDX_76dd45a11299ab6de5f2b2a0c4"`);
    await db.query(`DROP INDEX "public"."IDX_ece7a00917059de3678f437d83"`);
    await db.query(`DROP INDEX "public"."IDX_ee8645751a2ee493e757973752"`);
    await db.query(`DROP INDEX "public"."IDX_52ffaa0c249166981a7f6a92a1"`);
    await db.query(`DROP INDEX "public"."IDX_4f63c39242d7a1491be83cf1d6"`);
    await db.query(`DROP INDEX "public"."IDX_7213fd520629beac57f4fbf3ea"`);
    await db.query(`DROP INDEX "public"."IDX_b170e7d138f0d3bef20cfb7b14"`);
    await db.query(`DROP INDEX "public"."IDX_0a13da7c476a491a55428ec460"`);
    await db.query(`DROP INDEX "public"."IDX_5514f5928f9267918c363b0848"`);
    await db.query(`DROP TABLE "v3_offer_created_event"`);
    await db.query(`DROP INDEX "public"."IDX_4d365828671630a1a1871d567d"`);
    await db.query(`DROP INDEX "public"."IDX_1ce63dfab07459989deb8a697c"`);
    await db.query(`DROP INDEX "public"."IDX_1e336e42dcdd36b7ccdfeacd9c"`);
    await db.query(`DROP INDEX "public"."IDX_4d8b028f6eebeac6222e8c571b"`);
    await db.query(`DROP TABLE "v3_offer_updated_event"`);
    await db.query(`DROP INDEX "public"."IDX_e4a065d7251dccb043fc41a397"`);
    await db.query(`DROP INDEX "public"."IDX_9b19e79be3b18b8d167d202016"`);
    await db.query(`DROP INDEX "public"."IDX_a980d72f4def5904e9410fd504"`);
    await db.query(`DROP INDEX "public"."IDX_301958f4c9f97e1622228cf7e5"`);
    await db.query(`DROP INDEX "public"."IDX_8e5ac7df2eac6b721f580d3ea2"`);
    await db.query(`DROP INDEX "public"."IDX_2e3fc2c7bd75f8ee94f45c5fee"`);
    await db.query(`DROP TABLE "v3_offer_canceled_event"`);
    await db.query(`DROP INDEX "public"."IDX_86214583c2b3cfb601c70883be"`);
    await db.query(`DROP INDEX "public"."IDX_8fc6a9425479bf20370376b9c3"`);
    await db.query(`DROP INDEX "public"."IDX_2098c7531c5fd9028ff8da086b"`);
    await db.query(`DROP INDEX "public"."IDX_163ed2a8c1699ff20f41b418d0"`);
    await db.query(`DROP TABLE "v3_offer_filled_event"`);
    await db.query(`DROP INDEX "public"."IDX_2860d9f357a98d431444d3c142"`);
    await db.query(`DROP INDEX "public"."IDX_4997a97224457db89bc573602b"`);
    await db.query(`DROP INDEX "public"."IDX_6fb93992161007ca77fe4a4624"`);
    await db.query(`DROP INDEX "public"."IDX_cd5c6e535299af0bf578778e96"`);
    await db.query(`DROP TABLE "v3_ask_created_event"`);
    await db.query(`DROP INDEX "public"."IDX_1405e394ba642cc1ddd058168a"`);
    await db.query(`DROP INDEX "public"."IDX_fd3b69fcd4aacc61194dc2b531"`);
    await db.query(`DROP INDEX "public"."IDX_b79803d5c0148bd1338096254a"`);
    await db.query(`DROP INDEX "public"."IDX_e4796b793e2d7bc56d2d864186"`);
    await db.query(`DROP TABLE "v3_ask_price_updated_event"`);
    await db.query(`DROP INDEX "public"."IDX_45cce41a127a8e5bbba237a41d"`);
    await db.query(`DROP INDEX "public"."IDX_610f5993ec7a96ef126b75e916"`);
    await db.query(`DROP INDEX "public"."IDX_a4d1e19055b218128b8cc0297a"`);
    await db.query(`DROP INDEX "public"."IDX_e6c5aeaa9579a2c632577479b8"`);
    await db.query(`DROP INDEX "public"."IDX_c055a3367efad23fcc0acf68fd"`);
    await db.query(`DROP INDEX "public"."IDX_719dfd1544f27892fb5632c248"`);
    await db.query(`DROP TABLE "v3_ask_canceled_event"`);
    await db.query(`DROP INDEX "public"."IDX_75e945aee4c23072c838f7c17d"`);
    await db.query(`DROP INDEX "public"."IDX_353b4b359f62be79bdfa5c4076"`);
    await db.query(`DROP INDEX "public"."IDX_9377548f566d07adf551a630d2"`);
    await db.query(`DROP INDEX "public"."IDX_8e14fc398ac667a8e32a7a6fbe"`);
    await db.query(`DROP TABLE "v3_ask_filled_event"`);
    await db.query(`DROP INDEX "public"."IDX_b47738dbe79a998095ba38f93d"`);
    await db.query(`DROP INDEX "public"."IDX_9b4a7aee0cfcb6f8c1281fa7ac"`);
    await db.query(`DROP INDEX "public"."IDX_6baccf48480dfbd8c3e8884f71"`);
    await db.query(`DROP INDEX "public"."IDX_f851d55cb41a62bf651415940f"`);
    await db.query(`DROP TABLE "exchange_details"`);
    await db.query(`DROP TABLE "exchange_executed_event"`);
    await db.query(`DROP INDEX "public"."IDX_2f10b94c541bd2d8f560ba54ab"`);
    await db.query(`DROP INDEX "public"."IDX_9bfc8c11d6c51fd969a06664e3"`);
    await db.query(`DROP TABLE "royalty_payout_event"`);

    await db.query(`DROP INDEX "public"."IDX_3d01ebb473f1db2a81fd70c8bc"`);
    await db.query(`DROP INDEX "public"."IDX_80a448fa0eaece2eef14b3d08c"`);
    await db.query(`DROP INDEX "public"."IDX_f9a5760c0a837dde838b77a5f1"`);
    await db.query(
      `ALTER TABLE "v3_offer_created_event" DROP CONSTRAINT "FK_4d365828671630a1a1871d567d3"`
    );
    await db.query(
      `ALTER TABLE "v3_offer_updated_event" DROP CONSTRAINT "FK_e4a065d7251dccb043fc41a3976"`
    );
    await db.query(
      `ALTER TABLE "v3_offer_canceled_event" DROP CONSTRAINT "FK_86214583c2b3cfb601c70883be3"`
    );
    await db.query(
      `ALTER TABLE "v3_offer_filled_event" DROP CONSTRAINT "FK_2860d9f357a98d431444d3c1427"`
    );
    await db.query(
      `ALTER TABLE "v3_ask_created_event" DROP CONSTRAINT "FK_1405e394ba642cc1ddd058168ae"`
    );
    await db.query(
      `ALTER TABLE "v3_ask_price_updated_event" DROP CONSTRAINT "FK_45cce41a127a8e5bbba237a41d4"`
    );
    await db.query(
      `ALTER TABLE "v3_ask_canceled_event" DROP CONSTRAINT "FK_75e945aee4c23072c838f7c17df"`
    );
    await db.query(
      `ALTER TABLE "v3_ask_filled_event" DROP CONSTRAINT "FK_b47738dbe79a998095ba38f93d8"`
    );
    await db.query(
      `ALTER TABLE "exchange_executed_event" DROP CONSTRAINT "FK_2f10b94c541bd2d8f560ba54ab1"`
    );
    await db.query(
      `ALTER TABLE "exchange_executed_event" DROP CONSTRAINT "FK_9bfc8c11d6c51fd969a06664e36"`
    );
  }
};
