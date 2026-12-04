#!/bin/sh
# Build output for altahdir.app:
#  1) copy the site's static files (everything except api/, middleware.js, node_modules) into ./public
#  2) build the Maktabati interactive library into ./public/maktabati from the public repo
#     edreessaidsaif43-hub/maktabati (same extraction as that repo's own vercel.json).
set -e
ROOT="$(pwd)"
OUT="$ROOT/public"
rm -rf "$OUT" /tmp/mk
mkdir -p "$OUT" /tmp/mk
tar -cf - --exclude=./api --exclude=./middleware.js --exclude=./node_modules --exclude=./public --exclude=./.git --exclude=./.vercel --exclude=./maktabati . | tar -xf - -C "$OUT"
mkdir -p "$OUT/maktabati"
curl -sSL https://codeload.github.com/edreessaidsaif43-hub/maktabati/tar.gz/refs/heads/main | tar -xz -C /tmp/mk --strip-components=1
cd /tmp/mk
cat deploy/p_* | tar -xf - -C "$OUT/maktabati"
for p in u b c d e f g h i j k l m n a o q r s t v w x y z; do
  if ls upd/${p}_* >/dev/null 2>&1; then cat upd/${p}_* | tar -xf - -C "$OUT/maktabati"; fi
done
cp -r overrides/. "$OUT/maktabati/"
# files edited in this repo under maktabati/ override the library build
if [ -d "$ROOT/maktabati" ]; then cp -r "$ROOT/maktabati/." "$OUT/maktabati/"; echo "applied edrees maktabati overrides: $(find "$ROOT/maktabati" -type f | wc -l)"; fi
# /maktabati (no trailing slash) -> /maktabati/ so relative paths resolve
sed -i 's#<head>#<head><script>if(location.pathname.endsWith("/maktabati"))location.replace(location.pathname+"/"+location.search+location.hash)</script>#' "$OUT/maktabati/index.html"
cd "$ROOT"
rm -rf /tmp/mk
echo "site files: $(find public -type f -not -path 'public/maktabati/*' | wc -l)  maktabati files: $(find public/maktabati -type f | wc -l)"
