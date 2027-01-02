#!/bin/bash
# clip.sh scene.mjs out_dir voice.flac out.mp4 from seconds : renders, adds the voice, measures the motion and the camera
set -e; cd "$(dirname "$0")"; CAM=$2.cam.json node render.mjs "$1" "$2"; n=$(ls "$2"/f*.jpg | head -1 | sed 's/.*f0*\([0-9]*\).jpg/\1/')
ffmpeg -v error -y -framerate 30 -start_number ${n:-0} -i "$2/f%06d.jpg" -ss $5 -t $6 -i "$3" -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 160k "$4"
