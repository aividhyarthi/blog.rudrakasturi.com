#!/bin/sh
# Starts the poll backend in the background, then nginx in the foreground.
# Forwards termination signals to both so Railway's restarts/redeploys stop cleanly.
set -e

node /app/server/poll-server.mjs &
POLL_PID=$!

trap 'kill -TERM $POLL_PID 2>/dev/null; wait $POLL_PID 2>/dev/null' TERM INT

/docker-entrypoint.sh nginx -g 'daemon off;' &
NGINX_PID=$!

wait $NGINX_PID
kill -TERM $POLL_PID 2>/dev/null
wait $POLL_PID 2>/dev/null
