#!/bin/bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
CERT_DIR="$SCRIPT_DIR/certs"
mkdir -p "$CERT_DIR"
if ! command -v mkcert &> /dev/null; then
  if command -v brew &> /dev/null; then
    brew install mkcert
    brew install nss || true # for Firefox
  else
    echo "Please install mkcert from https://github.com/FiloSottile/mkcert" && exit 1
  fi
fi
mkcert -install
cd "$CERT_DIR"
if [[ ! -f localhost.pem || ! -f localhost-key.pem ]]; then
  mkcert -cert-file localhost.pem -key-file localhost-key.pem localhost 127.0.0.1 ::1 "*.test"
fi
echo "Certificates are in $CERT_DIR"
