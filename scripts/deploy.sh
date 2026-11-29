#!/usr/bin/env bash

# Deploy script for Hostinger FTP
# Requires the following environment variables:
#   HOSTINGER_FTP_HOST - FTP host (e.g., ftp.example.com)
#   HOSTINGER_FTP_USER - FTP username
#   HOSTINGER_FTP_PASS - FTP password
#   DEPLOY_PATH       - Remote directory on the FTP server (optional, defaults to /public_html)

set -euo pipefail

if [[ -z "${HOSTINGER_FTP_HOST:-}" || -z "${HOSTINGER_FTP_USER:-}" || -z "${HOSTINGER_FTP_PASS:-}" ]]; then
  echo "Error: FTP credentials not set. Export HOSTINGER_FTP_HOST, HOSTINGER_FTP_USER, and HOSTINGER_FTP_PASS before running." >&2
  exit 1
fi

REMOTE_PATH="${DEPLOY_PATH:-/public_html}"

# Build the project (in case it hasn't been built yet)
npm run build

# Upload using lftp (available on most Linux/macOS; on Windows you can use curl/ftp)
if command -v lftp > /dev/null; then
  lftp -c "set ftp:ssl-allow no; open -u $HOSTINGER_FTP_USER,$HOSTINGER_FTP_PASS $HOSTINGER_FTP_HOST; mirror -R -e ./dist $REMOTE_PATH"
else
  echo "lftp not found. Falling back to curl (basic FTP upload)."
  # Simple upload of each file – this is slower and assumes curl supports FTPS.
  find dist -type f | while read -r file; do
    remote_file="${REMOTE_PATH}/${file#dist/}"
    curl -T "$file" "ftp://$HOSTINGER_FTP_USER:$HOSTINGER_FTP_PASS@$HOSTINGER_FTP_HOST/$remote_file" --silent --show-error
  done
fi

echo "Deployment complete."