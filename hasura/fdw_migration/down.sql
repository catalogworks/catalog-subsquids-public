-- Revoke permissions first
REVOKE SELECT ON TABLE cosign_token_purchased, cr_album_purchased, cr_token_purchased FROM squidward_fdw_read;
REVOKE USAGE ON SCHEMA public FROM squidward_fdw_read;
REVOKE CONNECT ON DATABASE squid FROM squidward_fdw_read;

-- Drop the user
DROP USER IF EXISTS squidward_fdw_read;