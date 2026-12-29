import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,out=document.getElementById('o'),cx=out.getContext('2d');
const R=new T.WebGLRenderer({antialias:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const {sin,cos,PI,min,max,abs,floor}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,p)=>a+(b-a)*p,ss=p=>{p=cl(p);return p*p*(3-2*p)},eo=p=>1-(1-cl(p))**3;
const back=p=>{p=cl(p);const c=1.9;return 1+(c+1)*(p-1)**3+c*(p-1)**2};
const rnd=s=>{const x=sin(s*127.1+311.7)*43758.5453;return x-floor(x)};
const mats={},M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new T.MeshLambertMaterial({color:c,...o}))};
const geos={};
function box(w,h,d,c,r=.08,o){const k=[w,h,d,r];const g=geos[k]||(geos[k]=r?new RB(w,h,d,2,min(r,w/2.1,h/2.1,d/2.1)):new T.BoxGeometry(w,h,d));const m=new T.Mesh(g,typeof c=='object'?c:M(c,o));m.castShadow=m.receiveShadow=true;return m}
function cyl(a,b,h,c,n=24,o){const m=new T.Mesh(new T.CylinderGeometry(a,b,h,n),M(c,o));m.castShadow=m.receiveShadow=true;return m}
const at=(m,x,y,z,p)=>{m.position.set(x,y,z);p&&p.add(m);return m};
const grp=(p,x=0,y=0,z=0)=>at(new T.Group(),x,y,z,p);
function ctex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function sign(txt,w,h,fg,bg,size){return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:ctex(w*100,h*100,g=>{g.fillStyle=bg;g.fillRect(0,0,w*100,h*100);g.fillStyle=fg;g.font=`${size}px Cap`;g.textAlign='center';g.textBaseline='middle';txt.split('\n').forEach((l,i,a)=>g.fillText(l,w*50,h*50+(i-(a.length-1)/2)*size*1.15))})}))}
// ---------- faces (drawn here, original)
const fc={};
function face(n){return fc[n]||(fc[n]=new T.MeshBasicMaterial({transparent:true,map:ctex(256,256,g=>{
 const D='#1d1a22';g.lineCap='round';g.lineJoin='round';g.strokeStyle=g.fillStyle=D;
 const lid=ry=>ry<18?.62:ry<22?.4:0;const eye=(x,rx,ry)=>{const L=x<128,r=L?37:44,cx=L?80:178,cy=L?100:94;g.fillStyle='#fff';g.strokeStyle=D;g.lineWidth=7;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.stroke();g.fillStyle=D;g.beginPath();g.arc(cx+(L?8:-9),cy+(lid(ry)?10:3),L?13:16,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx+(L?12:-4),cy+(lid(ry)?5:-3),4.5,0,7);g.fill();if(lid(ry)){g.save();g.beginPath();g.rect(cx-r-8,cy-r-8,2*r+16,2*r*lid(ry)+8);g.clip();g.fillStyle='rgba(120,70,50,.85)';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.restore();g.beginPath();g.moveTo(cx-r,cy-r+2*r*lid(ry));g.lineTo(cx+r,cy-r+2*r*lid(ry));g.stroke()}};
 const big=(x,r,pr,dy=0)=>{g.fillStyle='#fff';g.strokeStyle=D;g.lineWidth=6;g.beginPath();g.arc(x,104,r,0,7);g.fill();g.stroke();g.fillStyle=D;g.beginPath();g.arc(x,104+dy,pr,0,7);g.fill()};
 const line=(w,...p)=>{g.strokeStyle=D;g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)g.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);g.stroke()};
 const open=(y,w,h)=>{g.fillStyle='#5a1420';g.strokeStyle=D;g.lineWidth=7;g.beginPath();g.moveTo(128-w,y);g.quadraticCurveTo(128,y-6,128+w,y);g.quadraticCurveTo(128+w*.8,y+h,128,y+h);g.quadraticCurveTo(128-w*.8,y+h,128-w,y);g.closePath();g.fill();g.stroke();g.fillStyle='#f07f86';g.beginPath();g.ellipse(128,y+h*.78,w*.45,h*.18,0,0,7);g.fill()};
 if(n=='nervous'){big(78,36,10,4);big(180,42,10,6);g.fillStyle='#fff';g.strokeStyle=D;g.lineWidth=7;g.beginPath();g.roundRect(76,166,104,34,14);g.fill();g.stroke();for(const x of[102,128,154]){g.beginPath();g.moveTo(x,168);g.lineTo(x,198);g.stroke()}g.fillStyle='#64c8ff';for(const[x,y]of[[26,70],[232,104],[34,150]]){g.beginPath();g.ellipse(x,y,8,13,0,0,7);g.fill()}}
 if(n=='happy'){eye(82,15,25);eye(174,15,25);open(160,42,46)}
 if(n=='smile'){eye(82,15,25);eye(174,15,25);line(9,88,165,128,200,168,165)}
 if(n=='smug'){eye(82,15,16);eye(174,15,16);line(10,58,82,84,78,104,88);line(10,152,88,172,78,198,82);line(9,96,176,140,188,170,160)}
 if(n=='flat'){eye(82,14,20);eye(174,14,20);line(9,100,178,128,174,156,178)}
 if(n=='shock'){big(74,40,9);big(182,47,8);g.fillStyle='#5a1420';g.beginPath();g.ellipse(128,186,20,30,0,0,7);g.fill();line(9,48,54,76,38,104,54);line(9,152,54,180,38,208,54)}
 if(n=='tired'){eye(82,15,16);eye(174,15,16);g.strokeStyle='rgba(90,50,90,.55)';g.lineWidth=7;for(const x of[80,178]){g.beginPath();g.arc(x,128,32,.5,PI-.5);g.stroke()}line(9,104,190,128,182,156,192)}
 if(n=='yawn'){line(11,44,74,76,104,108,78);line(11,148,78,180,104,212,74);g.fillStyle='#5a1420';g.strokeStyle=D;g.lineWidth=8;g.beginPath();g.ellipse(128,172,50,68,0,0,7);g.fill();g.stroke();g.fillStyle='#f07f86';g.beginPath();g.ellipse(128,216,30,18,0,0,7);g.fill();g.fillStyle='#64c8ff';g.beginPath();g.ellipse(30,104,8,13,0,0,7);g.fill()}
 if(n=='puff'){big(74,42,9,-4);big(182,46,9,-6);g.fillStyle='rgba(255,80,100,.55)';for(const x of[50,206]){g.beginPath();g.ellipse(x,178,40,32,0,0,7);g.fill()}g.strokeStyle=D;g.lineWidth=9;g.beginPath();for(let i=0;i<=8;i++)g.lineTo(96+i*8,190+(i%2?7:-7));g.stroke();line(9,40,40,70,58,100,56);line(9,156,56,186,58,216,40)}
 if(n=='up'){big(76,36,14,-19);big(180,43,16,-23);line(9,108,184,128,174,148,184)}
 if(n.startsWith('ink')){g.fillStyle='#fff';const h=n=='inkmad'?16:n=='inkjoy'?30:26;for(const x of[82,174]){g.beginPath();g.ellipse(x,104,17,h,0,0,7);g.fill()}g.strokeStyle='#fff';g.lineWidth=11;g.beginPath();if(n=='inkjoy')g.arc(128,150,40,.2,PI-.2);else{g.moveTo(98,182);g.lineTo(158,182)}g.stroke()}
 if(n.startsWith('cry')){eye(82,17,26);eye(174,17,26);line(10,52,82,74,62,102,60);line(10,154,60,182,62,204,82);g.fillStyle='#64c8ff';for(const x of [64,192]){g.beginPath();g.roundRect(x-11,134,22,122,11);g.fill()}g.fillStyle='#d6f3ff';for(const x of [60,188]){g.beginPath();g.roundRect(x-3,146,7,70,3);g.fill()}
  n=='cry'?line(9,98,196,128,164,158,196):open(168,30,40)}
 if(n=='joy'){for(const x of [80,176])line(12,x-24,116,x,80,x+24,116);open(152,46,56);g.fillStyle='rgba(255,90,110,.45)';for(const x of [44,212]){g.beginPath();g.ellipse(x,148,20,13,0,0,7);g.fill()}}
 if(n.startsWith('baby')){eye(74,21,31);eye(182,21,31);g.fillStyle='rgba(255,90,110,.45)';for(const x of [36,220]){g.beginPath();g.ellipse(x,160,22,15,0,0,7);g.fill()}
  if(n=='baby')open(164,38,48);else line(9,100,170,128,196,156,170)}
 })}))}
// ---------- characters: feet at y=0, faces +z, 5.25 tall
function hair(h,style,c){const b=(w,hh,d,x,y,z,rz=0,rx=0)=>{const m=box(w,hh,d,c,.12);at(m,x,y,z,h);m.rotation.set(rx,0,rz)};
 if(style=='spike'){b(1.42,.42,1.42,0,1.2,-.04);b(1.42,.8,.35,0,.85,-.58);for(let i=0;i<5;i++)b(.36,.75,.5,-.5+i*.25,1.5+.1*sin(i*2),.25-.12*(i%2),.5-i*.25,.25);for(let i=0;i<4;i++)b(.4,.65,.5,-.45+i*.3,1.45,-.3,.4-i*.26,-.3)}
 if(style=='wild'){b(1.46,.5,1.46,0,1.2,-.04);b(1.46,.9,.4,0,.85,-.6);for(let i=0;i<11;i++)b(.34,.95+.35*sin(i*2.3),.42,-.75+i*.15,1.55+.12*sin(i*3),.35-.35*(i%3),.95-i*.19,(i%3-1)*.5);b(.34,.6,.3,-.45,1.0,.62,.5);b(.34,.5,.3,.1,1.05,.64,-.3)}
 if(style=='short'){b(1.4,.4,1.4,0,1.2,-.05);b(1.4,.7,.35,0,.9,-.56);b(.5,.3,.4,.35,1.32,.45,.2)}
 if(style=='bun'){b(1.42,.42,1.42,0,1.18,-.03);b(1.42,1.0,.35,0,.7,-.58);b(.75,.7,.7,0,1.65,-.2);b(.25,.7,.9,-.68,.85,-.2);b(.25,.7,.9,.68,.85,-.2)}
 if(style=='long'){b(1.44,.42,1.44,0,1.18,-.03);b(1.5,1.9,.4,0,.3,-.6);b(.28,1.6,.8,-.7,.45,-.25);b(.28,1.6,.8,.7,.45,-.25);b(.7,.3,.3,-.3,1.05,.62,.2)}
 if(style=='curl'){b(.22,.55,.22,0,1.45,.1,.3);b(.42,.2,.22,.12,1.72,.1)}
 if(style=='tophat'){b(1.42,.5,.4,0,.9,-.5)}}
function ch(o){const g=new T.Group();g.b=grp(g);const s=M(o.skin),sh=M(o.shirt),pa=M(o.pants);
 const limb=(x,y,m1,m2,cut)=>{const p=grp(g.b,x,y,0);at(box(.96,2-cut,.96,m1),0,-(2-cut)/2,0,p);at(box(.94,cut,.94,m2),0,-2+cut/2,0,p);return p};
 g.lL=limb(-.5,2,pa,M(o.shoe||'#2b2b33'),.45);g.lR=limb(.5,2,pa,M(o.shoe||'#2b2b33'),.45);
 g.up=grp(g.b,0,2,0);at(box(1.98,2,.98,sh),0,1,0,g.up);
 const arm=(x)=>{const p=grp(g.up,x,1.85,0);at(box(.94,1.25,.94,sh),0,-.45,0,p);at(box(.9,.8,.9,s),0,-1.42,0,p);return p};
 g.aL=arm(-1.48);g.aR=arm(1.48);g.h=grp(g.up,0,2,0);at(box(1.26,1.26,1.2,s,.22),0,.64,0,g.h);
 g.f=new T.Mesh(new T.PlaneGeometry(1.14,1.14),face(o.face||'smile'));at(g.f,0,.62,.612,g.h);hair(g.h,o.hair||'short',M(o.hc||'#3a2418'));
 g.face=n=>{g.f.material=face(n)};
 g.walk=(t,a=.7,sp=11)=>{const q=sin(t*sp)*a;g.lL.rotation.x=q;g.lR.rotation.x=-q;g.aL.rotation.x=-q;g.aR.rotation.x=q;g.b.position.y=abs(cos(t*sp))*.16*a};
 g.S=k=>{g.scale.setScalar(k);return g};return g}
const stache=(c,col)=>{for(const x of[-1,1]){const m=at(box(.5,.24,.2,col,.1),x*.22,.31,.68,c.h);m.rotation.z=-x*.32}return c};
const P={
 me:()=>{const c=ch({skin:'#ffc99b',shirt:'#12b5a6',pants:'#3a4a8c',hair:'wild',hc:'#e8501f',shoe:'#f4f4f4'});at(box(1.0,.45,.1,'#0d8f84'),0,.45,.5,c.up);at(box(.08,.5,.1,'#fff'),-.25,1.6,.5,c.up);at(box(.08,.5,.1,'#fff'),.25,1.6,.5,c.up);return c},
 mail:()=>{const c=ch({skin:'#8d5a3b',shirt:'#4d8fe0',pants:'#26386b',hair:'short',hc:'#1c1410',face:'smug'});at(box(1.5,.4,1.5,'#26386b'),0,1.4,0,c.h);at(box(1.3,.12,.7,'#1b2850'),0,1.26,.95,c.h);const b=at(box(.6,1.3,1.5,'#a5713d'),1.15,.1,.1,c.up);at(box(.18,2.6,.08,'#a5713d'),0,1,.52,c.up).rotation.z=.75;return stache(c,'#1c1410')},
 teach:()=>{const c=ch({skin:'#f3c6a5',shirt:'#c0467e',pants:'#6b4a7d',hair:'bun',hc:'#5b3420',face:'smile'});for(const x of [-.27,.27]){const r=new T.Mesh(new T.TorusGeometry(.22,.035,8,24),M('#222'));at(r,x,.76,.66,c.h)}return c},
 mayor:()=>{const c=ch({skin:'#f0b98d',shirt:'#23233a',pants:'#23233a',hair:'tophat',hc:'#d9d9de',shoe:'#0f0f14',face:'cry'});at(box(.7,1.5,.06,'#fff',.02),0,1.2,.5,c.up);at(box(.24,1.1,.06,'#d32f3f',.02),0,1.25,.55,c.up);const s=at(box(.42,2.5,.06,'#ffc928',.02),0,1,.56,c.up);s.rotation.z=.72;s.scale.y=.98;
   at(cyl(1.02,1.02,.12,'#15151f'),0,1.3,0,c.h);at(cyl(.7,.66,1.1,'#15151f'),0,1.9,0,c.h);at(cyl(.69,.68,.25,'#ffc928'),0,1.5,0,c.h);return stache(c,'#e8e8ee')},
 p:(i)=>{const sk=['#ffd2ad','#7a4a2e','#e0a274','#b87a50'],sh=['#ff6b4a','#ffd23f','#8a5cf0','#4cc36a','#ff7fb5','#3fa7ff'],pa=['#34406e','#4b4b55','#7a4b2c','#2f6b5a'],h=['short','long','spike','bun'],hc=['#2a1a12','#e9c04a','#6b3a1e','#111','#b5482a'];return ch({skin:sk[i%4],shirt:sh[i%6],pants:pa[(i*3)%4],hair:h[(i*7+1)%4],hc:hc[(i*2)%5],face:i%2?'happy':'smile'})},
 banker:()=>{const c=ch({skin:'#eab48c',shirt:'#3f7d4e',pants:'#2b3a30',hair:'short',hc:'#6b3a1e',face:'smug'});at(box(.55,1.4,.06,'#fff',.02),0,1.25,.5,c.up);at(box(.22,1.0,.06,'#ffc928',.02),0,1.3,.55,c.up);return stache(c,'#6b3a1e')},
 dentist:()=>{const c=ch({skin:'#c98a5e',shirt:'#f3fbff',pants:'#7fd1d8',hair:'bun',hc:'#2a1a12',face:'happy'});at(box(.6,.12,.06,'#7fd1d8',.02),0,1.4,.5,c.up);at(box(.12,.6,.06,'#7fd1d8',.02),0,1.4,.5,c.up);const b=grp(c.aR,0,-2.1,.3);at(box(.22,2.6,.22,'#ff7fb5'),0,.6,0,b);at(box(.3,.7,.5,'#fff'),0,1.8,.2,b);return c},
 baby:()=>{const c=new T.Group(),s=M('#ffd0b0');c.up=grp(c);at(box(2.3,1.9,1.7,s,.4),0,1.35,0,c.up);at(box(2.5,1.0,1.9,'#fff',.35),0,.55,0,c.up);at(box(.5,.35,.1,'#7fc8ff'),0,.75,.96,c.up);
   const bib=at(cyl(.85,.85,.12,'#7fd8ff'),0,1.95,.82,c.up);bib.rotation.x=PI/2;
   for(const x of [-1,1]){const l=grp(c,x*.8,.45,.7);at(box(.85,.8,1.7,s,.3),x*.25,0,.6,l);at(box(.8,.95,.5,s,.2),x*.25,.12,1.45,l)}
   const arm=x=>{const p=grp(c.up,x*1.2,2.0,0);at(box(.7,1.6,.75,s,.3),0,-.65,0,p);return p};c.aL=arm(-1);c.aR=arm(1);
   c.h=grp(c.up,0,2.25,0);at(box(2.7,2.4,2.4,s,.5),0,1.15,0,c.h);c.f=new T.Mesh(new T.PlaneGeometry(2.1,2.1),face('baby'));at(c.f,0,1.05,1.215,c.h);for(const x of [-1,1])at(box(.3,.6,.5,s,.14),x*1.42,1,0,c.h);
   const hh=grp(c.h,0,.0,0);hh.scale.setScalar(1.7);hair(hh,'curl',M('#8a5a2c'));c.face=n=>c.f.material=face(n);return c}};
// ---------- world
function sky(s,a,b,fog=[70,260]){s.background=ctex(4,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,4,512)});if(fog)s.fog=new T.Fog(b,...fog)}
function lights(s,r=45,c=[0,0,0],dir=[25,50,30],amb=1.55){s.add(new T.HemisphereLight('#e4f3ff','#b9a58c',amb));const d=new T.DirectionalLight('#fff3d6',2.5);d.position.set(c[0]+dir[0],c[1]+dir[1],c[2]+dir[2]);d.target.position.set(...c);s.add(d,d.target);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:260});d.shadow.bias=-.0006;d.shadow.normalBias=.05*r/45;return d}
function house(c,roof,i){const g=new T.Group();at(box(12,9,11,c,.15),0,4.5,0,g);at(box(12.5,.7,11.5,'#e9e2d2',.1),0,.35,0,g);
 const sh=new T.Shape([new T.Vector2(-7,0),new T.Vector2(7,0),new T.Vector2(0,5.2)]);const r=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:12.6,bevelEnabled:false}),M(roof));r.castShadow=true;at(r,0,9,-6.3,g);
 at(box(1.6,4,1.6,'#a4553f'),3.6,12.4,-2,g);at(box(2.4,4.6,.3,'#7a4526'),0,2.6,5.55,g);at(box(.3,.3,.3,'#ffcf3f'),.75,2.6,5.8,g);at(box(3.4,.5,2,'#d8d0c0'),0,.35,6.4,g);
 for(const x of [-3.9,3.9]){at(box(2.8,2.8,.25,'#fff'),x,4.6,5.5,g);at(box(2.3,2.3,.25,'#8fd6ff',.02,{emissive:'#1d5f86',emissiveIntensity:.35}),x,4.6,5.58,g);at(box(.18,2.4,.3,'#fff',.02),x,4.6,5.6,g);at(box(2.4,.18,.3,'#fff',.02),x,4.6,5.6,g);at(box(3,.6,.8,'#b5653a'),x,2.9,5.8,g);for(let k=0;k<4;k++)at(box(.5,.5,.5,['#ff5f7e','#ffd23f','#fff'][(k+i)%3]),x-1+k*.66,3.35,5.8,g)}return g}
function tree(k=1){const g=new T.Group();at(box(1.1,4,1.1,'#8a5a33'),0,2,0,g);at(box(5,3,5,'#46b348',.3),0,5,0,g);at(box(3.6,2.6,3.6,'#5cc857',.3),0,7.3,0,g);g.scale.setScalar(k);return g}
function cloud(k,seed){const g=new T.Group();for(let i=0;i<5;i++){const m=at(box(6,3.6,5,'#f3f8ff',.9,{emissive:'#a9c9ea',emissiveIntensity:.3}),(i-2)*3.6,rnd(seed+i)*1.8+(2-abs(i-2))*.9,rnd(seed+i*3)*3,g);m.scale.setScalar(.8+rnd(seed+i*7)*.5)}g.scale.setScalar(k);return g}
function town(s,o={}){sky(s,'#3f9bff','#c9ecff');
 at(box(400,1,400,'#6fce5a',0),0,-.56,0,s);at(box(13,1,260,'#5b606c',0),0,-.5,-30,s);for(const x of [-8.2,8.2])at(box(3.4,1,260,'#d9d4c8',0),x,-.35,-30,s);
 for(let i=0;i<22;i++)at(box(.6,.1,3.4,'#ffe27a',0),0,.0,40-i*8,s);
 const c=['#ffd9a0','#ff9d8a','#a8d8ff','#fff0b8','#c9b6ff','#b4eebb'],r=['#d2483f','#3f6bc9','#2f9a78','#8c4bb0','#e07b2a'];
 for(let i=0;i<6;i++)for(const x of [-1,1]){const h=house(c[(i*2+(x>0?3:0))%6],r[(i+(x>0?2:0))%5],i);h.rotation.y=-x*PI/2;at(h,x*19,0,22-i*17,s);at(tree(.9+rnd(i+x)*.3),x*12.6,0,13.6-i*17,s)}
 for(let i=0;i<9;i++)at(cloud(1.2+rnd(i)*1,i*11),(i-4)*28,44+rnd(i*5)*22,-90-rnd(i)*50,s);return s}
function coinMesh(n){const g=new T.CylinderGeometry(.5,.5,.14,18);const m=new T.InstancedMesh(g,M('#ffc51f',{emissive:'#a85f00',emissiveIntensity:.45}),n);m.castShadow=true;m.frustumCulled=false;return m}
const D=new T.Object3D();
function rain(m,t,o){for(let i=0;i<m.count;i++){const sp=o.v*(.8+.4*rnd(i*3));let y=o.top+rnd(i)*o.h-sp*t;let x=(rnd(i*5)-.5)*o.w,z=(rnd(i*9)-.5)*o.d+(o.z||0);if(o.gap)x+=x>0?o.gap:-o.gap;let fl=y<(o.floor??.1);if(fl)y=(o.floor??.1)+rnd(i*2)*.12;D.position.set(x+(o.x||0),y,z);fl?D.rotation.set(rnd(i)*.3,0,rnd(i*4)*.3):D.rotation.set(t*7+i,i,t*5);D.scale.setScalar(o.s||1);D.updateMatrix();m.setMatrixAt(i,D.matrix)}m.instanceMatrix.needsUpdate=true}
function bigCoin(){const g=new T.Group();const o={emissive:'#b36a00',emissiveIntensity:.5};const a=at(cyl(1,1,.24,'#ffc51f',36,o),0,0,0,g);a.rotation.x=PI/2;for(const z of [-.13,.13]){const r=at(new T.Mesh(new T.TorusGeometry(.82,.07,8,36),M('#ffe27a',o)),0,0,z,g);const q=at(box(.62,.62,.1,'#ffe27a',.03,o),0,0,z*.9,g);q.rotation.z=PI/4}return g}
function truck(){const g=new T.Group();at(box(5,5,8,'#fbfbfb',.25),0,3.6,-1,g);at(box(5.05,.8,8.05,'#e23b4b',.05),0,3.2,-1,g);at(box(4.8,3.2,3,'#fbfbfb',.25),0,2.6,4,g);at(box(4.2,1.5,.2,'#79c9f5'),0,3.3,5.5,g);for(const x of [-2.4,2.4])for(const z of [3.8,-3]){const w=at(cyl(1.05,1.05,.7,'#23232a'),x,1.05,z,g);w.rotation.z=PI/2;const q=at(cyl(.5,.5,.75,'#cfd3da'),x,1.05,z,g);q.rotation.z=PI/2}for(const x of [-1.6,1.6])at(box(.7,.6,.2,'#ffe27a'),x,1.9,5.5,g);const s=sign('MAIL',3.8,1.4,'#e23b4b','#fbfbfb',120);s.rotation.y=PI/2;at(s,2.54,4.9,-1,g);const s2=sign('MAIL',2.6,.8,'#e23b4b','#fbfbfb',72);at(s2,0,5.4,3.02,g);return g}
function shoe(){const g=new T.Group();at(box(5,.9,11,'#fff',.4),0,.45,0,g);at(box(4.6,2.6,10.4,'#ff4d5e',.9),0,1.9,0,g);at(box(4.6,5.6,5.2,'#ff4d5e',.6),0,3.9,-2.5,g);at(box(3.4,.3,4,'#3a1118',.1),0,6.65,-2.5,g);const tg=at(box(2.6,3.4,.6,'#ffd9dc',.25),0,5.4,.5,g);tg.rotation.x=-.35;for(let i=0;i<4;i++){const l=at(box(3.4,.3,.35,'#fff',.12),0,3.5+i*.75,1.7-i*.35,g);l.rotation.z=i%2?.16:-.16}
 at(box(.2,2.4,1.7,'#7a4526'),2.35,2.0,-2.6,g);at(box(.2,1.1,1.1,'#ffe9a0',.02,{emissive:'#a87a00',emissiveIntensity:.4}),2.35,4.6,-2.6,g);at(box(4.7,1.5,2.6,'#fff',.5),0,1.7,4.2,g);return g}
function fountain(){const g=new T.Group();at(cyl(5,5.3,1.5,'#cfc8ba',32),0,.75,0,g);at(cyl(4.4,4.4,.2,'#45b9f2',32,{emissive:'#0f6fa8',emissiveIntensity:.4}),0,1.5,0,g);at(cyl(.6,.9,4,'#cfc8ba'),0,2.5,0,g);at(cyl(2.2,1.2,.6,'#cfc8ba',28),0,4.4,0,g);g.dr=[];for(let i=0;i<40;i++)g.dr.push(at(box(.22,.4,.22,'#a9e6ff',.08),0,0,0,g));g.up=t=>g.dr.forEach((d,i)=>{const p=(t*1.3+rnd(i))%1,a=i*2.4;const r=.3+p*3.2;d.position.set(cos(a)*r,4.8+3.4*p-7.2*p*p,sin(a)*r)});return g}

const sock=(s,x=0,y=0,z=0,k=1)=>{const g=grp(s,x,y,z);g.scale.setScalar(k);at(box(1.9,3.9,1.7,'#fff',.45),0,2.6,0,g);for(const q of[3.9,3.25])at(box(1.96,.34,1.76,'#e23b4b',.12),0,q,0,g);at(box(1.9,1.4,3.1,'#fff',.55),0,.7,.6,g);at(box(1.94,1.0,.9,'#e23b4b',.4),0,.65,1.78,g);const e=[-.42,.42].map((q,i)=>{const w=at(new T.Mesh(new T.SphereGeometry(.44+.1*i,20,16),M('#fff')),q,2.45,.85,g);return at(new T.Mesh(new T.SphereGeometry(.2,14,12),M('#111')),0,0,.33+.07*i,w)});g.m=at(box(.7,.14,.12,'#1d1a22',.05),0,1.75,.88,g);const h=grp(g,0,4.5,0);at(cyl(.55,.5,.6,'#3a4a8c'),0,.3,0,h);at(cyl(.9,.9,.1,'#3a4a8c'),0,.02,0,h);g.eyes=(t,a=.17)=>e.forEach((p,i)=>{p.position.x=a*sin(t*(9+i*4));p.position.y=a*cos(t*(11+i*3))});g.look=(x,y)=>e.forEach(p=>{p.position.x=x;p.position.y=y});g.say=o=>{g.m.scale.y=o?4:1};return g};
function mood(s,m){ // recolour an already-built scene: 'night' purple or 'red' alarm
 s.children.filter(o=>o.isLight).forEach(o=>s.remove(o));const N=m=='night';const Q={night:[['#0b0726','#2a1a66','#6a3fa0'],'#3a2478',26,150,'#8f7dff','#2a1650',1.25,'#b9c4ff',1.5],red:[['#1a0206','#7a0d14','#ff4a22'],'#a81e18',24,130,'#ff6a4a','#3a0608',1.3,'#ff8a5a',1.9],teal:[['#04131f','#0b4a5c','#35c4b5'],'#0f5a68',26,140,'#7ff5e6','#0a2a3a',1.5,'#c9fff4',1.5],dream:[['#0a1040','#2b3fa8','#f0a3d8'],'#5a62c8',40,190,'#c3c9ff','#5a3a80',1.7,'#ffe9c4',1.9],pink:[['#f0708f','#ff9fae','#ffd9d0'],'#ffb9bb',50,190,'#ffe9ec','#d97a8a',1.75,'#fff0dc',2.2],gold:[['#ffb45a','#ffd98a','#fff1c9'],'#ffe2a6',60,220,'#fff0d0','#c79a6a',1.7,'#ffc46b',2.6]}[m];
 s.background=ctex(4,512,g=>{const q=g.createLinearGradient(0,0,0,512);Q[0].forEach((c,i)=>q.addColorStop(i/2,c));g.fillStyle=q;g.fillRect(0,0,4,512)});s.fog=new T.Fog(Q[1],Q[2],Q[3]);
 s.add(new T.HemisphereLight(Q[4],Q[5],Q[6]));const d=new T.DirectionalLight(Q[7],Q[8]);d.position.set(N?-20:18,46,N?26:20);s.add(d,d.target);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:200});d.shadow.bias=-.0006;d.shadow.normalBias=.05;
 if(N){const mo=at(new T.Mesh(new T.CircleGeometry(9,40),new T.MeshBasicMaterial({color:'#fdf6d8',fog:false})),-20,62,-130,s);s.moon=mo;for(let i=0;i<70;i++)at(new T.Mesh(new T.PlaneGeometry(.7,.7),new T.MeshBasicMaterial({color:'#fff',fog:false})),(rnd(i)-.5)*190,30+rnd(i*3)*100,-150,s)}return d}
const INK=new T.MeshBasicMaterial({color:'#120c1f'}),INKF=new T.MeshBasicMaterial({color:'#120c1f',fog:false});
const ink=(c,f='ink')=>{c.traverse(m=>{if(m.isMesh&&m!==c.f){m.material=INK;m.castShadow=false}});if(c.f)c.face(f);return c}; // living shadow
const lay=c=>{const g=new T.Group();c.rotation.x=-PI/2;c.scale.z=.02;g.add(c);g.position.y=.12;g.c=c;return g}; // flat on the ground, feet at the origin, head toward -z
const noShadow=o=>{o.traverse(m=>m.castShadow=false);return o};
function cat(c='#f0953a'){const g=new T.Group();at(box(1.3,1.2,2.4,c,.3),0,1.2,0,g);const h=g.h=grp(g,0,2.3,1.1);at(box(1.5,1.3,1.3,c,.3),0,0,0,h);for(const x of[-.5,.5]){const e=at(new T.Mesh(new T.ConeGeometry(.32,.6,4),M(c)),x,.85,0,h);e.castShadow=true}g.f=new T.Mesh(new T.PlaneGeometry(1.25,1.25),face('flat'));at(g.f,0,.02,.67,h);for(const x of[-.4,.4])for(const z of[-.8,.8])at(box(.4,.8,.4,c,.1),x,.4,z,g);const t=g.t=grp(g,0,1.6,-1.2);at(box(.3,1.7,.3,c,.12),0,.8,0,t);g.face=n=>{g.f.material=face(n)};return g}
function dog(c='#c98f57'){const g=cat(c);g.h.children.filter(o=>o.geometry.type=='ConeGeometry').forEach(o=>g.h.remove(o));for(const x of[-.85,.85])at(box(.3,1.1,.7,'#7a4b2c',.12),x,-.05,0,g.h);at(box(.8,.55,.5,'#e8c49a',.18),0,-.3,.75,g.h);at(box(.32,.24,.2,'#1d1a22',.08),0,-.12,1.03,g.h);return g}
function gardener(k=1){ // goofy sky giant: straw hat, huge googly eyes
 const g=new T.Group();g.scale.setScalar(k);const s=M('#6fae5a'),h=g.h=grp(g,0,0,0);at(box(9,8,7,s,1.6),0,0,0,h);
 const e=[-2,2.2].map((x,i)=>{const w=at(new T.Mesh(new T.SphereGeometry(1.7+.35*i,28,20),M('#fff',{emissive:'#fff',emissiveIntensity:.35})),x,1.1,2.9,h);return at(new T.Mesh(new T.SphereGeometry(.62,18,14),M('#120a14')),0,0,1.35+.35*i,w)});
 g.look=(x,y)=>e.forEach((p,i)=>{p.position.x=x;p.position.y=y});
 g.mouth=grp(h,0,-1.9,3.5);at(box(5.2,1.3,.4,'#4a0f1a',.3),0,0,0,g.mouth);for(let i=0;i<5;i++)at(box(.8,.62,.3,'#fff6d8',.1),-1.9+i*.95,.36,.16,g.mouth);
 at(box(1.6,1.3,1.4,'#5d9a4a',.5),0,-.5,3.7,h);at(cyl(8.4,8.8,.6,'#f0cf73',30),0,3.6,0,h);at(cyl(3.6,4.4,3.4,'#f0cf73',30),0,5.4,0,h);at(cyl(4.3,4.45,.9,'#d2483f',30),0,4.4,0,h);return g}
function hand(){const g=new T.Group(),s=M('#6fae5a');at(box(5,5,2.2,s,.9),0,0,0,g);g.fg=[-1.8,-.6,.6,1.8].map((x,i)=>{const p=grp(g,x,-2.2,0);at(box(1.1,3.2,1.4,s,.5),0,-1.4,0,p);return p});const t=g.th=grp(g,3,.4,.4);at(box(1.2,3,1.4,s,.5),0,-1.2,0,t);t.rotation.z=.5;at(box(4.4,14,2,s,.8),0,8.5,0,g);at(box(5.2,6,2.8,'#3d6fb8',.6),0,14,0,g);g.grab=q=>{g.fg.forEach(p=>p.rotation.x=-q*.9);t.rotation.x=q*.7};return g}
function can(){const g=new T.Group(),c='#5aa9e6';at(cyl(2,2.2,4,c,26),0,0,0,g);const n=at(cyl(.4,.6,4.6,c,14),-3.2,.6,0,g);n.rotation.z=.95;const r=at(cyl(1.1,.6,.8,c,18),-5.1,2.0,0,g);r.rotation.z=.95;const h=at(new T.Mesh(new T.TorusGeometry(1.7,.3,10,24),M(c)),2.0,.6,0,g);return g}
// ---------- runtime
const cam=new T.PerspectiveCamera(50,W/H,.1,600);
const view=(x,y,z,a,b,c,f=50)=>{cam.fov=f;cam.position.set(x,y,z);cam.up.set(0,1,0);cam.lookAt(a,b,c);cam.updateProjectionMatrix()};
const shake=(a,t)=>{cam.position.x+=sin(t*71)*a;cam.position.y+=sin(t*93+1)*a};
const add=(s,o,x,y,z,k=1,ry=0)=>{o.position.set(x,y,z);o.scale.setScalar(k);o.rotation.y=ry;s.add(o);return o};
function cloudSea(s,seed=0,a='#2f7fe8',b='#ffe6c4'){sky(s,a,b,[40,130]);lights(s,24,[0,0,0],[14,26,22],1.15).intensity=1.9;for(let i=0;i<70;i++){const x=(rnd(i+seed)-.5)*90,z=14-rnd(i*3+seed)*95;add(s,cloud(.7+rnd(i*7)*.4,i),x,(z>-7?-5.6:-3.6)+rnd(i*2)*.9,z<8?z:6)}at(box(300,1,300,'#bdd6ef',0,{emissive:'#8fb4da',emissiveIntensity:.25}),0,-4.4,0,s)}
const EP=new URLSearchParams(location.search).get('ep');const TM=await(await fetch(`ep/${EP}/timing.json`)).json();let G=0;const setG=t=>{G=t};
const ln=id=>{const l=TM.lines.find(l=>l.id==id);if(!l)throw Error('no line '+id);return l};
const A=(id,i=0,o=-.04)=>max(0,ln(id).words[i][1]+o),End=(id,o=0)=>ln(id).end+o;
const talk=id=>ln(id).words.some(w=>G>w[1]&&G<w[2]-.04)&&floor(G*9)%2==0;
const caps=[];for(const l of TM.lines){let k=0;const n=l.cap.reduce((a,b)=>a+b,0);if(n!=l.words.length)throw Error(`caption groups of "${l.id}" add to ${n}, line has ${l.words.length} words`);for(const q of l.cap){const c=l.words.slice(k,k+=q);caps.push({w:c.map(x=>x[0].replace(/[.,]$/,'')),s:c[0][1],e:c.at(-1)[2],c:l.color})}}
caps.forEach((c,i)=>{const n=caps[i+1];c.x=n?min(n.s,c.e+.3):c.e+.5});
const CC={pink:['#fff04a','#7dffd0','#8fe6ff'],day:['#3dff6e','#35d6ff','#ffe14a','#ff5fd0'],night:['#ff9a3d','#b9a2ff','#5fe0ff'],red:['#ff4a3d','#ffd23f'],sad:['#7fd0ff'],teal:['#5ffff0','#ffe14a','#ff8fd0'],dream:['#ffe88a','#ffa8e6','#9fe4ff'],gold:['#ff5a3d','#3d7bff','#19b35a'],rag:['#ffe14a','#7dffb0','#ff9ad5'],creep:['#ffd36b','#a8c4ff'],float:['#ffe14a','#7dffc8','#ff9ad5'],hush:['#ffd36b','#a8e0ff'],cellar:['#ffb84a','#ff8fb8','#b9ff7a'],shanty:['#ffe14a','#ff9ad5','#b6ff7a'],abyss:['#ffb84a','#7df0ff'],grand:['#ff7a5a','#ffe14a','#c79bff'],plaza:['#ffe14a','#7ff0c0','#ff9a8a'],still:['#8fe0ff','#ffd36b'],pan:['#ffe14a','#ff8fc0','#a8ff8a']};
function moodAt(t){let m='day';for(const q of TM.moods)if(t>=q.t)m=q.m;return m}
function caption(t){const i=caps.findIndex(c=>t>=c.s-.03&&t<c.x);if(i<0)return;const c=caps[i],a=c.w.slice(0,-1).join(' ').toLowerCase().replace(/\bi\b/g,'I').replace(/\bi'/g,"I'"),b=c.w.at(-1).toUpperCase(),k=lerp(.78,1,back((t-c.s+.03)/.12)),pal=CC[moodAt(c.s)];
 cx.save();cx.translate(W/2,1330);cx.scale(k,k);cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';cx.strokeStyle='#0d0a14';const put=(s,y,fs,col)=>{cx.font=fs+'px Cap';const w=cx.measureText(s).width;if(w>880){fs*=880/w;cx.font=fs+'px Cap'}cx.lineWidth=fs*.27;cx.strokeText(s,0,y+4);cx.fillStyle=col;cx.fillText(s,0,y)};
 if(a)put(a,-46,78,'#fff');put(b,a?44:0,96,c.c||pal[i%pal.length]);cx.restore()}
export{INK,INKF,ink,lay,noShadow,cat,dog,EP,TM,R,W,H,cx,out,moodAt,caption,setG,T,sin,cos,PI,min,max,abs,floor,cl,lerp,ss,eo,back,rnd,M,box,cyl,at,grp,ctex,sign,face,ch,P,sky,lights,house,tree,cloud,town,coinMesh,rain,D,bigCoin,truck,shoe,fountain,sock,mood,gardener,hand,can,cam,view,shake,add,cloudSea,A,End,ln,talk,stache};
