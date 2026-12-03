#!/bin/sh
# Rewrites the base URL baked into the pages, feeds and API when SITE_URL is set, then starts nginx.
set -e
ROOT=/opt/app-root/src
# Pages hard-code the public site; feeds and API use the URL the image was built with.
PUBLIC_URL=https://news.rh.graa.dev
url="${SITE_URL%/}"
if [ -n "$url" ] && { [ "$url" != "$BUILT_SITE_URL" ] || [ "$url" != "$PUBLIC_URL" ]; }; then
  if ! [ -w "$ROOT/index.html" ]; then
    echo "dnf whatsnew: read-only filesystem, links keep pointing to $BUILT_SITE_URL" >&2
    exec nginx -g "daemon off;"
  fi
  find "$ROOT" -type f \( -name '*.xml' -o -name '*.json' -o -name '*.html' \) -exec sed -i -e "s#${BUILT_SITE_URL}#${url}#g" -e "s#${PUBLIC_URL}#${url}#g" {} +
  export BUILT_SITE_URL="$url"
  echo "dnf whatsnew: links now point to $url"
fi
exec nginx -g "daemon off;"