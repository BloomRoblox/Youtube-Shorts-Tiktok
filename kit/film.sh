#!/bin/bash
# ./film.sh EP  -> renders in two halves, adds sound, writes ep/EP/final.mp4 (about 6-9 min; run in background and poll film.log)
cd "$(dirname "$0")"; E=$1; N=$(python3 -c "import json;print(round(json.load(open('ep/$E/timing.json'))['dur']*30))"); H=$((N/2))
python3 shoot.py $E film 0 $H a.mp4 >ep/$E/a.log 2>&1 & python3 shoot.py $E film $H $N b.mp4 >ep/$E/b.log 2>&1 & wait
grep -hE "ERR|LOG" ep/$E/a.log ep/$E/b.log && exit 1
printf "file a.mp4\nfile b.mp4\n" > ep/$E/l.txt
ffmpeg -y -v error -f concat -i ep/$E/l.txt -i ep/$E/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart ep/$E/final.mp4 && echo FILMED $N frames
