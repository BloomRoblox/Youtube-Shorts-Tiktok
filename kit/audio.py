# python3 audio.py EP  -> ep/EP/mix.wav. Original synthesized score per mood + sound effects from script.json
import json,sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
E='ep/'+sys.argv[1]+'/';S=json.load(open(E+'script.json'));J=json.load(open(E+'timing.json'));SH=json.load(open(E+'shots.json'))
SR=48000;D=J['dur'];n=int(round(D*SR));seed=sum(map(ord,sys.argv[1]));r=np.random.default_rng(seed);W={l['id']:l for l in J['lines']}
at=lambda i,k,o:max(0,W[i]['words'][k][1]+o)
v,_=sf.read(E+'voice.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n];mus=np.zeros(n);fx=np.zeros(n)
def put(b,t,x,g=1):
    i=max(0,int(t*SR))
    if i<n:m=min(len(x),n-i);b[i:i+m]+=g*x[:m]
T=lambda d:np.arange(int(d*SR))/SR
f=lambda m:440*2**((m-69)/12)
def noise(d,lo,hi,dec=0):t=T(d);return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),r.standard_normal(len(t)))*np.exp(-t*dec)
def slide(a,b,d):t=T(d);return np.sin(2*np.pi*np.cumsum(a*(b/a)**(t/d))/SR)*np.minimum(1,t*60)*np.minimum(1,(d-t)*30)
def cat(L,step,g=1):
    x=np.zeros(int(SR*(step*len(L)+1.2)))
    for i,y in enumerate(L):j=int(i*step*SR);y=y[:len(x)-j];x[j:j+len(y)]+=y*g
    return x
def ep(m,d,vib=.0035):
    t=T(d);ph=2*np.pi*np.cumsum(f(m)*(1+vib*np.sin(2*np.pi*4.6*t+m)))/SR
    return (np.sin(ph+1.1*np.exp(-t*5)*np.sin(ph*2))+.25*np.sin(2.003*ph)*np.exp(-t*3))*np.exp(-t*1.1)*np.minimum(1,t*90)*np.minimum(1,(d-t)*12)
def pluck(m):t=T(.3);return (np.sin(2*np.pi*f(m)*t)+.4*np.sin(4*np.pi*f(m)*t))*np.exp(-t*14)*np.minimum(1,t*500)
def bell(m):t=T(1.6);return (np.sin(2*np.pi*f(m)*t)+.5*np.sin(2*np.pi*2.76*f(m)*t)*np.exp(-t*3))*np.exp(-t*2.6)*np.minimum(1,t*300)
def kick():t=T(.25);return np.sin(2*np.pi*(45*t+4.7*(1-np.exp(-t*28))))*np.exp(-t*14)
hat=noise(.05,7000,14000,80);snap=noise(.12,1500,6000,35)
clickk=[noise(.03,2500,6000,120),noise(.03,1500,4000,120)]
key=S.get('key',int(r.integers(-3,4)));bpm=S.get('bpm',int(r.integers(104,122)))
def score(m,a,z):
    q=60/bpm;b=np.zeros(n)
    if m=='day':
        P=[[0,-3,5,7],[0,5,-3,7],[0,-5,-3,5]][seed%3];mel=[0,4,7,4,9,7,4,None,2,5,7,None,4,2,0,None]
        k=0;t=a
        while t<z:
            c=48+key+P[(k//8)%4];mi=P[(k//8)%4]==-3;th=3 if mi else 4
            if k%8 in(0,3,6):put(b,t,ep(c-12,q*1.1),.4)
            if k%2:[put(b,t,pluck(c+12+x),.13) for x in(0,th,7)]
            x=mel[k%16]
            if x is not None:put(b,t,pluck(72+key+x),.22)
            if k%8 in(0,5):put(b,t,kick(),.35)
            if k%8 in(2,6):put(b,t,snap,.16)
            put(b,t,hat,.06);k+=1;t+=q/2
    if m=='night':
        k=0;t=a;mel=[0,3,7,8,7,3,2,None,0,3,8,11,7,None,3,2]
        while t<z:
            if k%8==0:put(b,t,ep(36+key,q*4,.01),.42);put(b,t,ep(43+key-(k//8%2),q*4,.01),.18)
            x=mel[k%16]
            if x is not None:put(b,t,bell(72+key+x),.17)
            if k%4==0:put(b,t,kick(),.22);put(b,t+q*.28,kick(),.13)
            k+=1;t+=q*.62
    if m=='red':
        t=T(max(.1,z-a));dr=sum(np.sin(2*np.pi*f(36+key)*x*t+i)/(i+1) for i,x in enumerate((1,1.007,1.5,2.01)));put(b,a,np.tanh(dr)*np.minimum(1,t*8)*(.75+.25*np.sin(2*np.pi*t*bpm/60)),.3)
        k=0;q=60/(bpm*1.15);u=a
        while u<z:put(b,u,kick(),.5);put(b,u,ep(48+key+[0,1,0,3,0,1,6,5][k%8],q*.5),.24);put(b,u+q/2,hat,.12);k+=1;u+=q/2
    if m=='pink':   # wobbly tuba waltz with a toy whistle
        k=0;t=a;P=[0,0,5,7,0,-3,5,7];mel=[7,None,4,9,7,None,5,None,9,7,5,None,4,None,7,12,9,None,5,7,9,11,None,7]
        while t<z:
            c=48+key+P[(k//3)%8]
            if k%3==0:put(b,t,np.tanh(1.8*ep(c-12-(5 if (k//3)%2 else 0),q*.9,.008)),.42);put(b,t,kick(),.2)
            else:[put(b,t,pluck(c+12+x),.13) for x in(0,3 if P[(k//3)%8]==-3 else 4,7)];put(b,t,hat,.08)
            x=mel[k%24]
            if x is not None:put(b,t,ep(72+key+x,q*.8,.012),.16)
            k+=1;t+=q
    if m=='rag':    # stride piano that climbs like stairs
        k=0;t=a;P=[0,0,9,9,2,2,7,7];mel=[0,None,4,7,None,9,7,None,12,None,11,9,None,7,4,None,2,5,None,9,7,None,5,4,2,None,4,7,12,None,None,None]
        while t<z:
            c=48+key+P[(k//4)%8];mi=P[(k//4)%8] in(9,2)
            if k%4==0:put(b,t,ep(c-12-(12 if c>54 else 0),q*.5),.36);put(b,t,kick(),.18)
            if k%4==2:[put(b,t,pluck(c+12-(12 if c>54 else 0)+x),.17) for x in(0,3 if mi else 4,7)];put(b,t,snap,.12)
            x=mel[k%32]
            if x is not None:put(b,t+q*.06*(k%2),pluck(72+key+x),.24);put(b,t+q*.06*(k%2),pluck(84+key+x),.07)
            if k%2:put(b,t,hat,.05)
            k+=1;t+=q/2
    if m=='creep':  # ticking clock and tiptoe strings
        k=0;t=a;mel=[0,None,3,None,6,None,5,None,0,None,3,8,7,None,None,None]
        while t<z:
            put(b,t,clickk[k%2],.22)
            if k%4==0:put(b,t,ep(36+key-(k//16%2),q*2,.01),.4)
            x=mel[k%16]
            if x is not None:put(b,t,pluck(60+key+x),.3)
            k+=1;t+=q/2
    if m=='float':  # lilting 6/8 marimba that keeps rising, with an airy pad and a soft whistle
        k=0;t=a;P=[0,5,-3,7];mel=[0,4,7,12,11,7,9,7,4,5,None,7,2,5,9,14,12,9,11,7,None,7,None,None];q=60/bpm/1.5
        while t<z:
            c=48+key+P[(k//6)%4]-(12 if key>2 else 0);mi=P[(k//6)%4]==-3
            if k%6==0:put(b,t,ep(c-(0 if c<44 else 12),q*4),.4);put(b,t,kick(),.2);[put(b,t,ep(c+12+x,q*6,.006),.06) for x in(0,3 if mi else 4,7)]
            put(b,t,pluck(c+12+[0,7,12,3 if mi else 4,12,7][k%6]),.17)
            if k%6==3:put(b,t,snap,.1)
            x=mel[k%24]
            if x is not None:put(b,t,pluck(72+key-12+x),.26);put(b,t,ep(72+key+x,q*1.6,.01),.07)
            put(b,t,hat,.03 if k%3 else .07);k+=1;t+=q
    if m=='hush':   # wide empty air: slow open fifths and one worried plink
        k=0;t=a;q=60/bpm
        while t<z:
            if k%8==0:[put(b,t,ep(36+key+x-(k//8%2)*2,q*4,.008),.3) for x in(0,7,12)]
            if k%4 in(1,2):put(b,t,bell(72+key+[3,2,0,7][(k//4)%4]),.13)
            if k%8==6:put(b,t,kick(),.2)
            k+=1;t+=q/2
    if m=='cellar': # sneaky office tango on low plucks
        k=0;t=a;q=60/bpm*.8;w=[0,None,None,7,0,None,7,None,-4,None,None,3,-5,None,2,None];mel=[None,12,None,15,14,None,12,None,None,11,None,12,7,None,None,None]
        while t<z:
            if w[k%16] is not None:put(b,t,ep(36+key+w[k%16],q*.7),.5);put(b,t,pluck(48+key+w[k%16]),.2)
            x=mel[k%16]
            if x is not None:put(b,t,pluck(60+key+x),.24)
            if k%4==2:put(b,t,snap,.15)
            put(b,t,hat,.06);k+=1;t+=q/2
    if m=='shanty': # bouncy squeezebox hornpipe in two
        k=0;t=a;P=[0,0,5,7,0,-3,2,7];mel=[7,9,11,12,None,7,4,7,9,12,14,12,9,None,7,None,11,12,14,16,14,11,7,9,12,None,11,9,7,None,None,None]
        def sq(m_,d):x=T(d);return np.tanh(sum(np.sin(2*np.pi*f(m_)*h*w*x)/h for h in(1,2,3,5) for w in(1,1.006)))*np.minimum(1,x*40)*np.minimum(1,(d-x)*25)*(.8+.2*np.sin(2*np.pi*6*x))
        while t<z:
            c=48+key+P[(k//4)%8];mi=P[(k//4)%8] in(-3,2)
            if k%4==0:put(b,t,ep(c-12,q*.8),.45);put(b,t,kick(),.3)
            if k%4==2:put(b,t,ep(c-5,q*.8),.35);put(b,t,snap,.14)
            if k%2:[put(b,t,sq(c+12+x,q*.22),.05) for x in(0,3 if mi else 4,7)]
            x=mel[k%32]
            if x is not None:put(b,t,sq(72+key-12+x,q*.42),.09);put(b,t,pluck(72+key+x),.08)
            put(b,t,hat,.05);k+=1;t+=q/2
    if m=='abyss':  # floating whole-tone chimes over a slow deep bass
        k=0;t=a;mel=[0,4,8,None,10,6,None,2,None,8,4,None,6,None,None,None];q=60/bpm*.9
        while t<z:
            if k%8==0:put(b,t,ep(36+key+(k//8%2)*2,q*4,.012),.5)
            if k%8==5:put(b,t,ep(42+key,q*1.4,.012),.25)
            x=mel[k%16]
            if x is not None:put(b,t,bell(60+key+x),.16);put(b,t+q*.75,bell(72+key+x),.05)
            if k%2==0:put(b,t,clickk[1],.12)
            k+=1;t+=q/2
    if m=='grand':  # proud little brass parade
        k=0;t=a;P=[0,5,7,0,9,5,2,7];mel=[7,None,7,12,None,11,12,14,16,None,14,None,12,9,None,7,9,None,12,14,None,12,11,9,7,None,11,None,12,None,None,None]
        def br(m_,d):x=T(d);g_=np.minimum(1,x*18);return sum(np.sin(2*np.pi*f(m_)*h*x)*np.minimum(1,x*30/h)/h for h in range(1,7))*g_*np.minimum(1,(d-x)*14)
        while t<z:
            c=48+key+P[(k//4)%8];mi=P[(k//4)%8] in(9,2);c-=12*(P[(k//4)%8]>7)
            if k%4==0:put(b,t,br(c-12,q*1.6),.2);put(b,t,kick(),.4);[put(b,t,br(c+12+x,q*1.8),.05) for x in(0,3 if mi else 4,7)]
            if k%4 in(2,3):put(b,t,snap,.16)
            x=mel[k%32]
            if x is not None:put(b,t,br(60+key+x,q*.8),.12)
            k+=1;t+=q/2
    if m=='plaza':  # quick mandolin tarantella in 6/8, tremolo tune over oom-pah-pah guitar
        k=0;t=a;q=60/bpm/3*1.06;P=[0,0,7,7,7,7,0,0,5,5,0,0,7,7,0,0];mel=[7,None,7,8,7,6,7,None,None,12,None,None,11,None,11,12,11,9,8,None,None,5,None,None,8,None,8,9,8,7,5,None,None,2,None,None,3,None,5,7,8,7,3,None,None,0,None,None]
        def md(m_,d):
            x=np.zeros(int(d*SR)+SR//3)
            for j in range(max(1,int(d/.075))):i=int(j*.075*SR);p=pluck(m_)*(1 if j==0 else .55);x[i:i+len(p)]+=p[:len(x)-i]
            return x
        while t<z:
            r_=P[(k//6)%16];c=48+key+r_-(12 if r_>6 else 0);th=4 if r_==7 else 3
            if k%6==0:put(b,t,ep(c-(0 if c<46 else 12),q*2.2),.42);put(b,t,kick(),.25)
            if k%6==3:put(b,t,ep(c-(0 if c<46 else 12)+7,q*2),.3);put(b,t,snap,.1)
            if k%3:[put(b,t,pluck(c+12+x),.11) for x in(0,th,7)]
            put(b,t,hat,.09 if k%3==0 else .04)
            x=mel[k%48]
            if x is not None:
                nx=1
                while mel[(k+nx)%48] is None and nx<4:nx+=1
                put(b,t,md(72+key+x,q*nx*.9),.2)
            k+=1;t+=q
    if m=='still':  # holding your breath: heartbeat, one high held note, plucks that almost move
        k=0;t=a;q=60/bpm;mel=[None,None,0,None,None,1,None,None,None,3,None,1,None,None,None,None]
        x=T(max(.2,z-a));put(b,a,(np.sin(2*np.pi*f(84+key)*x+.6*np.sin(2*np.pi*5*x))+.5*np.sin(2*np.pi*f(79+key)*x))*np.minimum(1,x*2),.045)
        while t<z:
            if k%4==0:put(b,t,kick(),.5);put(b,t+q*.32,kick(),.3)
            if k%8==0:put(b,t,ep(36+key,q*4,.004),.25)
            if mel[k%16] is not None:put(b,t,pluck(67+key+mel[k%16]),.32);put(b,t+.09,pluck(79+key+mel[k%16]),.1)
            k+=1;t+=q/2
    if m=='pan':    # lazy steel-drum beach tune with off-beat skanks and shaker
        k=0;t=a;q=60/bpm*.98;P=[0,5,7,0,-3,5,7,0];mel=[4,None,7,None,9,7,None,4,None,5,None,9,7,None,5,None,2,None,5,7,None,11,None,9,7,None,None,4,None,None,None,None]
        def pan(m_):x=T(.7);return (np.sin(2*np.pi*f(m_)*x+.5*np.sin(2*np.pi*f(m_)*2*x)*np.exp(-x*20))+.55*np.sin(2*np.pi*2*f(m_)*x)*np.exp(-x*5)+.2*np.sin(2*np.pi*3.01*f(m_)*x)*np.exp(-x*9))*np.exp(-x*6)*np.minimum(1,x*200)
        while t<z:
            c=48+key+P[(k//8)%8];mi=P[(k//8)%8]==-3
            if k%8 in(0,3,6):put(b,t,ep(c-(12 if c>45 else 0)+(7 if k%8==6 else 0),q*.7),.45)
            if k%2:[put(b,t,pluck(c+12+x),.15) for x in(0,3 if mi else 4,7)]
            if k%8==4:put(b,t,snap,.18)
            if k%8==0:put(b,t,kick(),.3)
            put(b,t,hat,.09);put(b,t+q/4,hat,.05);x=mel[k%32]
            if x is not None:put(b,t,pan(72+key+x),.24);put(b,t,pan(60+key+x),.1)
            k+=1;t+=q/2
    if m=='gold':return score('day',a,z)
    if m=='teal':   # cool walking bass, finger snaps, vibraphone
        k=0;t=a;w=[0,3,5,6,7,6,5,3,0,3,7,10,8,7,5,2];q=60/(bpm*1.05)
        while t<z:
            put(b,t,ep(36+key+w[k%16],q*.95),.5)
            if k%2:put(b,t,snap,.4)
            put(b,t,hat,.1);put(b,t+q*.66,hat,.07)
            if k%4 in(0,3):[put(b,t+q*.66*(k%4==3),bell(60+key+x),.09) for x in(3,7,10,14)]
            k+=1;t+=q
    if m=='dream':  # music box over soft pads
        k=0;t=a;q=60/bpm;P=[0,-4,3,-2]
        while t<z:
            c=60+key+P[(k//8)%4]
            if k%8==0:[put(b,t,ep(c+x-12,q*4,.006),.16) for x in(0,4,7,11)]
            put(b,t,bell(c+12+[0,7,11,14,16,14,11,7][k%8]),.15)
            if k%8==4:put(b,t,kick(),.15)
            k+=1;t+=q/2
    g=np.zeros(n);g[int(a*SR):int(z*SR)]=1;g=np.convolve(g,np.ones(1920)/1920,'same');return b*g
md=J['moods']
for i,q in enumerate(md):
    z=md[i+1]['t'] if i+1<len(md) else D;x=score(q['m'],q['t'],z);w=x[int(q['t']*SR):int(z*SR)];e=np.sqrt((w**2).mean())+1e-9;mus+=x/e*.1
g=np.ones(n)
for a,k,o,b,k2,o2 in S.get('mute',[]):g[int(at(a,k,o)*SR):int((D if b=='end' else at(b,k2,o2))*SR)]=0
mus=sosfilt(butter(2,6000,'low',fs=SR,output='sos'),mus)*np.convolve(g,np.ones(1440)/1440,'same')
def boom():t=T(.8);return np.tanh(2*np.sin(2*np.pi*(34*t+.58*7*(1-np.exp(-t*12)))))*np.exp(-t*5)+.4*noise(.8,60,400,8)
def boing(a0=170,d=.5):t=T(d);return np.sin(2*np.pi*np.cumsum(a0*(1+.9*t/d)*(1+.12*np.sin(2*np.pi*17*t)))/SR)*np.exp(-t*5)
def clink(q):t=T(.16);return (np.sin(2*np.pi*q*t)+.6*np.sin(2*np.pi*q*1.51*t))*np.exp(-t*32)
def pop(p=500):t=T(.09);return np.sin(2*np.pi*(p*t+p*4*t*t))*np.exp(-t*30)
def ding():t=T(.8);return sum(np.sin(2*np.pi*q*t)*np.exp(-t*w) for q,w in((1568,6),(2093,5),(4186,10)))/3
def wh(d):x=noise(d,500,4500);return x*np.sin(np.pi*np.linspace(0,1,len(x)))**2
def riser(d):t=T(d);return (slide(110,620,d)*.4+noise(d,400,5000)*.5)*(t/d)**2
FX=dict(sneeze=lambda:np.concatenate([slide(420,900,.28)*.25,noise(.3,900,7000,11)*1.6+slide(1300,500,.3)*.4]),croak=lambda:cat([np.tanh(3*slide(150,210,.13)*(1+np.sin(2*np.pi*48*T(.13))))*.6]*2,.19),creak=lambda:np.tanh(4*slide(260,390,.45)*(.5+.5*np.sign(np.sin(2*np.pi*31*T(.45)))))*np.hanning(int(.45*SR))*.4,steps=lambda:cat([pop(300+70*i)+np.pad(kick()*.5,(0,0))[:int(.09*SR)] for i in range(4)],.2),honk=lambda:cat([np.tanh(3*np.sin(2*np.pi*np.cumsum(233*(1-.12*T(.2)/.2))/SR+1.5*np.sin(2*np.pi*233*T(.2))))*np.hanning(int(.2*SR))**.4*.6]*2,.24),bigyawn=lambda:(slide(150,58,2.0)+.5*slide(302,116,2.0)+noise(2.0,150,900)*.5)*np.hanning(int(2.0*SR)),cluck=lambda:cat([slide(700,420,.07),slide(700,420,.07),slide(600,1100,.16)],.13,.7),meow=lambda:np.sin(2*np.pi*np.cumsum(520+260*np.sin(np.pi*np.linspace(0,1,int(.5*SR))))/SR)*np.hanning(int(.5*SR))*.7,bark=lambda:cat([np.tanh(4*slide(420,190,.11))*.7]*2,.2),bonk=lambda:np.concatenate([kick()*1.3])+np.pad(pop(260),(0,int(.25*SR)-int(.09*SR))),yawn=lambda:slide(330,150,1.1)*np.hanning(int(1.1*SR)),pages=lambda:cat([noise(.09,1200,6000,18)]*3,.13),shimmer=lambda:cat([bell(84+x)*.4 for x in(0,4,7,11,14,16)],.08),crack=lambda:cat([noise(.04,900,6000,60)*1.5 for _ in range(4)],.06),slide_up=lambda:slide(220,900,.45),slide_down=lambda:slide(900,180,.5),coins=lambda:sum(np.pad(clink(r.uniform(2600,5200)),(int(o*SR),SR*2-int(o*SR)))[:SR*2] for o in r.uniform(0,1,36))*.16,
 flutter=lambda:cat([noise(.06,1500,7000,30) for _ in range(12)],.05,.6),pops=lambda:cat([pop(550+(i%2)*250) for i in range(6)],.17,.6),boom=boom,thud=lambda:kick()*1.2,whoosh_long=lambda:wh(1.1),
 pop=pop,clink=lambda:clink(2300),boing=boing,boing_hi=lambda:boing(260,.4),wind=lambda:noise(1.6,200,900)*np.hanning(int(1.6*SR)),yank=lambda:np.concatenate([kick()*.8+noise(.25,300,3000,14)*.5,slide(260,1500,.4)*.45]),
 crickets=lambda:cat([np.sin(2*np.pi*4300*T(.03))*np.hanning(1440) for _ in range(6)],.075,.3),tiptoe=lambda:cat([pluck(60+x)*.7 for x in(0,1,3,1,4,3)],.17),ding=ding,riser=lambda:riser(.62),riser_short=lambda:riser(.7),
 growl=lambda:np.tanh(3*np.sin(2*np.pi*np.cumsum(62+9*np.sin(2*np.pi*23*T(1)))/SR))*np.hanning(SR)*.5,sting=lambda:cat([sum(pluck(m) for m in(72,73,78))],.1,.6),tape=lambda:slide(900,140,.35)*.5+noise(.35,800,4000,6)*.4,
 cork=lambda:np.concatenate([slide(240,520,.05),pop(700)*1.4]),steps_up=lambda:cat([pop(320+110*i) for i in range(5)],.13),laugh=lambda:cat([boing(330-15*i,.14) for i in range(5)],.14),knock=lambda:cat([noise(.08,150,900,40)*3]*3,.17),
 phone=lambda:cat([np.sin(2*np.pi*q*T(.09))*np.exp(-T(.09)*14) for q in(1319,1568)],.1,.6),alarm=lambda:cat([slide(600,900,.25) for _ in range(3)],.28,.5),splash=lambda:noise(.6,500,6000,7),glitch=lambda:cat([slide(r.uniform(200,1500),r.uniform(200,1500),.05) for _ in range(7)],.05,.5))
FX.update(bong=lambda:np.pad(sum(np.sin(2*np.pi*q*T(1.8))*np.exp(-T(1.8)*w)/(i+1) for i,(q,w) in enumerate(((196,2),(392,3),(587,4),(988,6)))),(0,0))*.9,
 moo=lambda:np.tanh(2*(slide(150,118,.9)+.5*slide(300,236,.9)+.3*slide(452,350,.9)))*np.hanning(int(.9*SR))*.6,lift=lambda:slide(180,760,.8)*np.hanning(int(.8*SR))*.8+noise(.8,700,5000)*np.hanning(int(.8*SR))*.25,
 bloop=lambda:cat([slide(260,560,.1),slide(200,480,.12)],.15,.9),splat=lambda:noise(.2,200,2500,18)*1.2+np.pad(kick()[:int(.2*SR)],(0,0))*.6,snore=lambda:np.concatenate([np.tanh(3*slide(70,95,.5))*(.5+.5*np.sin(2*np.pi*26*T(.5)))*np.hanning(int(.5*SR))*.5,slide(500,900,.45)*np.hanning(int(.45*SR))*.3]),
 tick=lambda:cat([clickk[0]*3,clickk[1]*3],.25),stomp=lambda:cat([kick()*1.2]*3,.42),crunch=lambda:cat([noise(.06,800,6000,40)*1.8 for _ in range(5)],.055))
FX.update(giggle=lambda:cat([slide(620-40*i+120*(i%2),880-60*i,.075)*np.hanning(int(.075*SR))*1.3 for i in range(8)],.095),hic=lambda:np.concatenate([slide(300,1250,.13)*.9,pop(300)]),
 shutter=lambda:cat([noise(.035,1500,9000,70)*2.2,noise(.05,900,6000,60)*1.8],.075),roll=lambda:noise(1.0,90,520)*(.6+.4*np.sin(2*np.pi*9*T(1.0)))*np.hanning(int(1.0*SR))*2,zip=lambda:slide(240,1500,.35)*np.hanning(int(.35*SR))+wh(.35)*.6,
 vac=lambda:(np.tanh(3*slide(105,125,1.1))*.35+noise(1.1,400,3000)*.4)*np.hanning(int(1.1*SR)),bleat=lambda:np.tanh(3*slide(430,370,.6)*(1+.8*np.sin(2*np.pi*17*T(.6))))*np.hanning(int(.6*SR))*.6,
 whale=lambda:(np.sin(2*np.pi*np.cumsum(180+90*np.sin(np.pi*1.5*np.linspace(0,1,int(1.5*SR))))/SR)+.4*np.sin(2*np.pi*np.cumsum(362+180*np.sin(np.pi*1.5*np.linspace(0,1,int(1.5*SR))))/SR))*np.hanning(int(1.5*SR))*.8)
FX.update(poof=lambda:noise(.55,250,3500,6)*np.minimum(1,T(.55)*40)*1.3,coo=lambda:cat([slide(330,420,.16)*np.hanning(int(.16*SR)),np.sin(2*np.pi*430*T(.42)+2.5*np.sin(2*np.pi*22*T(.42)))*np.hanning(int(.42*SR))],.2,.9),scribble=lambda:cat([noise(.07,2500,9000,20)*1.2 for _ in range(6)],.085),
 whistle=lambda:np.sin(2*np.pi*2350*T(.5)+6*np.sin(2*np.pi*32*T(.5)))*np.hanning(int(.5*SR))**.4*.35,jingle=lambda:cat([bell(84+x)[:int(.5*SR)]*.6 for x in(0,4,2,7,4,9,7)],.15),neigh=lambda:np.tanh(3*np.sin(2*np.pi*np.cumsum((900-500*np.linspace(0,1,int(.8*SR)))*(1+.13*np.sin(2*np.pi*13*T(.8))))/SR))*np.hanning(int(.8*SR))*.4,
 grind=lambda:noise(.7,120,900)*(.4+.6*np.abs(np.sin(2*np.pi*11*T(.7))))*np.hanning(int(.7*SR))*2.2)
for i,c in enumerate(SH[1:]):put(fx,c-.1,wh(.22),.2+.14*(i%2))
for i,k,o,nm,g_ in S['sfx']:put(fx,at(i,k,o),FX[nm](),g_)
rms=lambda x:np.sqrt(np.mean(x[np.abs(x)>1e-3]**2))
mus*=rms(v)*10**(-S.get('music_db',9.5)/20)/rms(mus)
env=np.convolve(np.abs(v),np.ones(4800)/4800,'same');x=v*.95+mus+fx*.34*(1-.4*np.minimum(1,env/.06))
fade=np.ones(n);k=int(.12*SR);fade[-k:]=np.linspace(1,0,k);x=np.tanh(x*fade);sf.write(E+'mix.wav',np.stack([x,x],1),SR);print('mix ok, peak',round(np.abs(x).max(),2))
