#!/bin/sh
# The texts of each thumbnail: sh titles.sh DIR (DIR holds N1_raw.png…, receives thumb_N1.png…)
# Raw images: passages.py SHOT=thumb1|thumb3|thumb5; on N3 the channel's narrator (student frame 60) is laid over the 3D image.
H=$(dirname "$0"); D=$1
t() { node "$H/title.js" "$D/$1" "$D/$2" "$3"; }
t N1_raw.png thumb_N1.png '[{"x":345,"y":95,"size":150,"lines":["WRONG","PART?"],"colors":["#fff","#ff3b30"]}]' &
t N3_raw.png thumb_N3.png '[{"x":815,"y":85,"size":128,"lines":["NOW COPY IT"],"colors":["#ffe600"]}]' &
t N5_raw.png thumb_N5.png '[{"x":930,"y":215,"size":290,"lines":["28x"],"colors":["#ffe600"]}]' &
# R series: the same drawings with the company names (Franco's request on 008, N0033)
NV='"lines":["NVIDIA"],"plate":"#2f8f1f","stroke":0'
t N1_raw.png thumb_R1.png '[{"x":345,"y":95,"size":150,"lines":["WRONG","PART?"],"colors":["#fff","#ff3b30"]},{"x":900,"y":625,"size":125,"w":520,"rot":-3,'"$NV"'}]' &
t N3_raw.png thumb_R3.png '[{"x":815,"y":85,"size":128,"lines":["NOW COPY IT"],"colors":["#ffe600"]},{"x":870,"y":630,"size":115,"w":480,"rot":-3,'"$NV"'}]' &
t N5_raw.png thumb_R5.png '[{"x":930,"y":215,"size":290,"lines":["28x"],"colors":["#ffe600"]},{"x":330,"y":635,"size":115,"w":480,'"$NV"'},{"x":888,"y":673,"size":68,"w":330,"lines":["HUAWEI"],"plate":"#d62828","stroke":0}]' &
wait
