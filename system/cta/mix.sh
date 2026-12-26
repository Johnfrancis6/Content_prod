# usage: mix.sh frames_dir out.mp4 dur "file:ms:vol ..."
D=$1;O=$2;T=$3;shift 3;IN="";F="";L="";i=1
for s in "$@";do IFS=: read a ms v <<<"$s";IN="$IN -i snd/$a.mp3";F="$F[$i]aresample=48000,adelay=$ms:all=1,volume=$v[a$i];";L="$L[a$i]";i=$((i+1));done
ffmpeg -v error -y -framerate 24 -i $D/%04d.jpg $IN -filter_complex "$F${L}amix=inputs=$#:normalize=0,apad,atrim=0:$T[a]" -map 0:v -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -t $T $O
