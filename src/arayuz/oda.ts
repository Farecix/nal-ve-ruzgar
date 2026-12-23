// Online oda. Sıra kimdeyse yalnız o yazar. claude.ai sayfasında sayfanın ortak veri deposu, diğer her yerde hat.ts kullanılır.
import type {Durum,Kurulum} from '../motor/motor';import {hatDb} from './hat';
export interface Koltuk extends Kurulum{cid:string;t:number;yok?:boolean}
let db:any;const bekle=<T,>(p:Promise<T>,ms:number)=>Promise.race([p,new Promise<null>(r=>setTimeout(()=>r(null),ms))]);
export async function dbAl(){if(db)return db;const c=(window as any).claude;if(!c?.use)return db=hatDb;try{db=await bekle(c.use('db'),12000)}catch{db=null}return db}
export const claudeda=()=>!!(window as any).claude?.use;export const hatKapat=()=>{if(db===hatDb)hatDb.kapat()};
export const cid=(()=>{const y=()=>Math.random().toString(36).slice(2,12);try{let k=localStorage.getItem('nal-cid');if(!k)localStorage.setItem('nal-cid',k=y());return k}catch{return y()}})();
const H='ABCDEFGHJKLMNPRSTUVYZ23456789';export const yeniKod=()=>Array.from({length:5},()=>H[Math.floor(Math.random()*H.length)]).join('');
export const odaKur=async(kod:string,k:Koltuk)=>{const d=await dbAl();await d.doc('odalar/'+kod).set({durum:'lobi',kurucu:cid,v:0,t:Date.now()});await koltukAl(kod,k)};
export const koltukAl=async(kod:string,k:Koltuk)=>{const d=await dbAl();await d.doc(`odalar/${kod}/koltuklar/${k.cid}`).set({...k})};
export const odaVar=async(kod:string)=>{const d=await dbAl();const s=await d.doc('odalar/'+kod).get();return s.exists?s.data():null};
export const koltukDinle=(kod:string,f:(k:Koltuk[])=>void,h:()=>void)=>db.collection(`odalar/${kod}/koltuklar`).onSnapshot((s:any)=>f(s.docs.map((x:any)=>x.data() as Koltuk).filter((x:Koltuk)=>x&&!x.yok&&typeof x.ad==='string').sort((a:Koltuk,b:Koltuk)=>a.t-b.t||(a.cid<b.cid?-1:1)).slice(0,4)),h) as ()=>void;
export const odaDinle=(kod:string,f:(o:{durum:string;kurucu:string;v:number;veri?:string;sira?:string[]})=>void,h:()=>void)=>db.doc('odalar/'+kod).onSnapshot((s:any)=>{if(s.exists)f(s.data())},h) as ()=>void;
export const ayrilDinle=(kod:string,f:(c:string[])=>void,h:()=>void)=>db.collection(`odalar/${kod}/ayrilanlar`).onSnapshot((s:any)=>f(s.docs.map((x:any)=>x.id as string)),h) as ()=>void;
export const ayrilYaz=async(kod:string)=>{const d=await dbAl();await d.doc(`odalar/${kod}/ayrilanlar/${cid}`).set({t:Date.now()})};
export async function odaYaz(kod:string,kurucu:string,sira:string[],v:number,d:Durum){const g=()=>db.doc('odalar/'+kod).set({durum:'oyun',kurucu,sira,v,veri:JSON.stringify(d),t:Date.now()});try{await g()}catch{await new Promise(r=>setTimeout(r,600+Math.random()*900));await g()}}
