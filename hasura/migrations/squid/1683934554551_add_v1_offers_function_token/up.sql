CREATE OR REPLACE FUNCTION "public"."v1_offers_for_token"(
  "token_row" "public"."token"
)
RETURNS SETOF "public"."v1_offer" AS $$
BEGIN
  RETURN QUERY
    SELECT v1_offer.*
    FROM "public"."v1_offer"
    JOIN "public"."media" ON "v1_offer"."media_id" = "media"."id"
    WHERE
      "media_id"::text = "token_row"."token_id" AND
      "media"."token_contract" = "token_row"."token_contract";
END;
$$ LANGUAGE plpgsql STABLE;
