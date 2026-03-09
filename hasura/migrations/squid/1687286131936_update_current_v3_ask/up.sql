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
    "status" IN ('CREATED')
  ORDER BY "created_at_block_number" DESC NULLS LAST
  LIMIT 1;

  RETURN result;
END;
$$ LANGUAGE plpgsql STABLE;
