import {ILCE} from './ilce.js';
export {ILCE};
const R=Math.PI/180,{sin,cos,tan,atan2,asin,acos,sqrt,log10,pow,min,max,abs,PI}=Math;
const sd=x=>sin(x*R),cd=x=>cos(x*R),clip=x=>max(-1,min(1,x));
export const n360=x=>((x%360)+360)%360, n180=x=>{const r=n360(x);return r>180?r-360:r};
const jd=t=>t/864e5+2440587.5, T=t=>(jd(t)+70/86400-2451545)/36525;
const gmst=t=>{const j=jd(t)-2451545,c=j/36525;return n360(280.46061837+360.98564736629*j+.000387933*c*c)};
const EL={
'Merkür':[[0.38709927,0.20563593,7.00497902,252.25032350,77.45779628,48.33076593],[0.00000037,0.00001906,-0.00594749,149472.67411175,0.16047689,-0.12534081]],
'Venüs':[[0.72333566,0.00677672,3.39467605,181.97909950,131.60246718,76.67984255],[0.00000390,-0.00004107,-0.00078890,58517.81538729,0.00268329,-0.27769418]],
'Mars':[[1.52371034,0.09339410,1.84969142,-4.55343205,-23.94362959,49.55953891],[0.00001847,0.00007882,-0.00813131,19140.30268499,0.44441088,-0.29257343]],
'Jüpiter':[[5.20288700,0.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-0.00011607,-0.00013253,-0.00183714,3034.74612775,0.21252668,0.20469106]],
'Satürn':[[9.53667594,0.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-0.00125060,-0.00050991,0.00193609,1222.49362201,-0.41897216,-0.28867794]],
'Uranüs':[[19.18916464,0.04725744,0.77263783,313.23810451,170.95427630,74.01692503],[-0.00196176,-0.00004397,-0.00242939,428.48202785,0.40805281,0.04240589]],
'Neptün':[[30.06992276,0.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[0.00026291,0.00005105,0.00035372,218.45945325,-0.32241464,-0.00508664]]};
const EARTH=[[1.00000261,0.01671123,-0.00001531,100.46457166,102.93768193,0],[0.00000562,-0.00004392,-0.01294668,35999.37244981,0.32327364,0]];
export const PLANETS=Object.keys(EL);
function helio(e,t){const v=e[0].map((x,i)=>x+e[1][i]*t),ec=v[1],M=n180(v[3]-v[4])*R;let E=M+ec*sin(M);for(let i=0;i<8;i++)E-=(E-ec*sin(E)-M)/(1-ec*cos(E));
 const x=v[0]*(cos(E)-ec),y=v[0]*sqrt(1-ec*ec)*sin(E),w=(v[4]-v[5])*R,O=v[5]*R,i=v[2]*R,a=cos(w),b=sin(w),c=cos(O),s=sin(O),ci=cos(i),si=sin(i);
 return[(a*c-b*s*ci)*x+(-b*c-a*s*ci)*y,(a*s+b*c*ci)*x+(-b*s+a*c*ci)*y,b*si*x+a*si*y]}
const E0=23.43928;
function ecl(x,y,z,e=E0){const a=y*cd(e)-z*sd(e),b=y*sd(e)+z*cd(e);return{ra:n360(atan2(a,x)/R),dec:atan2(b,Math.hypot(x,a))/R}}
export function planet(n,t){const k=T(t),e=earthC(k);let h=helio(EL[n],k),g=h.map((v,i)=>v-e[i]),d=Math.hypot(...g);h=helio(EL[n],k-d*.0057755/36525);g=h.map((v,i)=>v-e[i]);d=Math.hypot(...g);
 const r=Math.hypot(...h),Q=Math.hypot(...e),f=acos(clip((r*r+d*d-Q*Q)/(2*r*d)))/R,b=5*log10(r*d);let m;
 if(n=='Merkür')m=-.36+b+.027*f+2.2e-13*pow(f,6);else if(n=='Venüs')m=-4.34+b+.013*f+4.2e-7*f**3;else if(n=='Mars')m=-1.51+b+.016*f;else if(n=='Jüpiter')m=-9.25+b+.014*f;
 else if(n=='Satürn'){const lo=atan2(g[1],g[0]),la=asin(g[2]/d),sB=sin(la)*cd(28.06)-cos(la)*sd(28.06)*sin(lo-169.51*R);m=-9+b+.044*f-2.6*abs(sB)+1.2*sB*sB}else m=(n=='Uranüs'?-7.15:-6.9)+b;
 return{eq:ecl(...g),mag:m}}
let ek,ev;function earthC(k){if(k!==ek){ek=k;ev=helio(EARTH,k)}return ev}
export const sun=t=>{const e=earthC(T(t));return ecl(-e[0],-e[1],-e[2])};
export function moonOfDate(t){const d=jd(t)+70/86400-2451543.5,N=125.1228-.0529538083*d,w=318.0634+.1643573223*d,M=n360(115.3654+13.0649929509*d),S=n360(356.047+.9856002585*d),ws=282.9404+4.70935e-5*d,e=.0549;
 let E=M*R;for(let i=0;i<8;i++)E-=(E-e*sin(E)-M*R)/(1-e*cos(E));const xv=60.2666*(cos(E)-e),yv=60.2666*sqrt(1-e*e)*sin(E),vw=atan2(yv,xv)+w*R;let r=Math.hypot(xv,yv);const ci=cd(5.1454),cv=cos(vw),sv=sin(vw),
 x=r*(cd(N)*cv-sd(N)*sv*ci),y=r*(sd(N)*cv+cd(N)*sv*ci),z=r*sv*sd(5.1454);let lo=atan2(y,x)/R,la=atan2(z,Math.hypot(x,y))/R;const D=N+w+M-S-ws,F=w+M;
 lo+=-1.274*sd(M-2*D)+.658*sd(2*D)-.186*sd(S)-.059*sd(2*M-2*D)-.057*sd(M-2*D+S)+.053*sd(M+2*D)+.046*sd(2*D-S)+.041*sd(M-S)-.035*sd(D)-.031*sd(M+S)-.015*sd(2*F-2*D)+.011*sd(M-4*D);
 la+=-.173*sd(F-2*D)-.055*sd(M-F-2*D)-.046*sd(M+F-2*D)+.033*sd(F+2*D)+.017*sd(2*M+F);r+=-.58*cd(M-2*D)-.46*cd(2*D);
 return{eq:ecl(cd(la)*cd(lo),cd(la)*sd(lo),sd(la),23.4393-3.563e-7*d),dist:r}}
let pk,pv;
function precess(e,t){const k=T(t);if(k!==pk){pk=k;const c=R/3600,q=k*k;pv=[(2306.2181*k+.30188*q)*c,(2306.2181*k+1.09468*q)*c,(2004.3109*k-.42665*q)*c]}
 const[a,z,h]=pv,A=e.ra*R+a,x=cd(e.dec)*sin(A),y=cos(h)*cd(e.dec)*cos(A)-sin(h)*sd(e.dec),c=sin(h)*cd(e.dec)*cos(A)+cos(h)*sd(e.dec);return{ra:n360((atan2(x,y)+z)/R),dec:atan2(c,Math.hypot(x,y))/R}}
function hor(e,t,p){const H=(gmst(t)+p.lon-e.ra)*R,a=cd(e.dec),b=sd(e.dec),x=b*cd(p.lat)-a*cos(H)*sd(p.lat),y=-a*sin(H),z=a*cos(H)*cd(p.lat)+b*sd(p.lat);return{az:n360(atan2(y,x)/R),alt:atan2(z,Math.hypot(x,y))/R}}
const refr=h=>h.alt>-1?{az:h.az,alt:h.alt+1.02/60/tan((h.alt+10.3/(h.alt+5.11))*R)}:h;
export const horizontal=(e,t,p)=>refr(hor(precess(e,t),t,p));
export const moon=(t,p)=>{const m=moonOfDate(t),h=hor(m.eq,t,p);h.alt-=asin(cd(h.alt)/m.dist)/R;return refr(h)};
export const sunAlt=(t,p)=>horizontal(sun(t),t,p);
export function phase(t){const m=moonOfDate(t).eq,s=precess(sun(t),t),L=e=>atan2(sd(e.ra)*cd(E0)+tan(e.dec*R)*sd(E0),cd(e.ra))/R,el=n360(L(m)-L(s));
 return{lit:(1-cd(el))/2,name:['Yeni Ay','Hilal (büyüyen)','İlk dördün','Şişkin Ay (büyüyen)','Dolunay','Şişkin Ay (küçülen)','Son dördün','Hilal (küçülen)'][Math.floor((el+22.5)/45)%8]}}
export function night(noon,p){let o={},pr=sunAlt(noon,p).alt;for(let i=1;i<=288;i++){const d=noon+i*3e5,a=sunAlt(d,p).alt,c=l=>d-3e5*(a-l)/(a-pr);if(pr>-.3&&a<=-.3&&!o.set)o.set=c(-.3);if(pr>-18&&a<=-18&&!o.ds)o.ds=c(-18);if(pr<-18&&a>=-18)o.de=c(-18);if(pr<-.3&&a>=-.3&&o.set&&!o.rise)o.rise=c(-.3);pr=a}return o}
export const sep=(a,b)=>acos(clip(sd(a.alt)*sd(b.alt)+cd(a.alt)*cd(b.alt)*cd(a.az-b.az)))/R;
// İstanbul
export const BOX={s:40.72,n:41.62,w:27.95,e:29.97};
export const inside=(a,o)=>a>=BOX.s&&a<=BOX.n&&o>=BOX.w&&o<=BOX.e;
const km=(a,b,c,d)=>Math.hypot((c-a)*111.2,(d-b)*111.2*cd((a+c)/2));
export const nearest=(a,o)=>ILCE.reduce((m,d)=>km(a,o,d[1],d[2])<km(a,o,m[1],m[2])?d:m)[0];
export const fold=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f\s]/g,'');
const YAKIN=[['Gebze',40.8,29.43,400],['Kocaeli',40.77,29.94,900],['Çorlu',41.16,27.8,300],['Yalova',40.65,29.27,200],['Bursa',40.19,29.06,2000]];
export const skyBase=(a,o)=>21.9-2.5*log10(1+[...ILCE,...YAKIN].reduce((g,c)=>g+4.5*c[3]*pow(km(a,o,c[1],c[2])+5,-2.5),0));
export const bortle=s=>s>21.75?1:s>21.6?2:s>21.3?3:s>20.3?4:s>19.25?5:s>18.5?6:s>18?7:s>17.5?8:9;
// görünürlük
export const V=['Görünmez','Çok soluk','Soluk','Net görünür'];
export function sky(b,malt,lit,salt){let g=pow(10,-.4*b);if(malt>0)g+=pow(10,-7.2)*lit*lit*sd(malt);if(salt>-18)g+=pow(10,-.4*(21.9-(salt+18)*1.1));return-2.5*log10(g)}
const limit=(ap,s)=>7.93-5*log10(pow(10,4.316-s/5)+1)+5*log10(ap/6)-.4, ext=a=>.25*(1/sd(max(a,4))-1);
const low=(v,a,r)=>a<15&&v>0?[max(1,v-1),`Ufka çok yakın (${Math.floor(a)}°)`]:[v,r];
export function vPoint(m,alt,ap,s){if(alt<=0)return[0,'Ufkun altında'];m+=ext(alt);const l=limit(ap,s),v=m<l-3.5?3:m<l-2?2:m<l-.7?1:0;return low(v,alt,v==0?'Bu gökyüzünde teleskobunun sınırından sönük':v==1?'Sınıra yakın, zor seçilir':'Yeterince parlak')}
// Katalogda bulutsuların çoğuna içindeki kümenin parlaklığı yazılı; gözle görülen bulutsu ışığı yalnız bunlarda biliniyor (parlak bölge, kadir/yay sn²)
const NEB={M42:17.3,M43:19,M8:19.6,M17:19,M16:21,M20:21,M78:20.5,M1:20.6};
export function vDeep(o,alt,ap,s){if(alt<=0)return[0,'Ufkun altında'];const l=limit(ap,s),e=ext(alt),city=s<18.6;
 if(o.tur=='açık küme'||o.tur=='çift yıldız'){const n=o.tur=='açık küme',v=o.kadir+e+(n?Math.min(3,1.5+Math.max(0,Math.log10(o.a/10))*1.2):0),k=l-v,r=k>4.2?3:k>2.4?2:k>.9?1:0;return low(r,alt,['Yıldızları bu gökyüzünde seçilmez','Sadece birkaç parlak yıldızı seçilir','Parlak yıldızları görünür, sönükleri kaybolur','Yıldızları tek tek görünür'][r])}
 const pn=o.tur=='gezegenimsi',c0=o.tur=='küresel küme'?.12:o.a*o.b>600?.05:.15;
 const sb=(o.tur=='bulutsu'||o.tur=='süpernova kalıntısı'?NEB[o.kod]??23:o.kadir+2.5*log10(max(.05,PI/4*o.a*o.b*(pn?1:c0))*3600))+e,c=pow(10,-.4*(sb-s)),k=l-o.kadir-e;
 let v=c>3?3:c>.55?2:c>.14?1:0;if(k<1)v=0;else if(k<2.8)v=min(v,1);else if(k<4.5)v=min(v,2);
 if(pn)v=min(v,2);
 return low(v,alt,pn?['Bu gökyüzünde seçemezsin','Minicik; bulanık bir yıldız sanırsın, yerini bilmeden bulamazsın','Küçük, soluk gri bir leke. Yüksek büyütme ister'][v]:[city?'Şehir ışığında kaybolur':'Işığı çok yayılmış, zeminden ayrılmaz','Zor seçilen bir leke; tam yerini bilmen gerekir','Gri, soluk bir leke. Fotoğraflardaki gibi renkli değil','Zeminden rahat ayrılır'][v])}
// cisimler
export function makeObjects(stars,dso){const o=[{id:'ay',ad:'Ay',alt:'Uydu',k:'moon'},...PLANETS.map(n=>({id:n,ad:n,alt:'Gezegen',k:'planet'}))];
 for(const q of dso)o.push({id:q.kod,ad:q.ad||q.kod,alt:q.ad?`${q.kod} · ${q.tur}`:q.tur,k:'deep',q,eq:{ra:q.ra,dec:q.dec}});for(const s of stars)if(s[4]&&s[2]<3.6)o.push({id:'s-'+s[4],ad:s[4],alt:'Yıldız',k:'star',m:s[2],eq:{ra:s[0],dec:s[1]}});return o}
export const pos=(o,t,p)=>o.k=='moon'?moon(t,p):horizontal(o.k=='planet'?planet(o.id,t).eq:o.eq,t,p);
export const mag=(o,t)=>o.k=='moon'?-12:o.k=='planet'?planet(o.id,t).mag:o.k=='deep'?o.q.kadir:o.m;
// Gezegen ve parlak yıldız alçaktayken solmaz, hava titreştiği için bulanıklaşır
export const lbl=(o,v)=>!v||o.k=='deep'?V[v]:o.id=='Uranüs'||o.id=='Neptün'?'Minik nokta':v>2?V[3]:o.k=='star'?'Titrek':'Bulanık';
export function verdict(o,alt,t,ap,s){if(o.k=='deep')return vDeep(o.q,alt,ap,s);if(alt<=0)return[0,'Ufkun altında'];const lw=`Parlak ama ufka çok yakın (${Math.floor(alt)}°). Hava titreştirir, ayrıntı seçilmez`;
 if(o.k=='moon')return alt<12?[2,lw]:[3,'Kraterler ve dağlar net seçilir'];if(o.k=='star')return alt<12?[2,lw]:vPoint(mag(o,t),alt,ap,s);const m=mag(o,t);
 if(o.id=='Uranüs'||o.id=='Neptün'){const v=vPoint(m,alt,ap,s);return v[0]?[min(v[0],o.id=='Uranüs'?2:1),'Yıldız gibi, minik mavimsi bir nokta. Halka ya da şekil görünmez']:v}
 if(alt<12)return[alt<5?1:2,lw];const x={'Jüpiter':'Bulut kuşakları ve dört büyük uydusu görünür','Satürn':'Halkaları görünür','Venüs':'Ay gibi evreleri görünür','Mars':'Küçük turuncu bir disk','Merkür':'Çok küçük, evresi zor seçilir'}[o.id];return alt<25?[2,x+'. Alçakta olduğu için biraz titrer']:[3,x]}
// bulut
export const NX=13,NY=8;const gla=j=>BOX.s+(BOX.n-BOX.s)*j/(NY-1),glo=i=>BOX.w+(BOX.e-BOX.w)*i/(NX-1);
export function gridURL(k){const a=[],o=[];for(let j=k*2;j<k*2+2;j++)for(let i=0;i<NX;i++){a.push(gla(j).toFixed(3));o.push(glo(i).toFixed(3))}return`https://api.open-meteo.com/v1/forecast?latitude=${a}&longitude=${o}&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high&timeformat=unixtime&timezone=GMT&forecast_days=8`}
export function parseGrid(a){if(!Array.isArray(a)||a.length!=NX*NY)throw Error('bulut');const t=a[0].hourly.time;let n=t.findIndex((_,i)=>a.some(l=>l.hourly.cloud_cover[i]==null));if(n<0)n=t.length;if(!n)throw Error('bulut');
 const g=k=>t.slice(0,n).map((_,i)=>a.map(l=>Math.round(l.hourly[k][i]??0)));return{t:t.slice(0,n).map(x=>x*1000),c:g('cloud_cover'),l:g('cloud_cover_low'),m:g('cloud_cover_mid'),h:g('cloud_cover_high')}}
export const gIndex=(g,t)=>max(0,min(g.t.length-1,Math.round((t-g.t[0])/36e5)));
export function samp(g,la,lo){const y=min(NY-1,max(0,(la-BOX.s)/(BOX.n-BOX.s)*(NY-1))),x=min(NX-1,max(0,(lo-BOX.w)/(BOX.e-BOX.w)*(NX-1))),i=min(NX-2,x|0),j=min(NY-2,y|0),f=x-i,q=y-j,k=j*NX+i;return((g[k]*(1-f)+g[k+1]*f)*(1-q)+(g[k+NX]*(1-f)+g[k+NX+1]*f)*q)/100}
export function toward(g,i,az,alt,p){if(alt<=3)return null;let c=1;for(const[a,h,k]of[[g.l[i],1.5,1],[g.m[i],4.5,.95],[g.h[i],9,.6]]){const s=h/tan(alt*R),la=p.lat+s*cd(az)/111.2,lo=p.lon+s*sd(az)/(111.2*cd(p.lat));if(!inside(la,lo)&&s>30)return null;c*=1-k*samp(a,la,lo)}return 1-c}
export function cloudImage(g,i,d,w,h){const M=l=>Math.log(tan((45+l/2)*R)),a=M(BOX.n),b=M(BOX.s);for(let y=0;y<h;y++){const la=(2*Math.atan(Math.exp(a+(b-a)*(y+.5)/h))-PI/2)/R;for(let x=0;x<w;x++){const lo=BOX.w+(BOX.e-BOX.w)*(x+.5)/w,c=samp(g.c[i],la,lo),q=samp(g.l[i],la,lo),k=(y*w+x)*4,s=247-56*q;d[k]=d[k+1]=s;d[k+2]=min(255,s+8);d[k+3]=224*c}}}
export const fcURL=p=>`https://api.open-meteo.com/v1/forecast?latitude=${p.lat.toFixed(4)}&longitude=${p.lon.toFixed(4)}&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,relative_humidity_2m,wind_speed_10m,wind_speed_850hPa,wind_speed_500hPa,wind_speed_200hPa&wind_speed_unit=ms&timeformat=unixtime&timezone=GMT&forecast_days=9`;
export function parseFc(j){const h=j.hourly;return h.time.map((t,i)=>{const c=h.cloud_cover[i];if(c==null)return null;const w=h.wind_speed_10m[i]??0,a=h.wind_speed_850hPa?.[i],b=h.wind_speed_500hPa?.[i],k=h.wind_speed_200hPa?.[i];let s=null;if(a!=null&&b!=null&&k!=null){const x=.7+.07*max(0,w-2),y=.03*abs(b-a),z=.035*max(0,k-15);s=min(6,max(.8,1.5*Math.hypot(x,y,z)))}
 const o={t:t*1000,c:c/100,l:(h.cloud_cover_low[i]??c)/100,m:(h.cloud_cover_mid[i]??0)/100,h:(h.cloud_cover_high[i]??0)/100,hum:h.relative_humidity_2m[i]??0,w,see:s};o.score=hourScore(o);return o}).filter(Boolean)}
export function hourScore(o){let s=100*(1-o.l)*(1-.95*o.m)*(1-.6*o.h)*(1-.3*o.c);if(o.see!=null)s*=1-.3*min(1,max(0,(o.see-1.5)/3));if(o.hum>90)s*=.92;if(o.w>8)s*=max(.5,1-(o.w-8)*.05);return max(0,min(100,s))}
export const seeName=s=>s<1.5?'Çok iyi':s<2.2?'İyi':s<3?'Orta':s<4?'Kötü':'Çok kötü';
export function scoreNight(all,noon,p){const n=night(noon,p);if(!n.set||!n.rise)return null;const h=all.filter(x=>x.t>=n.set+27e5&&x.t<=n.rise-27e5);if(h.length<4)return null;let top=0;for(let i=1;i<h.length;i++)top=max(top,(h[i].score+h[i-1].score)/2);let best=null,st=null;
 if(top>=25){const L=max(25,top*.75);for(let i=0;i<=h.length;i++){if(i<h.length&&h[i].score>=L)st??=i;else if(st!=null){if(!best||i-1-st>best[1]-best[0])best=[st,i-1];st=null}}}return{noon,score:Math.round(top),best:best&&[h[best[0]].t,h[best[1]].t+36e5],hours:h,n}}
