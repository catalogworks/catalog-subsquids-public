#!/bin/bash

source .env

echo "starting backup from prod... this will take a moment"

# define pg server details
PGUSER=postgres
PGHOST=roundhouse.proxy.rlwy.net
PGPORT=45461
PGDATABASE=railway
PGPASSWORD=$PGPASSWORD

DUMP_PATH="./hasura/Docker/docker-entrypoint-initdb.d/latest.dump"

docker run --rm \
    -e PGPASSWORD=$PGPASSWORD \
    postgres:15.5 \
    pg_dump -U $PGUSER -h $PGHOST -p $PGPORT -W -F t $PGDATABASE > $DUMP_PATH


echo "backup complete"
