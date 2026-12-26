# 2D (animatic, 4.0-12.6 s) with the 3D passage from 6.4 s (local 2.4), 0.25 s cross-fades
D=3.333
ffmpeg -v error -y -ss 4 -t 8.6 -i 008_animatic_v1.mp4 -framerate 24 -i l/f%04d.png -i snd/c1.mp3 -i snd/c2.mp3 -filter_complex "
gradients=s=960x540:c0=0xa2cbe0:c1=0xc6d6cf:x0=0:y0=0:x1=0:y1=540:nb_colors=2:r=24:d=$D:speed=0.00001[sky];
[1]setsar=1[f];[sky][f]overlay=shortest=1,vignette=a=PI/9,format=yuva420p,fade=in:st=0:d=0.25:alpha=1,fade=out:st=3.08:d=0.25:alpha=1,setpts=PTS+2.4/TB[t];
[0:v]fps=24,scale=960:540,setsar=1,split[va][vb];[vb]crop=112:36:114:0[vc];[va][vc]overlay=0:0[v];[v][t]overlay=eof_action=pass,format=yuv420p[o];
[0:a]aresample=48000[a0];[2]aresample=48000,atrim=0:1.3,afade=out:st=1:d=0.3,volume=$1,adelay=2650:all=1[a1];[3]aresample=48000,volume=$2,adelay=3980:all=1[a2];[a0][a1][a2]amix=3:normalize=0:duration=first,alimiter=limit=.9[a]" -map "[o]" -map "[a]" -c:v libx264 -crf 17 -c:a aac -b:a 192k essai_2d_3d.mp4
