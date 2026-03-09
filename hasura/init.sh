#!/bin/bash
hasura metadata apply --project hasura --endpoint http://localhost:6942 && \
# hasura migrate apply --project hasura --endpoint http://localhost:6942 && \
hasura migrate status --project hasura --endpoint http://localhost:6942 && \
hasura metadata reload --project hasura --endpoint http://localhost:6942