#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/media"
OUT="$ROOT/public/media"

mkdir -p "$OUT/loops" "$OUT/stills" "$OUT/reviews"

# Common warm-neutral subtle grading filter for portrait 4:5 (540x675) loops
VF_PORTRAIT="scale=540:675:force_original_aspect_ratio=increase,crop=540:675,eq=contrast=1.04:saturation=0.92:brightness=0.01,fps=25"
# Common landscape 4:3 (800x600) crop for cases/reviews
VF_LANDSCAPE="scale=800:600:force_original_aspect_ratio=increase,crop=800:600,eq=contrast=1.04:saturation=0.92:brightness=0.01"

make_loop() {
  local infile="$1"
  local start="$2"
  local dur="$3"
  local name="$4"
  ffmpeg -y -loglevel error -ss "$start" -t "$dur" -i "$SRC/$infile" \
    -an -vf "$VF_PORTRAIT" \
    -c:v libx264 -preset medium -crf 25 -pix_fmt yuv420p -movflags +faststart \
    "$OUT/loops/${name}.mp4"
  ffmpeg -y -loglevel error -ss "$start" -i "$SRC/$infile" \
    -frames:v 1 -vf "$VF_PORTRAIT" -q:v 4 \
    "$OUT/loops/${name}.jpg"
}

make_still() {
  local infile="$1"
  local ts="$2"
  local name="$3"
  ffmpeg -y -loglevel error -ss "$ts" -i "$SRC/$infile" \
    -frames:v 1 -vf "$VF_LANDSCAPE" -q:v 3 \
    "$OUT/stills/${name}.jpg"
}

echo "1/4 Generating 4 work-stage muted loops (3-3.5s each, no audio)..."
make_loop "VID20230627124858.mp4" "1.0" "3.4" "work-1"
make_loop "VID20231004161423.mp4" "0.8" "3.4" "work-2"
make_loop "VID20230908173315.mp4" "21.5" "3.4" "work-3"
make_loop "VID20230710131722.mp4" "0.6" "3.4" "work-4"

echo "2/4 Generating Hero 3-scene muted showcase reel (9s, no audio)..."
ffmpeg -y -loglevel error \
  -ss 1.2 -t 3.0 -i "$SRC/VID20230627124858.mp4" \
  -ss 1.5 -t 3.0 -i "$SRC/VID20230908133938.mp4" \
  -ss 10.5 -t 3.0 -i "$SRC/VID20230912135046.mp4" \
  -filter_complex "\
    [0:v]${VF_PORTRAIT},setpts=PTS-STARTPTS[v0]; \
    [1:v]${VF_PORTRAIT},setpts=PTS-STARTPTS[v1]; \
    [2:v]${VF_PORTRAIT},setpts=PTS-STARTPTS[v2]; \
    [v0][v1][v2]concat=n=3:v=1:a=0[v]" \
  -map "[v]" -an \
  -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p -movflags +faststart \
  "$OUT/loops/hero.mp4"
ffmpeg -y -loglevel error -ss 1.5 -i "$SRC/VID20230908133938.mp4" \
  -frames:v 1 -vf "$VF_PORTRAIT" -q:v 3 \
  "$OUT/loops/hero.jpg"

echo "3/4 Extracting crisp still frames for case cards..."
make_still "VID20230908133938.mp4" "2.1" "case-1"
make_still "VID20231004161516.mp4" "14.8" "case-2"
make_still "VID20230912135046.mp4" "11.2" "case-3"

echo "4/4 Generating 3 muted object reels for Reviews section (6s each, no audio)..."
# Review 1: Perimeter trench + finished trench along house (June 2023 object)
ffmpeg -y -loglevel error \
  -ss 1.5 -t 3.0 -i "$SRC/VID20230627124858.mp4" \
  -ss 1.5 -t 3.0 -i "$SRC/VID20230627132926.mp4" \
  -filter_complex "\
    [0:v]${VF_LANDSCAPE},fps=25,setpts=PTS-STARTPTS[v0]; \
    [1:v]${VF_LANDSCAPE},fps=25,setpts=PTS-STARTPTS[v1]; \
    [v0][v1]concat=n=2:v=1:a=0[v]" \
  -map "[v]" -an -c:v libx264 -preset medium -crf 25 -pix_fmt yuv420p -movflags +faststart \
  "$OUT/reviews/review-1.mp4"
make_still "VID20230627132926.mp4" "1.9" "review-1"

# Review 2: Full drainage contour + finished yard (Sept 2023 object)
ffmpeg -y -loglevel error \
  -ss 21.5 -t 3.0 -i "$SRC/VID20230908173315.mp4" \
  -ss 10.5 -t 3.0 -i "$SRC/VID20230912135046.mp4" \
  -filter_complex "\
    [0:v]${VF_LANDSCAPE},fps=25,setpts=PTS-STARTPTS[v0]; \
    [1:v]${VF_LANDSCAPE},fps=25,setpts=PTS-STARTPTS[v1]; \
    [v0][v1]concat=n=2:v=1:a=0[v]" \
  -map "[v]" -an -c:v libx264 -preset medium -crf 25 -pix_fmt yuv420p -movflags +faststart \
  "$OUT/reviews/review-2.mp4"
make_still "VID20230912135046.mp4" "11.2" "review-2"

# Review 3: Wooden house foundation trench + inspection well (Oct 2023 object)
ffmpeg -y -loglevel error \
  -ss 4.5 -t 3.0 -i "$SRC/VID20231002162138.mp4" \
  -ss 13.5 -t 3.0 -i "$SRC/VID20231004161516.mp4" \
  -filter_complex "\
    [0:v]${VF_LANDSCAPE},fps=25,setpts=PTS-STARTPTS[v0]; \
    [1:v]${VF_LANDSCAPE},fps=25,setpts=PTS-STARTPTS[v1]; \
    [v0][v1]concat=n=2:v=1:a=0[v]" \
  -map "[v]" -an -c:v libx264 -preset medium -crf 25 -pix_fmt yuv420p -movflags +faststart \
  "$OUT/reviews/review-3.mp4"
make_still "VID20231002162138.mp4" "5.2" "review-3"

ls -lh "$OUT/loops" "$OUT/stills" "$OUT/reviews"
