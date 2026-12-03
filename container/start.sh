#!/bin/sh
# Rewrites the base URL baked into the feeds and API when SITE_URL is set, then starts nginx.
set -e
ROOT=/opt/app-root/src
if [ -n "$SITE_URL" ] && [ "$SITE_URL" != "$BUILT_SITE_URL" ]; then
  url="${SITE_URL%/}"
  find "$ROOT" -type f \( -name '*.xml' -o -name '*.json' \) -exec sed -i "s#${BUILT_SITE_URL}#${url}#g" {} +
  export BUILT_SITE_URL="$url"
  echo "dnf whatsnew: links now point to $url"
fi
exec nginx -g "daemon off;"