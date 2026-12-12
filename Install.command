#!/bin/bash
set -e
cd -- "$(dirname -- "$0")"
if ! command -v python3 >/dev/null; then
    echo "Python 3.9+ is required. Download it from https://www.python.org/downloads/."
    exit 1
fi
exec python3 install.py "$@"
