// Bütün modeller Blender'dan gelir: blender/modeller.py üretir, src/assets/models/*.glb olarak durur.
// Kendi modelini kullanmak için aynı adlı .glb dosyasını değiştirmen yeterli. 'dur' ve 'yuru' adlı animasyonlar kendiliğinden oynar.
import * as T from 'three';import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
const dosyalar=import.meta.glob('../assets/models/*.glb',{query:'?url',import:'default',eager:true}) as Record<string,string>;
interface M{kok:T.Object3D;klip:T.AnimationClip[]}const depo=new Map<string,M>();
export const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,flatShading:true});const matY=new T.MeshStandardMaterial({vertexColors:true,roughness:.8});
export const isikMat=new T.MeshBasicMaterial({color:'#ffc45e'});export const huzmeMat=new T.MeshBasicMaterial({color:'#ffe9b0',transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});
const YUMUSAK=/^(at|kır|boyun|kuyruk|ust|alt|govdeD|o1|o2|zarf|boynuz|palmiye)/;
export async function glbYukle(){await Promise.all(Object.entries(dosyalar).map(async([yol,url])=>{const ad=yol.split('/').pop()!.replace('.glb','');try{const ab=url.startsWith('data:')?Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0)).buffer as ArrayBuffer:await(await fetch(url)).arrayBuffer();const g=await new GLTFLoader().parseAsync(ab,'');
  g.scene.traverse(o=>{const m=o as T.Mesh;if(!m.isMesh)return;const kendi=!m.geometry.attributes.color;if(!m.geometry.attributes.normal)m.geometry.computeVertexNormals();if(kendi){m.castShadow=true;return}m.material=o.name.startsWith('isik')?isikMat:o.name.startsWith('huzme')?huzmeMat:YUMUSAK.test(o.name)?matY:mat;m.castShadow=m.material===mat||m.material===matY;m.receiveShadow=m.castShadow});depo.set(ad,{kok:g.scene,klip:g.animations})}catch(e){console.warn('Model yüklenemedi:',ad,e)}}))}
export const geometri=(ad:string)=>{let g:T.BufferGeometry|null=null;depo.get(ad)?.kok.traverse(o=>{if((o as T.Mesh).isMesh&&!g)g=(o as T.Mesh).geometry});return g as T.BufferGeometry|null};
export interface Canli extends T.Group{userData:{mixer?:T.AnimationMixer;klip:Record<string,T.AnimationAction>;su?:string}}
/** Modelin yeni bir kopyası. Mor parçalar verilen renge boyanır. */
const boya=new Map<string,T.BufferGeometry>();
export function model(ad:string,renk='#c23a22'):Canli{const g=new T.Group() as Canli;g.userData={klip:{}};const m=depo.get(ad);if(!m)return g;const k=m.kok.clone(true);const c=new T.Color(renk);
  k.traverse(o=>{const x=o as T.Mesh;if(!x.isMesh||!x.geometry.attributes.color)return;const an=ad+o.name+renk;let y=boya.get(an);if(!y){const a=x.geometry.attributes.color;let var_=false;for(let i=0;i<a.count&&!var_;i++)var_=a.getX(i)>.98&&a.getY(i)<.02&&a.getZ(i)>.98;if(var_){y=x.geometry.clone();const b=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){const mor=a.getX(i)>.98&&a.getY(i)<.02&&a.getZ(i)>.98;b.set(mor?[c.r,c.g,c.b]:[a.getX(i),a.getY(i),a.getZ(i)],i*3)}y.setAttribute('color',new T.BufferAttribute(b,3))}else y=x.geometry;boya.set(an,y)}x.geometry=y});
  g.add(k);if(m.klip.length){const mx=new T.AnimationMixer(k);g.userData.mixer=mx;for(const q of m.klip){const a=mx.clipAction(q);g.userData.klip[q.name]=a}oynat(g,'dur');mx.setTime(Math.random()*3)}return g}
export function oynat(g:Canli,ad:string,hiz=1){const u=g.userData;if(!u.mixer)return;for(const k in u.klip){const a=u.klip[k];if(k===ad){a.timeScale=hiz;if(u.su!==ad)a.reset().fadeIn(.2).play()}else if(u.su===k)a.fadeOut(.2)}u.su=ad}
