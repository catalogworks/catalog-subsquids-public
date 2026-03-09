CREATE TABLE collector_records (
    recipient text
);

CREATE FUNCTION get_cr_album_collectors(album_id text)
RETURNS SETOF collector_records AS $$
    SELECT recipient 
    FROM cr_album_purchased 
    WHERE album_id = $1;
$$ LANGUAGE sql STABLE;

CREATE FUNCTION get_cr_token_collectors(
    chain_id int,
    contract_address text,
    token_id text
)
RETURNS SETOF collector_records AS $$
    SELECT recipient 
    FROM cr_token_purchased 
    WHERE chain_id = $1
    AND contract_address = $2
    AND token_id = $3;
$$ LANGUAGE sql STABLE;
    
CREATE FUNCTION get_cosign_token_collectors(
    chain_id int,
    l1_contract_address text,
    l1_token_id text
)
RETURNS SETOF collector_records AS $$
    SELECT ctp.recipient
    FROM cosign_token_purchased ctp
    JOIN cosign_token ct ON ct.id = ctp.cosign_token_id
    WHERE ctp.chain_id = $1
    AND ct.l1_token_address = $2
    AND ct.l1_token_id = $3;
$$ LANGUAGE sql STABLE;
