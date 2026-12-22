#!/usr/bin/env bash
set -euo pipefail
find public/projects -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) -not -path '*/thumbs/*' -print0 |
while IFS= read -r -d '' img; do
  dir=$(dirname "$img"); name=$(basename "${img%.*}")
  mkdir -p "$dir/thumbs"
  convert "$img" -auto-orient -resize '1600x1600>' -strip -quality 80 "$dir/$name.webp"
  convert "$img" -auto-orient -resize '320x320>' -strip -quality 70 "$dir/thumbs/$name.webp"
done
echo "Total WebP (miniatures comprises) :"
find public/projects -name '*.webp' -print0 | du -ch --files0-from=- | tail -1
