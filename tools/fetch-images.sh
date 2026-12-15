#!/bin/bash
# Download the Unsplash stock photos used on the site as WebP.
# Usage: bash tools/fetch-images.sh src/img
# Every photo here must also be listed in CREDITS.md.
set -e
DEST="$1"
mkdir -p "$DEST"
fetch() {
  curl -sf -o "$DEST/$1.webp" "https://images.unsplash.com/photo-$2?w=$3&h=$4&q=${5:-55}&fm=webp&fit=crop&crop=entropy" || echo "FAIL $1"
}
fetch hero 1770838773417-08b18661c62f 1600 900 38
fetch residential 1618832515490-e181c4794a45 1100 825
fetch commercial 1497366754035-f200968a6e72 1100 825
fetch emergency 1517581177682-a085bb7ffb15 1600 900 38
fetch insurance 1518135714426-c18f5ffb6f4d 1000 800
fetch water 1737739973200-61c2ae4d1272 1600 900 38
fetch fire 1761959166803-ed952543eeae 1600 900 38
fetch mold 1637847522219-ef24dd4445fe 1600 900 38
fetch storm 1645466996104-22f4b160331b 1280 720 35
fetch area 1792630862663-5efa4de633e3 1280 720 35
fetch about 1768839725085-829e6ac7ac26 1100 825
for f in "$DEST"/*.webp; do
  size=$(du -k "$f" | cut -f1)
  dims=$(sips -g pixelWidth -g pixelHeight "$f" | awk '/pixel/{printf "%s ", $2}')
  echo "$(basename "$f") ${size}KB $dims"
done
