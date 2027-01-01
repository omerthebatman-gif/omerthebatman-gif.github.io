// Kare birleştirme (işçi iş parçacığı). Mantık iPhone uygulamasındakiyle aynı.
export function luma(d,w,h,f){const W=w/f|0,H=h/f|0,o=new Float32Array(W*H),k=1/(4*f*f);for(let y=0;y<H*f;y++){const r=(y/f|0)*W;let i=y*w*4;for(let x=0;x<W;x++){let a=0;for(let q=0;q<f;q++){a+=d[i]+2*d[i+1]+d[i+2];i+=4}o[r+x]+=a*k}}return{w:W,h:H,v:o}}
export function sharp(g){const{w,h,v}=g;let s=0,m=0;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,l=4*v[i]-v[i-1]-v[i+1]-v[i-w]-v[i+w];s+=l*l;m+=v[i]}const n=w*h;m/=n;return m<.3?0:s/n/(m*m)}
const half=g=>{const w=g.w>>1,h=g.h>>1,o=new Float32Array(w*h),v=g.v;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*2*g.w+x*2;o[y*w+x]=(v[i]+v[i+1]+v[i+g.w]+v[i+g.w+1])/4}return{w,h,v:o}};
export const pyr=g=>{const o=[g];while(o.at(-1).w>90&&o.at(-1).h>60)o.push(half(o.at(-1)));return o};
export function findStars(g,mx=40){const{w,h,v}=g,s=[];for(let i=0;i<v.length;i+=Math.max(1,v.length/4000|0))s.push(v[i]);s.sort((a,b)=>a-b);const med=s[s.length>>1],dev=s.map(x=>Math.abs(x-med)).sort((a,b)=>a-b)[s.length>>1],th=med+Math.max(6,10.4*dev),o=[];
 for(let y=4;y<h-4;y++)for(let x=4;x<w-4;x++){const c=v[y*w+x];if(c<th)continue;let pk=true,nr=0;for(let b=-2;b<=2&&pk;b++)for(let a=-2;a<=2;a++){const q=v[(y+b)*w+x+a];if(q>c||(q==c&&(b<0||(b==0&&a<0)))){pk=false;break}if(q>med+(c-med)*.4)nr++}if(!pk||nr<2||nr>22)continue;let f=0,sx=0,sy=0;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){const q=Math.max(0,v[(y+b)*w+x+a]-med);f+=q;sx+=q*a;sy+=q*b}o.push({x:x+sx/f,y:y+sy/f,f});if(o.length>3000)return o.sort((a,b)=>b.f-a.f).slice(0,mx)}
 return o.sort((a,b)=>b.f-a.f).slice(0,mx)}
// Kare kalitesi: yıldız boyu, uzaması, ışığı ve zemin
const mdn=a=>a.length?[...a].sort((x,y)=>x-y)[a.length>>1]:0;
export function quality(g,st){const{w,h,v}=g,S=[],E=[],F=[];for(const z of st.slice(0,18)){const X=Math.round(z.x),Y=Math.round(z.y);if(X<8||Y<8||X>w-9||Y>h-9)continue;let b=0,n=0,f=0,mx=0,my=0;for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++)if(Math.max(Math.abs(x),Math.abs(y))==7){b+=v[(Y+y)*w+X+x];n++}b/=n;const P=[];let pk=0;for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const q=v[(Y+y)*w+X+x]-b;P.push([x,y,q]);if(q>pk)pk=q}for(const p of P){p[2]=Math.max(0,p[2]-pk*.12);f+=p[2];mx+=p[0]*p[2];my+=p[1]*p[2]}if(!f)continue;mx/=f;my/=f;let a=0,c=0,d=0;for(const[x,y,q]of P){a+=q*(x-mx)**2;c+=q*(y-my)**2;d+=q*(x-mx)*(y-my)}a/=f;c/=f;d/=f;const t=(a+c)/2,r=Math.sqrt(((a-c)/2)**2+d*d);S.push(Math.sqrt(Math.max(.01,t)));E.push(Math.sqrt((t+r)/Math.max(.05,t-r)));F.push(z.f)}
 const bg=[];for(let i=0;i<v.length;i+=Math.max(1,v.length/2000|0))bg.push(v[i]);return{n:st.length,s:mdn(S),e:mdn(E),f:mdn(F),b:mdn(bg)}}
export const rate=q=>q.n<3?0:Math.min(40,q.n)*Math.sqrt(Math.max(1,q.f))/(q.s**2*q.e**2);
export function alignStars(r,s,w,h,f,pr){if(r.length<3||s.length<3)return null;const cx=w/2,cy=h/2;
 const fit=(dx,dy,an,tol)=>{const a0=an;let N=0;for(let it=0;it<6;it++){const P=[],c=Math.cos(an),S=Math.sin(an);for(const a of r){const X=a.x-cx,Y=a.y-cy,px=X*c-Y*S+cx+dx,py=X*S+Y*c+cy+dy;let b=null,bd=tol;for(const z of s){const d=Math.hypot(z.x-px,z.y-py);if(d<bd){bd=d;b=z}}if(b)P.push([X,Y,b.x-cx,b.y-cy])}
  N=P.length;if(N<3)return null;const m=[0,0,0,0];for(const p of P)for(let k=0;k<4;k++)m[k]+=p[k]/N;let A=0,B=0;for(const p of P){const a=p[0]-m[0],b=p[1]-m[1],e=p[2]-m[2],g=p[3]-m[3];A+=a*e+b*g;B+=a*g-b*e}an=Math.atan2(B,A);if(Math.abs(Math.atan2(Math.sin(an-a0),Math.cos(an-a0)))>.2)return null;dx=m[2]-(m[0]*Math.cos(an)-m[1]*Math.sin(an));dy=m[3]-(m[0]*Math.sin(an)+m[1]*Math.cos(an));tol=Math.max(2,tol*.6)}return{dx:dx*f,dy:dy*f,a:an,m:N}};
 const need=Math.min(5,Math.ceil(Math.min(r.length,s.length)*.4));
 if(pr){const t=fit(pr.dx/f,pr.dy/f,pr.a,10);if(t&&t.m>=Math.max(3,need))return t}
 const a0=pr?pr.a:0,c=Math.cos(a0),S=Math.sin(a0),vt=new Map(),q=6;for(const a of r.slice(0,30)){const X=a.x-cx,Y=a.y-cy,x=X*c-Y*S+cx,y=X*S+Y*c+cy;for(const b of s.slice(0,30)){const i=Math.round((b.x-x)/q),j=Math.round((b.y-y)/q);for(let u=-1;u<2;u++)for(let t=-1;t<2;t++){const k=(i+u)*10000+j+t;vt.set(k,(vt.get(k)||0)+1)}}}
 let bk=0,bv=0;for(const[k,v]of vt)if(v>bv||(v==bv&&Math.abs(k)<Math.abs(bk))){bk=k;bv=v}if(bv<3)return null;const i0=Math.round(bk/10000);return fit(i0*q,(bk-i0*10000)*q,a0,10)}
export function alignSurface(R,S,f,near){let bx=0,by=0,sub=[0,0];for(let l=R.length-1;l>=0;l--){const r=R[l],s=S[l],top=l==R.length-1;if(!top){bx*=2;by*=2}else if(near){const k=f*2**l;bx=Math.round(near.dx/k);by=Math.round(near.dy/k)}const R0=top?(near?6:Math.min(r.w,r.h)/3|0):2,c0=bx,c1=by,st=r.w*r.h>80000?2:1;let best=1/0;
  const cost=(dx,dy)=>{const x0=Math.max(0,-dx),x1=Math.min(r.w,r.w-dx),y0=Math.max(0,-dy),y1=Math.min(r.h,r.h-dy);if(x1-x0<=r.w/3||y1-y0<=r.h/3)return 1/0;let e=0,n=0;for(let y=y0;y<y1;y+=st){const i=y*r.w,j=(y+dy)*r.w+dx;for(let x=x0;x<x1;x+=st){const d=r.v[i+x]-s.v[j+x];e+=d*d;n++}}return e/n};
  for(let dy=-R0;dy<=R0;dy++)for(let dx=-R0;dx<=R0;dx++){const e=cost(c0+dx,c1+dy);if(e<best){best=e;bx=c0+dx;by=c1+dy}}
  if(l==0){const p=(a,b,c)=>{const d=a-2*b+c;return d>0&&isFinite(d)?Math.max(-.5,Math.min(.5,.5*(a-c)/d)):0};sub=[p(cost(bx-1,by),best,cost(bx+1,by)),p(cost(bx,by-1),best,cost(bx,by+1))]}}return{dx:(bx+sub[0])*f,dy:(by+sub[1])*f,a:0}}
export class Stacker{constructor(m){this.m=m;this.n=0;this.rej=0}
 add(d,w,h,gate){const g=luma(d,w,h,2);if(gate){const q=sharp(g),H=this.hist??=[];H.push(q);if(H.length>90)H.shift();if(H.length<12||!q)return false;const z=[...H].sort((a,b)=>b-a)[Math.min(H.length-1,Math.floor(H.length*gate))];if(q<z){this.soft=(this.soft||0)+1;return false}this.q=(this.q||0)+q}
  if(!this.n){this.w=w;this.h=h;if(this.m=='deep'){this.rs=findStars(g);if(this.rs.length<3){this.rej++;return false}this.qs=[quality(g,this.rs)];this.mu=new Float32Array(w*h);this.va=new Float32Array(w*h)}this.rp=pyr(g);this.s=new Float64Array(w*h*3);this.k=new Uint32Array(w*h);this.acc(d,{dx:0,dy:0,a:0});this.n=1;return true}
  if(w!=this.w||h!=this.h)return false;let fs,qq;if(this.m=='deep'){fs=findStars(g);qq=quality(g,fs);const Q=this.qs,M=k=>mdn(Q.map(x=>x[k])),bad=fs.length<3||qq.s>M('s')*1.35||qq.e>Math.max(1.45,M('e')*1.35)||qq.f<M('f')*.62||qq.b>M('b')*1.5+4;Q.push(qq);if(Q.length>61)Q.splice(0,1);if(bad&&Q.length>5){this.rej++;return false}}const t=this.m=='deep'?alignStars(this.rs,fs,g.w,g.h,2,this.last):alignSurface(this.rp,pyr(g),2,this.last);if(!t||(this.m=='deep'&&t.m<Math.min(this.rs.length,fs.length)*.4)||Math.abs(t.dx)>w*.4||Math.abs(t.dy)>h*.4){this.rej++;return false}this.last=t;this.acc(d,t);this.n++;return true}
 acc(p,t){const{w,h,s:o,k:n,mu,va}=this,cl=!!mu,c=Math.cos(t.a),q=Math.sin(t.a),cx=w/2,cy=h/2,ox=cx+t.dx,oy=cy+t.dy,W=w*4;for(let y=0;y<h;y++){const Y=y-cy;let X=-cx,k=y*w;for(let x=0;x<w;x++,X++,k++){const sx=X*c-Y*q+ox,sy=X*q+Y*c+oy;if(sx>=0&&sy>=0&&sx<w-1&&sy<h-1){const i=sx|0,j=sy|0,f=sx-i,g=sy-j,a=j*W+i*4,b=a+W,w0=(1-f)*(1-g),w1=f*(1-g),w2=(1-f)*g,w3=f*g,z=k*3,r=p[a]*w0+p[a+4]*w1+p[b]*w2+p[b+4]*w3,G=p[a+1]*w0+p[a+5]*w1+p[b+1]*w2+p[b+5]*w3,B=p[a+2]*w0+p[a+6]*w1+p[b+2]*w2+p[b+6]*w3;if(cl){const L=(r+G+G+B)/4,c=n[k],e=L-mu[k];if(c>=12&&e*e>20*(va[k]/Math.min(c,400)+3))continue;const m=Math.min(c+1,400);mu[k]+=e/m;va[k]=c<400?va[k]+e*(L-mu[k]):va[k]*.9975+e*(L-mu[k])}o[z]+=r;o[z+1]+=G;o[z+2]+=B;n[k]++}}}}
 avg(){const o=new Float32Array(this.s.length);for(let i=0;i<this.k.length;i++){const k=this.k[i]?1/this.k[i]:0;o[i*3]=this.s[i*3]*k;o[i*3+1]=this.s[i*3+1]*k;o[i*3+2]=this.s[i*3+2]*k}return o}}
export function blur(v,w,h,r){let a=v.slice(),b=new Float32Array(v.length);const k=1/(2*r+1),W=w*3;for(let z=0;z<2;z++){for(let y=0;y<h;y++)for(let c=0;c<3;c++){const o=y*W+c;let t=0;for(let x=-r;x<=r;x++)t+=a[o+3*Math.min(w-1,Math.max(0,x))];for(let x=0;x<w;x++){b[o+3*x]=t*k;t+=a[o+3*Math.min(w-1,x+r+1)]-a[o+3*Math.max(0,x-r)]}}
 const t=new Float32Array(W);for(let y=-r;y<=r;y++){const o=Math.min(h-1,Math.max(0,y))*W;for(let x=0;x<W;x++)t[x]+=b[o+x]}for(let y=0;y<h;y++){const p=Math.min(h-1,y+r+1)*W,q=Math.max(0,y-r)*W,o=y*W;for(let x=0;x<W;x++){a[o+x]=t[x]*k;t[x]+=b[p+x]-b[q+x]}}}return a}
// Zemin: ışık kirliliğinin tonu ve eğimi, kanal kanal düzlem olarak
function plane(v,w,h,c){const P=[],G=12;for(let j=0;j<G;j++)for(let i=0;i<G;i++){const t=[],x0=i*w/G|0,x1=(i+1)*w/G|0,y0=j*h/G|0,y1=(j+1)*h/G|0,st=Math.max(1,Math.sqrt((x1-x0)*(y1-y0)/250)|0);for(let y=y0;y<y1;y+=st)for(let x=x0;x<x1;x+=st)t.push(v[(y*w+x)*3+c]);t.sort((a,b)=>a-b);P.push([(x0+x1)/2/w-.5,(y0+y1)/2/h-.5,t[t.length*.4|0]])}
 let k=P,o=[0,0,0];for(let it=0;it<4;it++){let n=k.length,sx=0,sy=0,sz=0,xx=0,yy=0,xy=0,xz=0,yz=0;for(const[x,y,z]of k){sx+=x;sy+=y;sz+=z;xx+=x*x;yy+=y*y;xy+=x*y;xz+=x*z;yz+=y*z}const X=xx-sx*sx/n,Y=yy-sy*sy/n,Q=xy-sx*sy/n,A=xz-sx*sz/n,B=yz-sy*sz/n,D=X*Y-Q*Q;if(!(D>1e-9))break;const p=(A*Y-B*Q)/D,q=(B*X-A*Q)/D;o=[p,q,(sz-p*sx-q*sy)/n];const e=P.map(r=>[r[2]-o[0]*r[0]-o[1]*r[1]-o[2],r]).sort((a,b)=>a[0]-b[0]);k=e.slice(0,G*G*.65|0).map(r=>r[1])}return o}
export function finish(src,w,h,m,k,renk=.5){const v=src.slice(),n=w*h,o=new Uint8ClampedArray(n*4);
 if(m=='deep'){const B=[0,1,2].map(c=>plane(v,w,h,c));for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=3)for(let c=0;c<3;c++)v[i+c]-=B[c][0]*((x+.5)/w-.5)+B[c][1]*((y+.5)/h-.5)+B[c][2];
  const L=[];for(let i=0;i<n;i+=Math.max(1,n/30000|0))L.push((v[i*3]+2*v[i*3+1]+v[i*3+2])/4);const S=L.sort((a,b)=>a-b),med=S[S.length>>1],sg=Math.max(.06,(med-S[S.length*.16|0]));
  // Beyaz dengesi yalnızca noktasal yıldızlardan (ortanca); bulutsu renkleri hesaba girmez
  const g={w:w>>1,h:h>>1,v:new Float32Array((w>>1)*(h>>1))};for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++){const i=(y*2*w+x*2)*3;let a=0;for(const z of[i,i+3,i+w*3,i+w*3+3])a+=v[z]+2*v[z+1]+v[z+2];g.v[y*g.w+x]=a/16}
  const U=[[],[]];for(const z of findStars(g,60)){const X=Math.round(z.x*2),Y=Math.round(z.y*2);if(X<9||Y<9||X>w-10||Y>h-10)continue;const t=[0,0,0],e=[0,0,0];let ne=0,nt=0,sat=false;for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){const r=Math.hypot(x,y),i=((Y+y)*w+X+x)*3;if(r<=3){nt++;for(let c=0;c<3;c++){t[c]+=v[i+c];if(src[i+c]>248)sat=true}}else if(r>6&&r<=8){ne++;for(let c=0;c<3;c++)e[c]+=v[i+c]}}if(sat)continue;const p=t.map((x,c)=>x-e[c]*nt/ne);if(Math.min(...p)>0){U[0].push(p[1]/p[0]);U[1].push(p[1]/p[2])}}
  const mid=a=>a.length<5?1:Math.max(.6,Math.min(1.7,a.sort((x,y)=>x-y)[a.length>>1])),W=[mid(U[0]),1,mid(U[1])];
  // Kare sayısı arttıkça gürültü azalır, o kadar çok parlatılabilir
  const q=1+Math.min(900*k*k,130*k/sg),d=Math.asinh(q),bl=med+sg*.4;
  for(let i=0,j=0;i<n*3;i+=3,j+=4){let r=v[i]*W[0],g=v[i+1]*W[1],b=v[i+2]*W[2];const a=(r+2*g+b)/4,l=a-bl;if(l<=0){o[j]=o[j+1]=o[j+2]=7;o[j+3]=255;continue}
   const y=255*Math.asinh(q*l/255)/d,z=Math.min(1,Math.max(0,(a-med)/sg-2)/8)*renk*2,f=y/Math.max(a,1e-3);r=y+(r-a)*f*z;g=y+(g-a)*f*z;b=y+(b-a)*f*z;
   // Taşan rengi kırpmak yerine beyaza yaklaştır: ton kaymaz
   const M=Math.max(r,g,b);if(M>248){const u=(248-y)/(M-y);if(u<1&&M>y){const e=Math.max(0,u);r=y+(r-y)*e;g=y+(g-y)*e;b=y+(b-y)*e}}o[j]=r+7;o[j+1]=g+7;o[j+2]=b+7;o[j+3]=255}return o}
 for(const[r,g]of[[1,1.6*k],[3,1.2*k]]){const L=new Float32Array(n*3);for(let i=0;i<n;i++){const a=(v[i*3]+2*v[i*3+1]+v[i*3+2])/4;L[i*3]=L[i*3+1]=L[i*3+2]=a}const b=blur(L,w,h,r);for(let i=0;i<n;i++){const e=g*(L[i*3]-b[i*3]);v[i*3]+=e;v[i*3+1]+=e;v[i*3+2]+=e}}
 for(let i=0;i<n;i++){const a=(v[i*3]+2*v[i*3+1]+v[i*3+2])/4;for(let c=0;c<3;c++)o[i*4+c]=a+(v[i*3+c]-a)*renk*2;o[i*4+3]=255}return o}
// yarı boy ortalama: canlı önizleme telefonu yormasın
function small(S){const w=S.w>>1,h=S.h>>1,o=new Float32Array(w*h*3);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=y*2*S.w+x*2,z=(y*w+x)*3;for(const i of[a,a+1,a+S.w,a+S.w+1]){const k=S.k[i];if(k)for(let c=0;c<3;c++)o[z+c]+=S.s[i*3+c]/k/4}}return{o,w,h}}
const DB=()=>new Promise((a,b)=>{const r=indexedDB.open('gokgozu',1);r.onupgradeneeded=()=>r.result.createObjectStore('y');r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)});
async function box(op,v){const d=await DB();try{return await new Promise((a,b)=>{const t=d.transaction('y',op=='get'?'readonly':'readwrite').objectStore('y'),r=op=='get'?t.get('c'):op=='put'?t.put(v,'c'):t.delete('c');r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)})}finally{d.close()}}
if(typeof WorkerGlobalScope!='undefined'&&self instanceof WorkerGlobalScope){let S,A,best,chain=Promise.resolve();
 // Uzun gezegen çekiminde her dilim ayrı birleşir, en neti kalır (gezegen kendi etrafında döndüğü için)
 const cut=()=>{if(S.n>=3||(!best&&S.n)){const q=S.q/S.n;if(!best||q>best.q)best={q,n:S.n,w:S.w,h:S.h,a:S.avg()}}const m=S.m,h=S.hist;S=new Stacker(m);S.hist=h};
 async function run(q){const r={id:q.id};
  if(q.op=='new'){S=new Stacker(q.mode);A=best=null}
  else if(q.op=='score')r.v=sharp(luma(new Uint8ClampedArray(q.buf),q.w,q.h,2));
  else if(q.op=='qual'){const g=luma(new Uint8ClampedArray(q.buf),q.w,q.h,2);r.q=quality(g,findStars(g))}
  else if(q.op=='rate'){const g=luma(new Uint8ClampedArray(q.buf),q.w,q.h,2);r.v=rate(quality(g,findStars(g)))}
  else if(q.op=='add'){r.ok=S.add(new Uint8ClampedArray(q.buf),q.w,q.h,q.gate);r.n=S.n;r.rej=S.rej;if(q.show&&S.n){const p=small(S);r.w=p.w;r.h=p.h;r.img=finish(p.o,p.w,p.h,S.m,.5).buffer}}
  else if(q.op=='cut'){cut();r.n=best?.n||0}
  else if(q.op=='save'){const b=best||(S.n?{n:S.n,w:S.w,h:S.h,a:S.avg()}:null);if(b)await box('put',{...b,q:0,m:S.m,t:q.t})}
  else if(q.op=='end'){if(best&&S.n)cut();A=best?{...best,m:S.m}:S.n?{a:S.avg(),n:S.n,w:S.w,h:S.h,m:S.m}:null;S=new Stacker(S.m);best=null;r.n=A?.n||0}
  else if(q.op=='peek'){const b=await box('get').catch(()=>null);if(b){r.n=b.n;r.t=b.t;r.m=b.m}}
  else if(q.op=='restore'){A=await box('get');r.n=A?.n||0;r.m=A?.m}
  else if(q.op=='drop')await box('del');
  else if(q.op=='render'){r.w=A.w;r.h=A.h;r.img=finish(A.a,A.w,A.h,A.m,q.k,q.renk).buffer}
  return r}
 onmessage=({data:q})=>{chain=chain.then(()=>run(q)).catch(e=>({id:q.id,err:String(e)})).then(r=>postMessage(r,r.img?[r.img]:[]))}}
