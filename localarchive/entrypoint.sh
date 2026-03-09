#!/bin/sh
set -o allexport
source .env
set +o allexport

anvil --host ${HOST_IP} --port ${RPC_PORT} -f ${FORK_URL} --fork-block-number ${FORK_BLOCK_NUMBER} --block-time 2 --steps-tracing --chain-id 1337
