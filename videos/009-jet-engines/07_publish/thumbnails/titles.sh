#!/bin/sh
# The texts of each thumbnail: sh titles.sh DIR (DIR holds N1_raw.png…, receives thumb_N1.png…)
H=$(dirname "$0"); D=$1
t() { node "$H/title.js" "$D/$1" "$D/$2" "$3"; }
t N1_raw.png thumb_N1.png '[{"x":300,"y":190,"size":190,"lines":["200°"],"colors":["#ffd21f"]},{"x":300,"y":365,"size":135,"lines":["TOO","HOT"]}]' &
t N1_raw.png thumb_N1b.png '[{"x":300,"y":200,"size":140,"lines":["IT","SHOULD","MELT"],"colors":["#fff","#fff","#ffd21f"]}]' &
t N2_raw.png thumb_N2.png '[{"x":300,"y":95,"size":122,"lines":["SOLD AT","A LOSS"],"colors":["#fff","#ff3b30"]},{"x":1080,"y":462,"size":60,"rot":-20,"stroke":0,"lines":["−$$"],"colors":["#d3121b"]}]' &
t N3_raw.png thumb_N3.png '[{"x":670,"y":76,"size":130,"lines":["WHO PAYS?"]}]' &
t N5_raw.png thumb_N5.png '[{"x":300,"y":150,"size":165,"lines":["1 BIRD"]}]' &
wait
