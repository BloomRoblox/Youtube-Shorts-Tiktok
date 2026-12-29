# python3 voice.py EP  -> reads ep/EP/script.json, writes voice.wav + timing.json (every word aligned to the audio)
import json,re,subprocess,sys,numpy as np,soundfile as sf
from pocketsphinx import Decoder
from kokoro_onnx import Kokoro
E='ep/'+sys.argv[1]+'/';J=json.load(open(E+'script.json'));k=Kokoro('k.onnx','voices.bin');SR=48000
# name: (kokoro voice, speed, pitch factor, keep length?)
V=dict(narrator=('am_liam',.76,1.56,0),deep=('am_onyx',.95,.8,1),mayor=('am_onyx',.98,.88,1),squeaky=('af_heart',1.,1.75,1),granny=('bf_emma',.95,1.12,1),kid=('af_bella',1.,1.4,1),stairs=('bf_isabella',.86,.9,1),doug=('am_michael',.86,.74,1),brenda=('bf_emma',.86,.76,1),crab=('am_puck',1.02,1.5,1),captain=('am_onyx',.84,.72,1))
for L in J['lines']:assert sum(L['cap'])==len(L['text'].split()),('caption groups do not match word count',L['id'],len(L['text'].split()))
t=.05;out=[];meta=[]
for L in J['lines']:
    v,sp,pit,keep=V[L.get('voice','narrator')];a,sr=k.create(L['text'],voice=v,speed=sp,lang='en-us')
    i=np.where(np.abs(a)>.012)[0];a=a[max(0,i[0]-300):i[-1]+900];sf.write('/tmp/a.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/a.wav','-af',f'asetrate={int(sr*pit)},aresample={SR},atempo={1/pit if keep else 1:.4f},loudnorm=I=-15:TP=-1.5,aresample={SR}','-ac','1','/tmp/b.wav'],check=True)
    b,_=sf.read('/tmp/b.wav');d=len(b)/SR;ws=L['text'].split()
    subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/a.wav','-ar','16000','-ac','1','/tmp/c.wav'],check=True)
    p,_=sf.read('/tmp/c.wav',dtype='int16');z=np.zeros(3200,'int16');al=Decoder(samprate=16000,loglevel='FATAL')
    try:
        al.set_align_text(' '.join({'itched':'itch','floatie':'floating','coo':'coup'}.get(w,w) for w in re.sub(r"[^a-z' ]",'',L['text'].lower()).split()));al.start_utt();al.process_raw(np.concatenate([z,p,z]).tobytes(),full_utt=True);al.end_utt()
        g=[x.start_frame*.01-.2 for x in al.seg() if x.word[0] not in '<['];assert len(g)==len(ws)
        st=[max(0,x*d/(len(a)/sr)) for x in g]+[d]
    except Exception as e:
        print('  estimated timing for',L['id'],e);w=np.cumsum([0]+[len(x)+1.5 for x in ws]);st=list(w/w[-1]*d)
    meta.append(dict(id=L['id'],cap=L['cap'],color=L.get('color'),start=round(t,3),end=round(t+d,3),words=[[x,round(float(t+st[j]),3),round(float(t+st[j+1]),3)] for j,x in enumerate(ws)]))
    out.append((t,b));print(L['id'],round(t,2),round(d,2));t+=d+L.get('gap',.1)
T=np.ceil(t*30)/30;x=np.zeros(int(T*SR)+1)
for s,b in out:j=int(s*SR);b=b[:len(x)-j];x[j:j+len(b)]+=b
W={m['id']:m for m in meta};md=[dict(t=max(0,W[i]['words'][n][1]-.04),m=m) for i,n,m in J['moods']]
sf.write(E+'voice.wav',x,SR);json.dump(dict(dur=T,lines=meta,moods=md),open(E+'timing.json','w'));print('TOTAL',T,'words/s',round(sum(len(m['words'])for m in meta)/sum(m['end']-m['start']for m in meta),2))
