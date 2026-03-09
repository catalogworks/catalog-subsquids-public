CREATE OR REPLACE FUNCTION "public"."current_v3_ask_for_token"(
  "token_row" "public"."token"
)
RETURNS "public"."v3_ask" AS $$
DECLARE
  result public.v3_ask;
BEGIN
  SELECT * INTO result FROM "public"."v3_ask"
  WHERE
    "token_id"::text = "token_row"."token_id" AND
    "token_contract" = "token_row"."token_contract" AND
    "token_index" = "token_row"."token_index" AND
    "seller" = "token_row"."owner" AND
    "status" IN ('ACTIVE')
  ORDER BY "created_at_block_number" DESC NULLS LAST
  LIMIT 1;

  RETURN result;
END;
$$ LANGUAGE plpgsql STABLE;


CREATE OR REPLACE FUNCTION "public"."current_v1_ask_for_token"(
  "token_row" "public"."token"
)
RETURNS "public"."v1_ask" AS $$
DECLARE
  result public.v1_ask;
BEGIN
  SELECT v1_ask.* INTO result
  FROM "public"."v1_ask"
  JOIN "public"."media" ON "v1_ask"."media_id" = "media"."id"
  WHERE
    "media_id"::text = "token_row"."token_id" AND
    "media"."token_contract" = "token_row"."token_contract" AND
    "v1_ask"."status" IN ('CREATED')
  ORDER BY "v1_ask"."created_at_block_number" DESC NULLS LAST
  LIMIT 1;

  RETURN result;
END;
$$ LANGUAGE plpgsql STABLE;