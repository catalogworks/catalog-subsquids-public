CREATE OR REPLACE FUNCTION "public"."current_v2_auction_for_token"(
  "token_row" "public"."token"
)
RETURNS "public"."v2_auction" AS $$
DECLARE
  result public.v2_auction;
BEGIN
  SELECT * INTO result FROM "public"."v2_auction"
  WHERE
    "token_id"::text = "token_row"."token_id" AND
    "token_contract" = "token_row"."token_contract" AND
    "token_index" = "token_row"."token_index" AND
    "status" IN ('ACTIVE', 'PENDING') -- Included 'PENDING' status here
  ORDER BY "created_at_block_number" DESC NULLS LAST
  LIMIT 1;

  RETURN result;
END;
$$ LANGUAGE plpgsql STABLE;
