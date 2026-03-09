CREATE VIEW cosign_token_purchased_with_computed AS
    SELECT
        ctp.*,
        (SELECT l1_token_address
         FROM cosign_token
         WHERE id = ctp.cosign_token_id) as l1_token_address,
        (SELECT l1_token_id
         FROM cosign_token
         WHERE id = ctp.cosign_token_id) as l1_token_id
    FROM cosign_token_purchased ctp;

GRANT SELECT ON cosign_token_purchased_with_computed TO squidward_fdw_read;
GRANT SELECT ON cosign_token TO squidward_fdw_read;