#!/bin/sh
# Builds the Maktabati interactive library into ./maktabati from the public repo
# edreessaidsaif43-hub/maktabati (same extraction as that repo's own vercel.json).
set -e
ROOT="$(pwd)"
rm -rf "$ROOT/maktabati" /tmp/mk
mkdir -p "$ROOT/maktabati" /tmp/mk
curl -sSL https://codeload.github.com/edreessaidsaif43-hub/maktabati/tar.gz/refs/heads/main | tar -xz -C /tmp/mk --strip-components=1
cd /tmp/mk
cat deploy/p_* | tar -xf - -C "$ROOT/maktabati"
for p in u b c d e f g h i j k l m n a o q r s t v w x y z; do
  if ls upd/${p}_* >/dev/null 2>&1; then cat upd/${p}_* | tar -xf - -C "$ROOT/maktabati"; fi
done
cp -r overrides/. "$ROOT/maktabati/"
cd "$ROOT"
rm -rf /tmp/mk
echo "maktabati files: $(find maktabati -type f | wc -l)"
