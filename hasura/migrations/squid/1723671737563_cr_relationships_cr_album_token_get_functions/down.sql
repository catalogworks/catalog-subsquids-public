
-- Drop the function if it exists
DROP FUNCTION IF EXISTS public.get_cr_albums_for_token(cr_token);

-- Drop the function if it exists
DROP FUNCTION IF EXISTS public.get_cr_tokens_for_album(cr_album);

ALTER TABLE "public"."cr_album" ALTER COLUMN "token_ids" TYPE ARRAY;
