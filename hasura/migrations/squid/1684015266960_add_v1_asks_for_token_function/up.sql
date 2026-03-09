CREATE OR REPLACE FUNCTION "public"."v1_asks_for_token"(
  "token_row" "public"."token"
)
RETURNS SETOF "public"."v1_ask" AS $$
BEGIN
  RETURN QUERY
    SELECT v1_ask.*
    FROM "public"."v1_ask"
    JOIN "public"."media" ON "v1_ask"."media_id" = "media"."id"
    WHERE
      "media_id"::text = "token_row"."token_id" AND
      "media"."token_contract" = "token_row"."token_contract";
END;
$$ LANGUAGE plpgsql STABLE;
