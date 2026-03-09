FROM timescale/timescaledb-ha:pg15-latest
COPY ./docker-entrypoint-initdb.d/* /docker-entrypoint-initdb.d/
