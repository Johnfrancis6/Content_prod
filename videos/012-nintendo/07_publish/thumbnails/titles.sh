#!/bin/sh
# The texts of each thumbnail: sh titles.sh DIR (DIR holds N1_raw.png…, receives thumb_N1.png…)
# Raw images: 06_tests/blender/passages.py SHOT=thumb1|thumb3|thumb5; on N3 the channel's narrator (student frame 60) is laid over the 3D image.
H=$(dirname "$0"); D=$1
t() { node "$H/title.js" "$D/$1" "$D/$2" "$3"; }
t N1_raw.png thumb_N1.png '[{"x":300,"y":150,"size":148,"lines":["THE","WEAK","ONE?"],"colors":["#fff","#ff3b30","#fff"]}]' &
t N3_raw.png thumb_N3.png '[{"x":660,"y":92,"size":126,"lines":["THIS ONE WON?"],"colors":["#ffe600"]}]' &
t N5_raw.png thumb_N5.png '[{"x":640,"y":92,"size":170,"lines":["157,000,000"],"colors":["#ffe600"]}]' &
wait
