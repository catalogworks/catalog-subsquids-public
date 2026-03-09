-- Create the FDW reader user (REPLACE ENV VAR WITH ACTUAL VALUE)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT FROM pg_user WHERE usename = 'squidward_fdw_read' ) THEN
    CREATE USER squidward_fdw_read WITH PASSWORD 'REPLACE_WITH_PASSWORD';
  END IF;
END 
$$;

-- Grant minimal required permissions
GRANT CONNECT ON DATABASE squid TO squidward_fdw_read;
GRANT USAGE ON SCHEMA public TO squidward_fdw_read;

-- Grant SELECT on specific tables
GRANT SELECT ON TABLE cosign_token_purchased, cr_album_purchased, cr_token_purchased TO squidward_fdw_read;