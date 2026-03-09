-- Drop functions first (in reverse order from creation)
DROP FUNCTION IF EXISTS get_cosign_token_collectors(int, text, text);
DROP FUNCTION IF EXISTS get_cr_token_collectors(int, text, text);
DROP FUNCTION IF EXISTS get_cr_album_collectors(text);

-- Drop table last
DROP TABLE IF EXISTS collector_records;
