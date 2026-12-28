# python3 check.py EP -> prints shot lengths and writes sheet.jpg with one frame per shot
import json,subprocess,sys,glob,os
E=sys.argv[1];p=f'ep/{E}/';fr=float(sys.argv[2]) if len(sys.argv)>2 else .66
subprocess.run(['python3','shoot.py',E,'still','0.1'],check=True)
s=json.load(open(p+'shots.json'));d=json.load(open(p+'timing.json'))['dur'];e=s[1:]+[d]
L=[round(b-a,2) for a,b in zip(s,e)];print(len(s),'shots, longest',max(L),'shortest',min(L),L)
for f in glob.glob(p+'mid/*.jpg'):os.remove(f)
subprocess.run(['python3','shoot.py',E,'still']+[str(round(a+(b-a)*fr,2)) for a,b in zip(s,e)],check=True,env={**os.environ,'OUT':p+'mid'})
subprocess.run(['montage']+sorted(glob.glob(p+'mid/*.jpg'))+['-resize','270x','-tile','9x','-geometry','+3+3',p+'sheet.jpg'],check=True)
