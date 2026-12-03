#!/usr/bin/env bash
# Usage: bash scripts/make-review-reel.sh <output-name> <file1> [file2] [file3] ...
# Builds a clean, muted 800x600 MP4 reel + JPG poster from any mix of photos or videos of a client's object.
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <output-slug> <image-or-video-1> [image-or-video-2 ...]"
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/media/reviews"
mkdir -p "$OUT"

SLUG="$1"
shift

VF="scale=800:600:force_original_aspect_ratio=increase,crop=800:600,eq=contrast=1.04:saturation=0.92:brightness=0.01,fps=25"
INPUTS=()
FILTER=""
CONCAT_IN=""
IDX=0

for f in "$@"; do
  ext="${f##*.}"
  ext_lc="$(echo "$ext" | tr '[:upper:]' '[:lower:]')"
  if [[ "$ext_lc" =~ ^(jpg|jpeg|png|webp)$ ]]; then
    INPUTS+=(-loop 1 -t 2.5 -i "$f")
  else
    INPUTS+=(-t 3.0 -i "$f")
  fi
  FILTER+="[${IDX}:v]${VF},setpts=PTS-STARTPTS[v${IDX}];"
  CONCAT_IN+="[v${IDX}]"
  IDX=$((IDX + 1))
done

FILTER+="${CONCAT_IN}concat=n=${IDX}:v=1:a=0[v]"

ffmpeg -y -loglevel error "${INPUTS[@]}" \
  -filter_complex "$FILTER" -map "[v]" -an \
  -c:v libx264 -preset medium -crf 25 -pix_fmt yuv420p -movflags +faststart \
  "$OUT/${SLUG}.mp4"

ffmpeg -y -loglevel error -ss 0.5 -i "$OUT/${SLUG}.mp4" \
  -frames:v 1 -q:v 3 "$OUT/${SLUG}.jpg"

ls -lh "$OUT/${SLUG}.mp4" "$OUT/${SLUG}.jpg"
