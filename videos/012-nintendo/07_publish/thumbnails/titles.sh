#!/bin/sh
# The texts of each thumbnail: sh titles.sh DIR (DIR holds N1_raw.png…, receives thumb_N1.png…)
# Raw images: 06_tests/blender/passages.py SHOT=thumb1|thumb3|thumb5; on N3 the channel's narrator (student frame 60) is laid over the 3D image.
H=$(dirname "$0"); D=$1
t() { node "$H/title.js" "$D/$1" "$D/$2" "$3"; }
t N1_raw.png thumb_N1.png '[{"x":300,"y":150,"size":148,"lines":["THE","WEAK","ONE?"],"colors":["#fff","#ff3b30","#fff"]}]' &
t N3_raw.png thumb_N3.png '[{"x":660,"y":92,"size":126,"lines":["THIS ONE WON?"],"colors":["#ffe600"]}]' &
t N5_raw.png thumb_N5.png '[{"x":640,"y":92,"size":170,"lines":["157,000,000"],"colors":["#ffe600"]}]' &
# R series: the same drawings with the company name in plain letters (Franco's request on 008); navy plate, not the red of the logo
NN='"lines":["NINTENDO"],"plate":"#1b2a5c","stroke":0'
t N1_raw.png thumb_R1.png '[{"x":300,"y":140,"size":148,"lines":["THE","WEAK","ONE?"],"colors":["#fff","#ff3b30","#fff"]},{"x":290,"y":622,"size":88,"w":500,"rot":-3,'"$NN"'}]' &
t N3_raw.png thumb_R3.png '[{"x":640,"y":92,"size":126,"lines":["THIS ONE WON?"],"colors":["#ffe600"]},{"x":926,"y":662,"size":70,"w":400,'"$NN"'}]' &
t N5_raw.png thumb_R5.png '[{"x":640,"y":92,"size":170,"lines":["157,000,000"],"colors":["#ffe600"]},{"x":290,"y":400,"size":88,"w":480,"rot":-4,'"$NN"'}]' &
wait
