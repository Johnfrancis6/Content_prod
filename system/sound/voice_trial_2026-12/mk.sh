V="highpass=f=75,acompressor=threshold=-22dB:ratio=2.2:attack=8:release=120"
fin(){ ffmpeg -v error -y -i $1 -af "$V,loudnorm=I=-16:TP=-1.5:LRA=7:linear=false,aresample=48000" -ac 1 -ar 48000 $2; }
fin 1_explain_1234.wav f1.wav; fin 2_playful_1234.wav f2.wav; fin 3t.wav f3.wav; fin 5_woman_1234.wav f5.wav
ffmpeg -v error -y -i 4b_student_1234.wav -af "rubberband=pitch=1.072:tempo=1.03:formant=preserved:pitchq=quality" s.wav; fin s.wav f4.wav
