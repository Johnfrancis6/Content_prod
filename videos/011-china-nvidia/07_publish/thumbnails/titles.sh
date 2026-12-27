#!/bin/sh
# The texts of each thumbnail: sh titles.sh DIR (DIR holds N1_raw.png…, receives thumb_N1.png…)
# Raw images: passages.py SHOT=thumb1|thumb3|thumb5; on N3 the channel's narrator (student frame 60) is laid over the 3D image.
H=$(dirname "$0"); D=$1
t() { node "$H/title.js" "$D/$1" "$D/$2" "$3"; }
t N1_raw.png thumb_N1.png '[{"x":345,"y":95,"size":150,"lines":["WRONG","PART?"],"colors":["#fff","#ff3b30"]}]' &
t N3_raw.png thumb_N3.png '[{"x":815,"y":85,"size":128,"lines":["NOW COPY IT"],"colors":["#ffe600"]}]' &
t N5_raw.png thumb_N5.png '[{"x":930,"y":215,"size":290,"lines":["28x"],"colors":["#ffe600"]}]' &
wait
