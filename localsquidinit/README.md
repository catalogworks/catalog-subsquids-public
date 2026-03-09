# localsquidinit

This utility script is used for initiating a locally running squidward forked test environment. 

## Installation

`npm run install`

## Usage

An example `.env.example` is provided. you must create a local instance of `.env` in this directory.
Absolute paths for  `DOCKER_SOCKET_PATH` were required on my machine. This might not be the case for you. You can obtain this path by running `docker context ls` in your terminal. 

The script expects that a local db dump already exists in the [/hasura](../hasura/) directory.

This script will create a temporary docker Postgres instance, restore the dump, and then determine the minimum block height to begin the forked network at. The script writes the calculated value as an env var into [localarchive/.env](../localarchive/)

After the script calculates this value, it will destroy the temporary docker postgres container. 

## Dependencies

You should have `ts-node` installed on your system in order to execute this script. More info on ts-node [here](https://typestrong.org/ts-node/)
