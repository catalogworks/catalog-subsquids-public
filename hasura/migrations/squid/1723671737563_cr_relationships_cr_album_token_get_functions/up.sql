
ALTER TABLE "public"."cr_album" ALTER COLUMN "token_ids" TYPE numeric[];

CREATE OR REPLACE FUNCTION public.get_cr_tokens_for_album(album_row cr_album)
RETURNS SETOF cr_token AS $$
BEGIN
  RETURN QUERY
  SELECT ct.*
  FROM cr_token ct
  WHERE ct.chain_id = album_row.chain_id
    AND ct.contract_address = album_row.contract_address
    AND ct.token_index = ANY(album_row.token_ids::bigint[]);
END;
$$ LANGUAGE plpgsql STABLE;

CREATE OR REPLACE FUNCTION public.get_cr_albums_for_token(token_row cr_token)
RETURNS SETOF cr_album AS $$
BEGIN
  RETURN QUERY
  SELECT ca.*
  FROM cr_album ca
  WHERE ca.chain_id = token_row.chain_id
    AND ca.contract_address = token_row.contract_address
    AND token_row.token_index = ANY(ca.token_ids::bigint[]);
END;
$$ LANGUAGE plpgsql STABLE;
