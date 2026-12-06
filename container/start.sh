#!/bin/sh
# Rewrites the base URL baked into the pages, feeds and API when SITE_URL is set, then starts nginx.
set -e
ROOT=/opt/app-root/src
# Pages hard-code the public site; feeds and API use the URL the image was built with.
PUBLIC_URL=https://dnfwhatsnew.graa.dev
url="${SITE_URL%/}"
# SITE_URL goes into sed and into every page, so only accept a plain http(s) URL.
if [ -n "$url" ]; then
  case "$url" in
    http://*|https://*) ;;
    *) echo "dnf whatsnew: SITE_URL must start with http:// or https:// (got: $url)" >&2; exit 1 ;;
  esac
  if printf '%s' "$url" | grep -q '[^A-Za-z0-9.:/_~%-]'; then
    echo "dnf whatsnew: SITE_URL may only contain letters, digits and . : / _ ~ % - (got: $url)" >&2; exit 1
  fi
fi
# Escape regex characters (the dots in a hostname) in the URLs being replaced.
re() { printf '%s' "$1" | sed 's/[][\\.*^$#]/\\&/g'; }
if [ -n "$url" ] && { [ "$url" != "$BUILT_SITE_URL" ] || [ "$url" != "$PUBLIC_URL" ]; }; then
  if ! [ -w "$ROOT/index.html" ]; then
    echo "dnf whatsnew: read-only filesystem, links keep pointing to $BUILT_SITE_URL" >&2
    exec nginx -g "daemon off;"
  fi
  find "$ROOT" -type f \( -name '*.xml' -o -name '*.json' -o -name '*.html' \) -exec sed -i -e "s#$(re "$BUILT_SITE_URL")#${url}#g" -e "s#$(re "$PUBLIC_URL")#${url}#g" {} +
  export BUILT_SITE_URL="$url"
  echo "dnf whatsnew: links now point to $url"
fi
exec nginx -g "daemon off;"