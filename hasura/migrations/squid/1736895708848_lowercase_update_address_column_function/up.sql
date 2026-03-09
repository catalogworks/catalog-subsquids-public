-- Function to safely update a single address column
CREATE OR REPLACE FUNCTION public.update_address_column(
    target_table text,
    target_column text,
    batch_size int DEFAULT 1000
)
RETURNS TABLE (
    rows_updated bigint,
    invalid_addresses text[]
) AS $$
DECLARE
    total_updates bigint := 0;
    batch_updates bigint;
    invalid_addr text[];
    pk_column text;
    pk_type text;
    min_id text;
    max_id text;
    current_max text;
BEGIN
    -- First, validate the table and column exist
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = target_table 
        AND column_name = target_column
    ) THEN
        RAISE EXCEPTION 'Table %.% does not exist', target_table, target_column;
    END IF;

    -- Check for any values that don't match Ethereum address pattern
    EXECUTE format(
        'SELECT array_agg(DISTINCT %I) 
         FROM %I 
         WHERE %I IS NOT NULL 
         AND %I !~ ''^0x[a-fA-F0-9]{40}$''',
        target_column,
        target_table,
        target_column,
        target_column
    ) INTO invalid_addr;

    IF array_length(invalid_addr, 1) > 0 THEN
        RAISE WARNING 'Found % invalid Ethereum addresses', array_length(invalid_addr, 1);
    END IF;

    -- Get the primary key column and its type
    SELECT 
        kcu.column_name,
        c.data_type 
    INTO pk_column, pk_type
    FROM information_schema.table_constraints AS tc
    JOIN information_schema.key_column_usage AS kcu
        ON tc.constraint_name = kcu.constraint_name
        AND tc.table_schema = kcu.table_schema
    JOIN information_schema.columns AS c
        ON kcu.table_schema = c.table_schema
        AND kcu.table_name = c.table_name
        AND kcu.column_name = c.column_name
    WHERE tc.constraint_type = 'PRIMARY KEY'
        AND tc.table_name = target_table
    LIMIT 1;

    IF pk_column IS NULL THEN
        RAISE EXCEPTION 'No primary key found for table %', target_table;
    END IF;

    -- Start transaction for the updates
    BEGIN
        -- Get the ID range we need to process
        EXECUTE format(
            'SELECT MIN(%I)::text, MAX(%I)::text 
             FROM %I 
             WHERE %I != LOWER(%I)',
            pk_column,
            pk_column,
            target_table,
            target_column,
            target_column
        ) INTO min_id, max_id;

        IF min_id IS NULL THEN
            RAISE NOTICE 'No updates needed';
            rows_updated := 0;
            invalid_addresses := invalid_addr;
            RETURN NEXT;
            RETURN;
        END IF;

        current_max := min_id;

        -- Process in batches based on ID ranges
        WHILE current_max IS NOT NULL AND current_max <= max_id LOOP
            EXECUTE format(
                'WITH to_update AS (
                    SELECT %I 
                    FROM %I 
                    WHERE %I >= %L::%s 
                    AND %I != LOWER(%I)
                    ORDER BY %I 
                    LIMIT %L
                    FOR UPDATE SKIP LOCKED
                )
                UPDATE %I t
                SET %I = LOWER(%I)
                FROM to_update u
                WHERE t.%I = u.%I
                RETURNING t.%I::text',
                pk_column,
                target_table,
                pk_column,
                current_max,
                pk_type,
                target_column,
                target_column,
                pk_column,
                batch_size,
                target_table,
                target_column,
                target_column,
                pk_column,
                pk_column,
                pk_column
            ) INTO current_max;

            GET DIAGNOSTICS batch_updates = ROW_COUNT;
            total_updates := total_updates + batch_updates;
            
            IF batch_updates = 0 OR current_max IS NULL THEN
                -- Double check if we missed any rows
                EXECUTE format(
                    'SELECT MIN(%I)::text 
                     FROM %I 
                     WHERE %I > %L::%s 
                     AND %I != LOWER(%I)',
                    pk_column,
                    target_table,
                    pk_column,
                    COALESCE(current_max, min_id),
                    pk_type,
                    target_column,
                    target_column
                ) INTO current_max;
            END IF;

            RAISE NOTICE 'Processed batch up to ID %, updated % rows so far', current_max, total_updates;
        END LOOP;

        -- Final verification pass
        EXECUTE format(
            'SELECT COUNT(*) 
             FROM %I 
             WHERE %I != LOWER(%I)',
            target_table,
            target_column,
            target_column
        ) INTO batch_updates;

        IF batch_updates > 0 THEN
            RAISE WARNING 'Found % remaining rows needing update, running final pass', batch_updates;
            
            EXECUTE format(
                'UPDATE %I 
                 SET %I = LOWER(%I) 
                 WHERE %I != LOWER(%I)',
                target_table,
                target_column,
                target_column,
                target_column,
                target_column
            );
            
            GET DIAGNOSTICS batch_updates = ROW_COUNT;
            total_updates := total_updates + batch_updates;
        END IF;
    END;

    rows_updated := total_updates;
    invalid_addresses := invalid_addr;
    RETURN NEXT;
END;
$$ LANGUAGE plpgsql;
