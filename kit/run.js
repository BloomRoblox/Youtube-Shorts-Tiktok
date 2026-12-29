import{EP,TM,R,W,H,cx,out,moodAt,caption,setG,T,PI,min,floor,eo,sin,cam}from './engine.js';
const S=(await import(`./ep/${EP}/shots.js`)).default.sort((a,b)=>a[0]-b[0]);
let cur=-1,up,last;const add0=T.Scene.prototype.add;T.Scene.prototype.add=function(...a){last=this;return add0.apply(this,a)};
window.frame=t=>{let i=S.length-1;while(S[i][0]>t+1e-6)i--;if(i!=cur){cur=i;up=S[i][1]()}setG(t);const l=t-S[i][0],o=S[i][2]||{};up(l);cam.fov*=1+.1*(1-eo(l/.2))*(i>0)-.018*min(l,2);cam.rotation.z+=.012*sin(t*2.3);cam.updateProjectionMatrix();R.render(last,cam);
 if(o.gray)cx.filter='grayscale(1) contrast(1.15)';cx.drawImage(R.domElement,0,0);cx.filter='none';if(o.gray){cx.fillStyle='rgba(255,255,255,.10)';for(let y=(t*300)%14;y<H;y+=14)cx.fillRect(0,y,W,2)}
 if(!['day','gold','dream','pink','rag','float','cellar','shanty','grand','plaza','pan'].includes(moodAt(t))||o.gray){const v=cx.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.68);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');cx.fillStyle=v;cx.fillRect(0,0,W,H)}
 if(o.black!=null&&l>o.black){cx.fillStyle='#000';cx.fillRect(0,0,W,H)}
 caption(t);return out.toDataURL('image/jpeg',.93)};
window.ready=(async()=>{const f=new FontFace('Cap','url(cap.ttf)');await f.load();document.fonts.add(f);window.SH=S.map(x=>x[0]);return TM.dur})();
