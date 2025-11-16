#!/bin/bash

# Set timeout for undici (Node.js HTTP client) to prevent debugger timeout errors
export NODE_OPTIONS="--max-http-header-size=16384"

# Start Metro bundler
npx react-native start "$@"

