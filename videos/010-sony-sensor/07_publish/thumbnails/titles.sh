#!/bin/sh
# The texts of each thumbnail: sh titles.sh DIR (DIR holds N1_raw.png…, receives thumb_N1.png…)
# Raw images: N1, N2 = passages.py SHOT=thumb1|thumb2; N3 = Remotion composition T3 of system/remotion/src/v010
H=$(dirname "$0"); D=$1
t() { node "$H/title.js" "$D/$1" "$D/$2" "$3"; }
t N1_raw.png thumb_N1.png '[{"x":300,"y":265,"size":138,"lines":["NOT","APPLE’S"],"colors":["#fff","#ffe600"]}]' &
t N2_raw.png thumb_N2.png '[{"x":300,"y":215,"size":150,"lines":["THEY","NEED","THIS"],"colors":["#fff","#fff","#ffe600"]}]' &
t N3_raw.png thumb_N3.png '[{"x":235,"y":120,"size":200,"lines":["39M"]},{"x":590,"y":390,"size":230,"lines":["3M"],"colors":["#ff3b30"]}]' &
wait
