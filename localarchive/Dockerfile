# grab foundry
FROM ghcr.io/foundry-rs/foundry:latest

# Setup
ARG HOST_IP
ARG RPC_PORT
ARG FORK_URL
ARG FORK_BLOCK_NUMBER
ARG MIN_BLOCK_HEIGHT
ENV LOCAL_DRPC_ENDPOINT = ${LOCAL_DRPC_ENDPOINT}
ENV HOST_IP = ${HOST_IP}
ENV RPC_PORT = ${RPC_PORT}
ENV FORK_URL = ${FORK_URL}
ENV FORK_BLOCK_NUMBER = ${MIN_BLOCK_HEIGHT}
ENV ANVIL_IP_ADDR=0.0.0.0
COPY . .

ADD entrypoint.sh /app/entrypoint.sh

EXPOSE 8545

# COPY --chown=root:root --chmod=765 cast-rpc.sh /app/cast-rpc.sh
RUN ["chmod", "+x", "/app/entrypoint.sh"]
ENTRYPOINT [ "/app/entrypoint.sh" ]

