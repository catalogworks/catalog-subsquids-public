CREATE OR REPLACE FUNCTION cosign_token_purchased_l1_token_address(cosign_token_purchased_row cosign_token_purchased)
RETURNS text AS $$
  SELECT l1_token_address 
  FROM cosign_token 
  WHERE id = cosign_token_purchased_row.cosign_token_id;
$$ LANGUAGE sql STABLE;

CREATE OR REPLACE FUNCTION cosign_token_purchased_l1_token_id(cosign_token_purchased_row cosign_token_purchased)
RETURNS text AS $$
  SELECT l1_token_id 
  FROM cosign_token 
  WHERE id = cosign_token_purchased_row.cosign_token_id;
$$ LANGUAGE sql STABLE;
