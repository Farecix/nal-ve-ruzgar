// Kurgu dünyanın biçimi. Kıyılar, dağlar ve nehirler bu fonksiyonlardan doğar.
// Hem harita üretici (npm run harita) hem de 3D sahne aynı biçimi kullanır.
export const COLS=53,ROWS=35,YK=Math.sqrt(3)/2;
/** Aşağıdaki biçim sayıları 46 kare genişliğe göre yazıldı, dünya bu oranla büyütülür */
const B=1.15;
type N=[number,number];
const h2=(x:number,y:number)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^0x5bd1e995;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const gur=(x:number,y:number)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,s=u*u*(3-2*u),t=v*v*(3-2*v);return(h2(a,b)*(1-s)+h2(a+1,b)*s)*(1-t)+(h2(a,b+1)*(1-s)+h2(a+1,b+1)*s)*t};
export const fbm=(x:number,y:number,n=4)=>{let t=0,g=.5,m=0;for(let i=0;i<n;i++){t+=gur(x,y)*g;m+=g;g*=.5;x=x*2.03+17.1;y=y*2.03+9.7}return t/m};
export const yum=(a:number,b:number,x:number)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const KARA:[number,number,number,number][]=[[9,7.2,7.2,5],[18,7,7,5.4],[27,7,7.4,5.6],[36.5,7,7,5.2],[6.2,13.6,2.3,4],[9,19.6,6.4,4.7],[16.5,20.4,5.6,3.7],[27,17.4,3.1,2.3],[34.2,16.6,2.7,2.1],[40.3,19,3.3,2.7],[31,23,3.4,2],[22.6,15,1,.75],[37.2,23.6,1.5,1],[43.6,13.8,1.3,1.1],[24.2,21.2,1.1,.8]];
/** 0'dan büyükse kara */
export function alan(x:number,z:number){x/=B;z/=B;const wx=x+(fbm(x*.33+3,z*.33)-.5)*3,wz=z+(fbm(x*.33+40,z*.33+8)-.5)*3;let s=0;for(const[a,b,c,d]of KARA){const e=1-((wx-a)/c)**2-((wz-b)/d)**2;if(e>-3)s+=Math.exp(e*5)}return Math.log(s+1e-9)/5+(fbm(x*.9,z*.9+20)-.5)*.55}
export const DAGLAR:N[][]=[[[16.8,1.5],[19.6,5],[22,8.4],[23.4,12.4]],[[32.4,2.4],[35,5.4],[37.4,8.2]],[[10.6,18.6],[14,20.3],[18.6,19.6]]];
export const NEHIRLER:N[][]=[[[18.6,6.2],[15.4,7.9],[12,7.6],[9.6,9.4],[10.4,13.6]],[[24,8.6],[27,9.2],[28.6,11],[29.4,14.4]],[[13.6,21],[12.6,22.6],[11.8,25.6]]];
const parca=(x:number,z:number,l:N[])=>{let m=1e9;for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[c,d]=l[i],t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/((c-a)**2+(d-b)**2)));m=Math.min(m,Math.hypot(x-a-t*(c-a),z-b-t*(d-b)))}return m};
const kiv=(x:number,z:number,k:number):N=>[x+(fbm(x*.55+70,z*.55,3)-.5)*k,z+(fbm(x*.55,z*.55+90,3)-.5)*k];
export const nehirUz=(x:number,z:number)=>{const[a,b]=kiv(x/B,z/B,1.9);let m=9;for(const n of NEHIRLER)m=Math.min(m,parca(a,b,n));return m*B};
export const dag=(x:number,z:number)=>{const[a,b]=kiv(x/B,z/B,1.6);let m=9;for(const n of DAGLAR)m=Math.min(m,parca(a,b,n));return Math.exp(-((m/.95)**2))};
const elips=(x:number,z:number,l:[number,number,number,number][])=>{let m=0;for(const[a,b,c,d]of l)m=Math.max(m,1-((x-a)/c)**2-((z-b)/d)**2);return m};
/** İklim soldan sağa değişir: 0 kavurucu çöl, ortada yağmur ormanı, 1 bitmeyen kış */
export const iklim=(x:number,z:number)=>x/COLS+(fbm(x/B*.2+31,z/B*.2+7,3)-.5)*.2;
export const col=(x:number,z:number)=>yum(.365,.27,iklim(x,z))*(.25+.75*yum(.25,1.5,nehirUz(x,z)));
export const orman=(x:number,z:number)=>{const i=iklim(x,z);return yum(.4,.475,i)*yum(.7,.63,i)};
export const kar=(x:number,z:number)=>yum(.7,.79,iklim(x,z));
/** Yükseklik. yolUz: en yakın yola uzaklık, sehirUz: en yakın şehre uzaklık (geçitler ve şehir düzlükleri için) */
export function yukseklik(x:number,z:number,yolUz=9,sehirUz=9){const f=alan(x,z);if(f<=0)return-.42*yum(0,-.7,f)-.03*yum(0,-.05,f);let h=.03+.13*yum(0,.3,f)+(fbm(x*1.1,z*1.1)-.5)*.09*yum(.1,.5,f);
  const d=dag(x,z)*yum(.05,.4,f)*(1-.93*Math.exp(-((yolUz/.62)**2)))*(1-Math.exp(-((sehirUz/.95)**2)));if(d>.02){const r=1-Math.abs(fbm(x*1.5+5,z*1.5,5)*2-1);h+=d*(.35+r*r*1.5)}
  h+=orman(x,z)*.03+kar(x,z)*.035+col(x,z)*(Math.sin(x*1.9+z*1.1+fbm(x*.6,z*.6,2)*7)*.5+.5)*.045*yum(.1,.4,f);const n=nehirUz(x,z);h=h*yum(.1,.34,n)-.09*(1-yum(.06,.24,n));if(sehirUz<.9){const k=1-yum(.45,.9,sehirUz);h=h*(1-k)+.13*k}return h}
