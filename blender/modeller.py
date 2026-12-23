"""Nal ve Rüzgâr modelleri. Çalıştır:  pip install bpy && python blender/modeller.py
Modelleri ve animasyonları üretir, src/assets/models/*.glb olarak yazar, hepsini blender/nal-ve-ruzgar.blend içinde toplar.
Ölçü: 1 birim = 1 altıgen. Yer z=0, araçlar +X yönüne bakar. MOR (1,0,1) parçalar oyunda oyuncunun rengini alır."""
import bpy, math, random, os, sys
from mathutils import Vector, Matrix
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CIKIS = os.path.join(KOK, 'src/assets/models'); os.makedirs(CIKIS, exist_ok=True)
pi = math.pi; sin, cos = math.sin, math.cos; MOR = 'MOR'; KARE = 24
def lin(h):
    if h == MOR: return (1, 0, 1, 1)
    c = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]; return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
class P:
    """Tek nesnenin ağı: şekiller eklenir, renk köşelere yazılır"""
    def __init__(s): s.v = []; s.f = []; s.c = []
    def ek(s, v, f, renk, m=None):
        n = len(s.v); s.v += [tuple(m @ Vector(p)) if m else tuple(p) for p in v]; s.f += [tuple(n+i for i in q) for q in f]; s.c += [lin(renk)]*len(v); return s
    def loft(s, yol, renk, n=8, m=None):
        """yol: (x,z,en,boy) kesitleri, xz düzleminde. Hayvan gövdeleri ve uzuvlar için"""
        V = []; F = []; k = len(yol)
        for i, (x, z, a, b) in enumerate(yol):
            p, q = yol[max(0, i-1)], yol[min(k-1, i+1)]; t = Vector((q[0]-p[0], 0, q[1]-p[1])).normalized(); w = Vector((-t.z, 0, t.x))
            for j in range(n): g = j/n*2*pi; V.append(Vector((x, 0, z))+w*b*cos(g)+Vector((0, 1, 0))*a*sin(g))
        for i in range(k-1):
            for j in range(n): F.append((i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j))
        F += [tuple(reversed(range(n))), tuple(range((k-1)*n, k*n))]; return s.ek(V, F, renk, m)
    def torna(s, prof, renk, n=10, m=None, renkler=None):
        """z ekseni çevresinde döndürülmüş profil: (yaricap,z)"""
        for d in ([0] if not renkler else range(len(renkler))):
            V = []; F = []; dil = range(n+1) if not renkler else [x for x in range(n+1)]
            if not renkler:
                for r, z in prof: V += [(r*cos(j/n*2*pi), r*sin(j/n*2*pi), z) for j in range(n)]
                for i in range(len(prof)-1): F += [(i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j) for j in range(n)]
                if prof[0][0] > .001: F.append(tuple(reversed(range(n))))
                if prof[-1][0] > .001: F.append(tuple(range((len(prof)-1)*n, len(prof)*n)))
                s.ek(V, F, renk, m)
            else:
                g = len(renkler)
                for j in range(n):
                    if j % g != d: continue
                    V = [(r*cos((j+e)/n*2*pi), r*sin((j+e)/n*2*pi), z) for r, z in prof for e in (0, .5, 1)]
                    s.ek(V, [(i*3+e, i*3+e+1, i*3+e+4, i*3+e+3) for i in range(len(prof)-1) for e in (0, 1)], renkler[d], m)
        return s
    def kutu(s, w, d, h, renk, x=0, y=0, z=0, rz=0, ry=0, rx=0, ust=1):
        a, b = w/2, d/2; V = [(-a, -b, 0), (a, -b, 0), (a, b, 0), (-a, b, 0), (-a*ust, -b*ust, h), (a*ust, -b*ust, h), (a*ust, b*ust, h), (-a*ust, b*ust, h)]
        return s.ek(V, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], renk, Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X'))
    def cati(s, w, d, h, renk, x=0, y=0, z=0, rz=0, sac=.02):
        """Beşik çatı, mahya x boyunca"""
        a, b = w/2+sac, d/2+sac; V = [(-a, -b, 0), (a, -b, 0), (a, b, 0), (-a, b, 0), (-a, 0, h), (a, 0, h)]
        return s.ek(V, [(3, 2, 1, 0), (0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5)], renk, Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z'))
    def sil(s, r, h, renk, x=0, y=0, z=0, r2=None, n=8, rx=0, ry=0): return s.torna([(r, 0), (r if r2 is None else max(r2, .0005), h)], renk, n, Matrix.Translation((x, y, z)) @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(ry, 4, 'Y'))
    def kure(s, r, renk, x=0, y=0, z=0, n=8, k=5, yassi=1, yarim=False): b = 0 if yarim else -pi/2; return s.torna([(max(.0008, r*cos(b+(pi/2-b)*i/k)), r*yassi*sin(b+(pi/2-b)*i/k)) for i in range(k+1)], renk, n, Matrix.Translation((x, y, z)))
def nesne(ad, p, ust=None, yer=(0, 0, 0)):
    if p and p.v:
        m = bpy.data.meshes.new(ad); m.from_pydata(p.v, [], p.f); m.update(); a = m.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
        for i, c in enumerate(p.c): a.data[i].color = c
        m.color_attributes.active_color = a; m.materials.append(MAT); o = bpy.data.objects.new(ad, m)
    else: o = bpy.data.objects.new(ad, None)
    SAHNE.objects.link(o); o.location = yer
    if ust: o.parent = ust
    return o
def canlandir(o, klip, f, kanal='rotation_euler', n=KARE, adim=2):
    """f(t) t∈[0,1): döngüsel değer. Her klip ayrı NLA izidir, oyunda adıyla çağrılır"""
    ad = o.animation_data or o.animation_data_create(); act = bpy.data.actions.new(f'{klip}_{o.name}'); ad.action = act; ilk = getattr(o, kanal).copy()
    for k in range(0, n+1, adim): setattr(o, kanal, f((k % n)/n if kanal != 'tekerlek' else k/n)); o.keyframe_insert(kanal, frame=k)
    setattr(o, kanal, ilk); _it(ad, klip, act)
def don(o, klip, eksen, tur=1, n=KARE):
    ad = o.animation_data or o.animation_data_create(); act = bpy.data.actions.new(f'{klip}_{o.name}'); ad.action = act; b = list(o.rotation_euler)
    for k in range(0, n+1, max(1, n//8)): r = list(b); r[eksen] = b[eksen]+tur*2*pi*k/n; o.rotation_euler = r; o.keyframe_insert('rotation_euler', frame=k)
    o.rotation_euler = b; _it(ad, klip, act)
def _it(ad, klip, act):
    t = next((t for t in ad.nla_tracks if t.name == klip), None) or ad.nla_tracks.new(); t.name = klip; ks = 0
    if t.strips: return ad.__setattr__('action', None)
    t.strips.new(klip, ks, act); ad.action = None
# ---------------------------------------------------------------- hayvanlar
def bacaklar(g, renk, tirnak, yerler, kalca, r=.016, faz=(0, .5, .25, .75), acik=.5, koyu=None):
    for i, (x, y) in enumerate(yerler):
        d = kalca*.5; u = nesne(f'ust{i}{g.name}', P().loft([(0, .012, r*1.25, r*1.7), (.002, -d*.45, r, r*1.15), (0, -d, r*.62, r*.7)], renk, 7), g, (x, y, kalca))
        a = nesne(f'alt{i}{g.name}', P().loft([(0, .004, r*.66, r*.74), (0, -d*.55, r*.46, r*.5), (.002, -d*.86, r*.55, r*.62)], koyu or renk, 6).sil(r*.72, d*.15, tirnak, .004, 0, -d*1.0, r*.55, 6), u, (0, 0, -d)); s = 1 if i < 2 else -1; q = faz[i]
        canlandir(u, 'yuru', lambda t, q=q: (0, acik*sin(2*pi*(t+q)), 0)); canlandir(a, 'yuru', lambda t, q=q: (0, .95*max(0, cos(2*pi*(t+q)+.35))**1.4, 0))
def at(ust, renk, yele, x=0, y=0, k=1, ad='at'):
    g = nesne(ad, P().loft([(-.128, .186, .012, .016), (-.112, .186, .036, .042), (-.07, .178, .045, .052), (-.01, .17, .043, .046), (.045, .172, .041, .049), (.085, .183, .034, .046), (.112, .195, .016, .026)], renk, 10), ust, (x, y, 0)); g.scale = (k, k, k)
    b = nesne('boyun'+ad, P().loft([(-.02, -.012, .028, .046), (.022, .034, .021, .034), (.052, .078, .016, .025), (.068, .1, .013, .018)], renk, 8).loft([(-.036, .012, .006, .012), (-.006, .06, .007, .014), (.03, .104, .006, .013), (.056, .122, .005, .009)], yele, 5).loft([(.05, .106, .014, .014), (.072, .102, .018, .022), (.1, .082, .013, .016), (.124, .06, .011, .012), (.133, .052, .005, .007)], renk, 8).loft([(.06, .118, .004, .006), (.057, .143, .0015, .002)], renk, 4, Matrix.Translation((0, .01, 0))).loft([(.06, .118, .004, .006), (.057, .143, .0015, .002)], renk, 4, Matrix.Translation((0, -.01, 0))).loft([(.075, .121, .004, .003), (.098, .096, .004, .003)], '#f0e6d2', 4, Matrix.Translation((.002, 0, .001))), g, (.092, 0, .198))
    q = nesne('kuyruk'+ad, P().loft([(0, 0, .008, .008), (-.022, -.012, .013, .014), (-.034, -.055, .013, .013), (-.034, -.095, .008, .008), (-.03, -.12, .001, .001)], yele, 6), g, (-.122, 0, .2)); bacaklar(g, renk, '#2b2320', [(-.085, -.024), (-.085, .024), (.075, -.022), (.075, .022)], .168)
    canlandir(b, 'yuru', lambda t: (0, .09*sin(4*pi*t), 0)); canlandir(g, 'yuru', lambda t: (x, y, .006*abs(sin(2*pi*t))), 'location'); canlandir(q, 'yuru', lambda t: (.25*sin(2*pi*t), .12, 0))
    canlandir(b, 'dur', lambda t: (0, .06*sin(2*pi*t)+(.32*max(0, sin(2*pi*t-1))**3), 0), n=96, adim=6); canlandir(q, 'dur', lambda t: (.4*sin(6*pi*t)*max(0, sin(2*pi*t)), 0, 0), n=96, adim=4); return g
def okuz(ust, renk, x, y, ad):
    g = nesne(ad, P().loft([(-.135, .17, .02, .022), (-.115, .172, .048, .054), (-.05, .165, .056, .062), (.02, .166, .055, .062), (.07, .182, .05, .06), (.105, .185, .03, .042)], renk, 10), ust, (x, y, 0))
    b = nesne('boyun'+ad, P().loft([(-.02, 0, .034, .046), (.03, -.004, .028, .036), (.055, -.008, .024, .028)], renk, 8).loft([(.045, .002, .024, .024), (.08, -.012, .022, .022), (.108, -.034, .019, .017), (.116, -.04, .01, .01)], renk, 8).sil(.0195, .012, '#e8c9b4', .104, 0, -.052, .015, 7), g, (.1, 0, .19))
    for s in (-1, 1): nesne(f'boynuz{s}{ad}', P().loft([(0, 0, .008, .008), (.004, .02, .006, .006), (.016, .042, .001, .001)], '#efe4c8', 5, Matrix.Rotation(-s*.95, 4, 'X')), b, (.058, s*.018, .012))
    q = nesne('kuyruk'+ad, P().loft([(0, 0, .006, .006), (-.012, -.04, .004, .004), (-.012, -.08, .004, .004), (-.012, -.1, .009, .009), (-.012, -.118, .001, .001)], '#4a3a2e', 5), g, (-.135, 0, .185)); bacaklar(g, renk, '#2b2320', [(-.095, -.03), (-.095, .03), (.07, -.03), (.07, .03)], .14, .019, acik=.36)
    canlandir(b, 'yuru', lambda t: (0, .07*sin(4*pi*t)+.05, 0)); canlandir(q, 'yuru', lambda t: (.3*sin(2*pi*t), 0, 0)); canlandir(b, 'dur', lambda t: (.12*sin(2*pi*t), .1+.1*sin(2*pi*t), 0), n=96, adim=6); canlandir(q, 'dur', lambda t: (.6*sin(4*pi*t), 0, 0), n=96, adim=4); return g
def insan(p, x, y, z, ceket, m=1, sapka='#5a4632', otur=True):
    M = Matrix.Translation((x, y, z)) @ Matrix.Scale(m, 4)
    p.torna([(.019, 0), (.022, .02), (.018, .045), (.012, .058), (.006, .064)], ceket, 8, M).kure(.0135, '#d6a47c', x, y, z+.076*m, 7, 5).torna([(.026, .083), (.025, .086), (.014, .087), (.013, .1), (.006, .103)], sapka, 8, M)
    if otur: p.loft([(.0, .012, .009, .01), (.03, .012, .008, .008), (.036, -.018, .006, .007)], '#54483c', 5, M @ Matrix.Translation((0, .009, 0))).loft([(.0, .012, .009, .01), (.03, .012, .008, .008), (.036, -.018, .006, .007)], '#54483c', 5, M @ Matrix.Translation((0, -.009, 0)))
    return p
def teker(ust, r, x, y, ad, k=8):
    p = P(); n = 14; R = Matrix.Rotation(pi/2, 4, 'X')
    V = [(a*cos(j/n*2*pi), a*sin(j/n*2*pi), z) for a, z in ((r, -.008), (r, .008), (r*.84, .008), (r*.84, -.008)) for j in range(n)]; p.ek(V, [(i*n+j, i*n+(j+1) % n, ((i+1) % 4)*n+(j+1) % n, ((i+1) % 4)*n+j) for i in range(4) for j in range(n)], '#4b3322', R); p.sil(r*.2, .026, '#6b4a30', 0, .013, 0, n=7, rx=pi/2)
    for i in range(k//2): p.kutu(r*1.76, .007, .01, '#8a6440', 0, 0, -.005); p.v[-8:] = [tuple(Matrix.Rotation(i*2*pi/k, 4, 'Y') @ Vector(q)) for q in p.v[-8:]]
    o = nesne(ad, p, ust, (x, y, r)); don(o, 'yuru', 1); return o
# ---------------------------------------------------------------- araçlar
def araba():
    k = nesne('araba', None); at(k, '#8a4f2d', '#2e1f18', .2)
    p = P().kutu(.27, .15, .012, '#7d5636', -.12, 0, .098)
    for y in (-.075, .075):
        for z in (.112, .132): p.kutu(.28, .008, .017, '#93683f', -.12, y, z)
        p.loft([(0, 0, .005, .005), (.14, .02, .005, .005), (.24, .035, .004, .004)], '#6b4a30', 5, Matrix.Translation((.0, y*.55, .1)))
    for x in (-.255, .015): p.kutu(.008, .15, .045, '#93683f', x, 0, .108)
    n = 9; V = []; F = []   # tente: kaburgaları belli, ortası sarkık
    for i, x in enumerate((-.262, -.225, -.17, -.115, -.06, -.03)):
        e = 1 if i % 2 == 0 else .95
        for j in range(n): g = pi*j/(n-1); V.append((x, cos(g)*.081*e, .15+sin(g)*.115*e))
    for i in range(5): F += [(i*n+j, i*n+j+1, (i+1)*n+j+1, (i+1)*n+j) for j in range(n-1)]
    p.ek(V, F, '#f1e6cc'); p.ek([(a, b*.985, .148+(c-.15)*.985) for a, b, c in V], [tuple(reversed(f)) for f in F], '#c9b896')
    for x in (-.262, -.03): p.ek([(x+d, cos(pi*j/(n-1))*r, .15+sin(pi*j/(n-1))*(r+.034)) for d in (-.006, .006) for r in (.0835,) for j in range(n)], [(j, j+1, n+j+1, n+j) for j in range(n-1)]+[(n+j, n+j+1, j+1, j) for j in range(n-1)], MOR)
    p.kutu(.012, .165, .02, MOR, -.268, 0, .142); insan(p, .0, 0, .135, '#3f5a52'); p.kutu(.04, .11, .012, '#6b4a30', -.004, 0, .125)
    for x, y, c in ((-.2, .02, '#b98a4e'), (-.13, -.03, '#c9a262')): p.kutu(.05, .05, .045, c, x, y, .11, .2)
    g = nesne('govde', p, k); canlandir(g, 'yuru', lambda t: (.018*sin(2*pi*t), .012*sin(4*pi*t), 0))
    f = nesne('fener', P().sil(.001, .02, '#3a2c20', 0, 0, -.02).kutu(.018, .018, .024, '#3a2c20', 0, 0, -.045), g, (.03, .07, .175)); nesne('isikF', P().kutu(.013, .021, .016, '#ffc45e', 0, 0, -.041), f); canlandir(f, 'yuru', lambda t: (.3*sin(2*pi*t), .25*cos(2*pi*t), 0)); canlandir(f, 'dur', lambda t: (.08*sin(2*pi*t), 0, 0), n=48, adim=4)
    for i, (x, y, r) in enumerate(((-.2, .092, .066), (-.2, -.092, .066), (-.035, .09, .052), (-.035, -.09, .052))): teker(k, r, x, y, f'teker{i}')
    return k
def deve():
    k = nesne('deve', None); r, d = '#c79a60', '#a87c46'
    g = nesne('govdeD', P().loft([(-.12, .235, .02, .024), (-.1, .24, .042, .046), (-.045, .24, .05, .052), (.02, .238, .049, .052), (.07, .242, .04, .046), (.1, .25, .02, .03)], r, 10).torna([(.04, 0), (.036, .03), (.022, .06), (.008, .074), (.001, .076)], d, 8, Matrix.Translation((-.035, 0, .272))), k)
    b = nesne('boyunD', P().loft([(-.012, -.012, .028, .036), (.03, -.028, .021, .028), (.066, -.002, .017, .021), (.082, .05, .014, .017), (.084, .1, .012, .014)], r, 8).loft([(.066, .11, .013, .013), (.09, .112, .017, .018), (.12, .1, .014, .015), (.142, .088, .012, .012), (.148, .084, .005, .006)], r, 8).loft([(.07, .118, .012, .009), (.082, .128, .008, .006)], d, 5).loft([(.082, -.01, .004, .016), (.088, .05, .003, .012)], d, 4), g, (.09, 0, .25))
    for s in (-1, 1): b.data.vertices  # kulaklar gövde içinde kalır
    q = nesne('kuyrukD', P().loft([(0, 0, .006, .006), (-.014, -.04, .005, .005), (-.014, -.075, .008, .008), (-.014, -.095, .001, .001)], d, 5), g, (-.118, 0, .24)); bacaklar(g, r, '#6d4c2c', [(-.082, -.026), (-.082, .026), (.066, -.026), (.066, .026)], .225, .0155, faz=(0, .5, .1, .6), acik=.38)
    y = P().loft([(-.095, .262, .056, .034), (-.04, .27, .062, .05), (.03, .262, .056, .034)], MOR, 10)
    for s in (-1, 1):
        for x, c in ((-.075, '#a8683a'), (-.002, '#e2cfa2')): y.torna([(.014, 0), (.027, .012), (.028, .045), (.012, .06), (.016, .068)], c, 7, Matrix.Translation((x, s*.07, .2)))
        y.kutu(.11, .004, .014, '#efe0b8', -.037, s*.061, .245)
    y = nesne('yuk', y, g); canlandir(g, 'yuru', lambda t: (.045*sin(2*pi*t), .03*sin(4*pi*t), 0)); canlandir(b, 'yuru', lambda t: (0, .1*sin(4*pi*t+.8), 0)); canlandir(q, 'yuru', lambda t: (.3*sin(2*pi*t), 0, 0)); canlandir(b, 'dur', lambda t: (0, .05*sin(2*pi*t), .22*sin(2*pi*t)), n=120, adim=8); canlandir(q, 'dur', lambda t: (.5*sin(6*pi*t), 0, 0), n=120, adim=5); return k
def ulak():
    k = nesne('ulak', None); g = at(k, '#a9a097', '#4b4640', 0, ad='kır'); p = P().loft([(-.045, .222, .034, .01), (0, .225, .038, .012), (.04, .222, .032, .01)], MOR, 8)
    M = Matrix.Translation((-.005, 0, .225)); p.torna([(.019, 0), (.023, .025), (.02, .055), (.011, .07), (.007, .076)], '#4a5b66', 8, M).kure(.0145, '#d9a77e', -.003, 0, .314, 8, 5).torna([(.032, .095), (.03, .099), (.016, .1), (.014, .117), (.006, .12)], '#3b2d22', 9, M)
    for s in (-1, 1): p.loft([(0, 0, .009, .011), (.026, -.024, .008, .009), (.012, -.066, .006, .007), (.024, -.074, .005, .005)], '#463a30', 6, Matrix.Translation((-.004, s*.034, .235))).loft([(0, .05, .006, .007), (.03, .03, .005, .006), (.055, .036, .005, .005)], '#4a5b66', 5, Matrix.Translation((-.004, s*.02, .23)))
    p.kutu(.035, .016, .034, '#7b4a28', -.05, .046, .185).kutu(.035, .016, .034, '#7b4a28', -.05, -.046, .185); s = nesne('suvari', p, g); canlandir(s, 'yuru', lambda t: (0, .05*sin(4*pi*t), 0))
    V = [(-.0-.028*i, (j-1)*(.018+.008*i), -.034*i) for i in range(4) for j in range(3)]; F = [(i*3+j, i*3+j+1, i*3+j+4, i*3+j+3) for i in range(3) for j in range(2)]; c = nesne('pelerin', P().ek(V, F, MOR).ek(V, [tuple(reversed(f)) for f in F], MOR), s, (-.02, 0, .29)); canlandir(c, 'yuru', lambda t: (.12*sin(4*pi*t), .5+.2*sin(4*pi*t), 0)); canlandir(c, 'dur', lambda t: (.05*sin(2*pi*t), .05+.05*sin(2*pi*t), 0), n=60, adim=5); return k
def okuzA():
    k = nesne('okuz', None); okuz(k, '#d9ccb4', .235, .068, 'o1'); okuz(k, '#7a5a44', .235, -.068, 'o2'); p = P().kutu(.018, .19, .014, '#6b4a30', .318, 0, .226).loft([(0, 0, .007, .007), (.3, .09, .006, .006)], '#6b4a30', 6, Matrix.Translation((.0, 0, .13))).kutu(.36, .2, .016, '#7d5636', -.14, 0, .118)
    for y in (-.1, .1): p.kutu(.37, .01, .05, '#93683f', -.14, y, .13)
    for x in (-.322, .04): p.kutu(.01, .2, .05, '#93683f', x, 0, .13)
    for x, y, w, h, c, a in ((-.25, .035, .095, .085, '#b98a4e', .1), (-.25, -.05, .075, .06, '#8f6a3e', -.1), (-.14, -.03, .09, .075, '#c9a262', .05), (-.03, .03, .08, .06, '#a87b45', -.15)): p.kutu(w, w*.85, h, c, x, y, .134, a).kutu(w*1.02, w*.12, h*1.02, '#6b4a30', x, y, .134, a)
    for x, y, z in ((-.14, .055, .134), (-.2, 0, .215), (-.06, -.05, .134), (-.13, 0, .205)): p.torna([(.016, 0), (.032, .014), (.033, .045), (.013, .062), (.018, .072)], '#e4d3a6', 8, Matrix.Translation((x, y, z)))
    p.kutu(.16, .21, .008, MOR, -.255, 0, .222, ry=.05); insan(p, .012, 0, .19, '#7a4634', sapka='#d9c48c'); g = nesne('govdeO', p, k); canlandir(g, 'yuru', lambda t: (.014*sin(2*pi*t), .01*sin(4*pi*t), 0))
    for i, y in enumerate((.122, -.122)): teker(k, .092, -.14, y, f'tekerO{i}', 10)
    return k
def balon():
    k = nesne('balon', None); g = nesne('salin', None, k, (0, 0, .34)); prof = [(.034, .175), (.075, .215), (.135, .285), (.185, .37), (.205, .45), (.195, .53), (.155, .6), (.09, .645), (.03, .662), (.001, .664)]
    p = P().torna(prof, None, 16, None, [MOR, '#f3e8cf']); p.torna([(.036, .165), (.036, .18), (.032, .18), (.032, .165)], '#7a4b2c', 12)
    for j in range(16): a = j/16*2*pi; p.sil(.0022, .008, '#c9a262', .203*cos(a), .203*sin(a), .4)
    p.torna([(.206, .44), (.208, .45), (.206, .46)], '#c9852e', 32); s = P().torna([(.036, 0), (.047, .02), (.05, .055), (.053, .058), (.052, .064), (.045, .064), (.043, .02), (.001, .012)], '#a87344', 12)
    for z in (.018, .034, .05): s.torna([(.0475+z*.05, z), (.0505+z*.05, z+.004), (.0475+z*.05, z+.008)], '#8a5a32', 12)
    for a in (pi/4, 3*pi/4, 5*pi/4, 7*pi/4): s.loft([(.048, .06, .0018, .0018), (.034, .17, .0018, .0018)], '#4d3524', 4, Matrix.Rotation(a, 4, 'Z')).torna([(.006, 0), (.011, .008), (.009, .024), (.003, .03)], '#d9c48c', 6, Matrix.Translation((.057*cos(a), .057*sin(a), .02)))
    insan(s, .008, .006, .03, '#5a6f7a', otur=False); s.sil(.008, .02, '#5a5a5a', 0, 0, .125); nesne('zarf', p, g); nesne('sepet', s, g); a = nesne('isikAlev', P().torna([(.006, 0), (.011, .012), (.006, .03), (.0005, .045)], '#ffb040', 7), g, (0, 0, .143)); canlandir(a, 'dur', lambda t: (1, 1, .7+.5*abs(sin(6*pi*t))), 'scale', 60, 3); canlandir(a, 'yuru', lambda t: (1.2, 1.2, 1+.6*abs(sin(6*pi*t))), 'scale', 60, 3)
    for kl in ('dur', 'yuru'): canlandir(g, kl, lambda t: (.05*sin(2*pi*t), .05*cos(2*pi*t), 0), n=96, adim=8)
    canlandir(k, 'dur', lambda t: (0, 0, .03*sin(2*pi*t)), 'location', 96, 8); canlandir(k, 'yuru', lambda t: (0, 0, .03*sin(2*pi*t)), 'location', 96, 8); return k
def tekne(p, L, renk, serit='#efe2c4', z=0):
    K = [(-.5, .55, .5), (-.42, .8, .25), (-.2, 1, .05), (.1, .98, 0), (.32, .7, .08), (.46, .25, .3), (.5, .02, .55)]; V = []; F = []; H = L*.26; B = L*.16
    for x, b, d in K: V += [(x*L, -b*B, H*(1+d*.35)), (x*L, -b*B*.92, H*.72), (x*L, -b*B*.55, H*(.2+d*.5)), (x*L, 0, H*d*.8), (x*L, b*B*.55, H*(.2+d*.5)), (x*L, b*B*.92, H*.72), (x*L, b*B, H*(1+d*.35))]
    for i in range(6): F += [(i*7+j, (i+1)*7+j, (i+1)*7+j+1, i*7+j+1) for j in range(6)]
    F.append(tuple(range(7))); M = Matrix.Translation((0, 0, z)); p.ek(V, [tuple(reversed(f)) for f in F], renk, M); D = [(x*L, s*b*B*.96, H*.86) for x, b, d in K for s in (-1, 1)]; p.ek(D, [(i*2, i*2+2, i*2+3, i*2+1) for i in range(6)], '#a87b4c', M)
    for s in (-1, 1): p.ek([(x*L, s*b*B*1.03, H*(1+d*.35)+o) for x, b, d in K for o in (-.012, .008)], [(i*2, i*2+2, i*2+3, i*2+1) if s < 0 else (i*2+1, i*2+3, i*2+2, i*2) for i in range(6)], serit, M)
def yelken(p, w, h, x, z, sis, renk, serit=None, ust=.8):
    n = 6; V = []; C = []
    for i in range(n+1):
        for j in range(n+1): u = j/n*2-1; v = i/n; V.append((x+sis*(1-u*u)*sin(pi*(.15+.8*v)), u*w/2*(1-(1-ust)*v), z+h*v))
    F = [(i*7+j, i*7+j+1, (i+1)*7+j+1, (i+1)*7+j) for i in range(n) for j in range(n)]; A = [f for f in F if serit and f[0]//7 in (2, 3)]; B = [f for f in F if f not in A]
    for ff, c in ((B, renk), (A, serit)):
        if ff: ix = sorted({i for f in ff for i in f}); m = {q: i for i, q in enumerate(ix)}; g = [tuple(m[i] for i in f) for f in ff]; p.ek([V[i] for i in ix], g, c); p.ek([(V[i][0]-.003, V[i][1], V[i][2]) for i in ix], [tuple(reversed(f)) for f in g], c)
def bayrak(ust, x, y, z, ad, L=.11, h=.055, renk=MOR):
    o = nesne(ad, None, ust, (x, y, z)); once = o
    for i in range(3): q = P(); w = L/3; q.ek([(0, 0, 0), (-w, 0, 0), (-w, 0, h), (0, 0, h)], [(0, 1, 2, 3)], renk).ek([(0, .001, 0), (-w, .001, 0), (-w, .001, h), (0, .001, h)], [(3, 2, 1, 0)], renk); b = nesne(f'{ad}{i}', q, once, (0 if i == 0 else -w, 0, 0)); [canlandir(b, kl, lambda t, i=i: (0, 0, (.22+.14*i)*sin(2*pi*(2*t-i*.22))), n=48, adim=3) for kl in ('dur', 'yuru')]; once = b
def gemi():
    k = nesne('gemi', None); g = nesne('tekneG', None, k); p = P(); tekne(p, .62, '#6d4429'); p.kutu(.13, .15, .05, '#8a5a35', -.23, 0, .15).kutu(.14, .165, .012, '#a87b4c', -.23, 0, .2)
    for y in (-.05, 0, .05): p.kutu(.012, .022, .022, '#3a2c20', -.297, y, .165)
    for x, h, w in ((.12, .56, .25), (-.08, .64, .29)): p.sil(.0085, h, '#5a3e29', x, 0, .13, .004, 7); yelken(p, w, h*.42, x+.012, .24, .07, '#f3ead3', MOR if x < 0 else None); yelken(p, w*.72, h*.26, x+.012, .24+h*.46, .045, '#f3ead3', None, .7); [p.sil(.004, ww, '#5a3e29', x+.006, ww/2, z, rx=pi/2, n=5) for ww, z in ((w*1.04, .238), (w*.84, .24+h*.43), (w*.52, .24+h*.73))]
    p.loft([(.27, .19, .006, .006), (.4, .25, .003, .003)], '#5a3e29', 5).ek([(.14, 0, .56), (.385, 0, .245), (.18, .012, .26)], [(0, 1, 2), (2, 1, 0)], '#e9dec2')
    for x, y, c in ((.02, .03, '#b98a4e'), (.02, -.04, '#8f6a3e'), (.2, 0, '#c9a262')): p.kutu(.05, .045, .04, c, x, y, .145, .3)
    insan(p, -.22, .02, .21, '#3f5a72', otur=False); nesne('govdeG', p, g); nesne('isikG', P().kutu(.018, .018, .024, '#ffc45e', -.3, 0, .215), g); bayrak(g, -.08, 0, .74, 'flama')
    for kl in ('dur', 'yuru'): canlandir(g, kl, lambda t: (.07*sin(2*pi*t), .045*sin(2*pi*t+1.1), 0), n=72, adim=6); canlandir(k, kl, lambda t: (0, 0, .018*sin(2*pi*t+.5)), 'location', 72, 6)
    return k
def merkez():
    k = nesne('merkez', None); p = P(); t, a = '#cdb083', '#dcc59a'
    for x, y, w, d in ((0, .15, .4, .07), (0, -.15, .4, .07), (.165, 0, .07, .3), (-.165, 0, .07, .3)): p.kutu(w, d, .12, t, x, y).kutu(w+.012, d+.012, .012, a, x, y, .12)
    for x in (-.165, .165):
        for y in (-.15, .15): p.sil(.052, .17, t, x, y, 0, .046, 8).kure(.048, '#8a6a4a', x, y, .17, 8, 3, .9, True)
    p.kutu(.12, .05, .2, a, 0, -.175).kutu(.056, .054, .11, '#5a3e29', 0, -.177).torna([(.028, -.027), (.028, .027)], '#5a3e29', 10, Matrix.Translation((0, -.177, .11)) @ Matrix.Rotation(pi/2, 4, 'X')); [p.kure(.032, '#a5835c', x, .15, .13, 7, 3, .8, True) for x in (-.09, 0, .09)]; p.sil(.03, .02, '#8f8475', 0, .02, 0).sil(.004, .44, '#5a3e29', .165, .15, .1, n=5); nesne('govdeM', p, k); nesne('isikM', P().kutu(.02, .008, .03, '#ffc45e', -.045, -.203, .12).kutu(.02, .008, .03, '#ffc45e', .045, -.203, .12).kutu(.02, .06, .02, '#ffc45e', -.202, 0, .06).kutu(.02, .06, .02, '#ffc45e', .202, 0, .06), k); bayrak(k, .165, .15, .47, 'flamaM', .16, .08); return k
# ---------------------------------------------------------------- ağaçlar
def palmiye():
    p = P(); yol = [(0, 0, .014, .014), (.008, .08, .011, .011), (.022, .17, .009, .009), (.045, .26, .008, .008)]; p.loft(yol, '#8a6a44', 6)
    for i in range(8): a = i/8*2*pi+.2; M = Matrix.Translation((.046, 0, .262)) @ Matrix.Rotation(a, 4, 'Z'); V = [(0, -.004, 0), (0, .004, 0), (.05, -.02, .022), (.05, .02, .022), (.052, 0, .032), (.1, -.018, .004), (.1, .018, .004), (.102, 0, .014), (.142, 0, -.035)]; F = [(0, 2, 4), (0, 4, 1), (1, 4, 3), (2, 5, 7, 4), (4, 7, 6, 3), (5, 8, 7), (7, 8, 6)]; p.ek(V, F+[tuple(reversed(f)) for f in F], ['#6f9a45', '#5d8a3c'][i % 2], M)
    for a in (0, 2, 4): p.kure(.011, '#a8622c', .046+.014*cos(a), .014*sin(a), .247, 5, 3)
    return nesne('palmiye', p)
def tropik():
    p = P(); p.torna([(.034, 0), (.013, .05), (.014, .22)], '#6b5038', 5)
    for a in range(0): p.loft([(.0, .035, .004, .02), (.045, 0, .004, .006)], '#6b5038', 4, Matrix.Rotation(a*pi/2+.4, 4, 'Z'))
    for x, y, z, r, c in ((0, 0, .25, .095, '#3f8a43'), (.065, .03, .215, .06, '#4f9a48'), (-.055, .045, .225, .062, '#357a3d'), (-.01, -.065, .21, .06, '#5aa850'), (.01, .01, .3, .055, '#62ad52')): p.kure(r, c, x, y, z, 6, 2, .62, True).kure(r*.8, c, x, y, z-.012, 6, 1, .2, True)
    return nesne('tropik', p)
def cam():
    p = P(); p.sil(.012, .07, '#5d432d', n=5)
    for i, (r, z, h) in enumerate(((.085, .05, .11), (.067, .11, .1), (.047, .17, .1))): p.torna([(r, z), (.002, z+h)], '#2f5d49', 6); p.torna([(r*.8, z+h*.24), (.002, z+h+.008)], '#f3f7f8', 6)
    return nesne('cam', p)
def yesilcam():
    p = P(); p.sil(.011, .07, '#5d432d', n=5); [p.torna([(r, z), (.002, z+h)], c, 6) for r, z, h, c in ((.075, .05, .11, '#3f7a4a'), (.058, .11, .1, '#4a8752'), (.04, .17, .09, '#56945a'))]; return nesne('yesilcam', p)
def kaktus():
    p = P().torna([(.016, 0), (.02, .03), (.02, .11), (.013, .135), (.003, .142)], '#5f8f55', 7)
    for s, z in ((1, .05), (-1, .07)): p.loft([(0, z, .01, .01), (s*.036, z+.004, .011, .011), (s*.044, z+.03, .011, .011), (s*.044, z+.055, .003, .003)], '#6a9a5c', 6)
    return nesne('kaktus', p)
# ---------------------------------------------------------------- şehirler
KIT = {'col': dict(d=['#e2c190', '#d3a877', '#ead0a2', '#c79264'], c=['#b98650', '#c99a62'], zemin='#d8b078'), 'orman': dict(d=['#a87b4c', '#8f6640', '#bf9560', '#7b5838'], c=['#8a7a45', '#a08a50', '#6f7a42'], zemin='#6f8a4c'),
       'ilik': dict(d=['#ece0c8', '#dcc7a2', '#e8d2b4', '#cdb79a'], c=['#a5482f', '#b8583a', '#8f3f2d'], zemin='#a3a873'), 'kar': dict(d=['#9a948c', '#847d78', '#aaa49a', '#7a6a5e'], c=['#eef3f6', '#e2eaef'], zemin='#d5dde0')}
def ev(p, L, kit, x, y, w, h, rz, R):
    K = KIT[kit]; d = R.choice(K['d']); c = R.choice(K['c']); D = w*.85; M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(rz, 4, 'Z'); q = lambda a, b, z: tuple(M @ Vector((a, b, z)))
    z0 = .045 if kit == 'orman' else 0
    if z0:
        for a in (-.4, .4):
            for b in (-.4, .4): p.sil(.006, z0+.01, '#5d432d', *q(a*w, b*D, 0)[:2], 0, n=4)
        p.kutu(w*1.14, D*1.14, .008, '#7b5838', x, y, z0, rz)
    p.kutu(w, D, h, d, x, y, z0, rz)
    if kit == 'col':
        p.kutu(w*1.05, D*1.05, .012, c, x, y, h, rz).kutu(w*.9, D*.9, .004, '#e8d2a4', x, y, h+.0105, rz)
        if R.random() < .3: p.kure(w*.36, R.choice(['#f0dcb4', '#5aa3a0', '#e8c98c']), x, y, h+.012, 8, 4, .95, True)
        elif R.random() < .35: a = q(w*.2, 0, 0); p.kutu(w*.42, D*.5, h*.4, d, a[0], a[1], h, rz).kutu(w*.46, D*.55, .01, c, a[0], a[1], h*1.4, rz)
        elif R.random() < .4: a = q(0, -D*.72, 0); p.kutu(w*.8, D*.5, .006, R.choice(['#c8553d', '#e0b04a', '#4f8f8a', '#f0e4c4']), a[0], a[1], h*.72, rz, rx=.25)
    elif kit == 'orman': p.cati(w, D, h*.95, c, x, y, z0+h, rz, .03)
    elif kit == 'kar':
        p.cati(w, D, h*.85, '#5a4c44', x, y, h, rz, .018).cati(w, D, h*.85, c, x, y, h+.014, rz, .008); a = q(w*.25, D*.18, 0); p.kutu(.02, .02, h*.95, '#6b5f58', a[0], a[1], h, rz).kutu(.024, .024, .008, '#f3f7f8', a[0], a[1], h*1.95, rz)
    else:
        p.cati(w, D, h*.7, c, x, y, h, rz, .014)
        for a in (-.47, .47): b = q(a*w, -D*.5, 0); p.kutu(.008, .006, h, '#6b4a30', b[0], b[1], 0, rz)
        b = q(0, -D*.5, 0); p.kutu(w, .006, .008, '#6b4a30', b[0], b[1], h*.55, rz)
    for a in (-.24, .24): b = q(a*w, -D*.503, 0); L.kutu(w*.16, .006, h*.26, '#ffc45e', b[0], b[1], z0+h*.42, rz)
    b = q(0, -D*.504, 0); p.kutu(w*.18, .006, h*.42, '#4b3322', b[0], b[1], z0, rz)
def pervane(ust, x, y, z, ad, r=.17, kol=4, renk='#efe2c0'):
    q = P(); q.sil(.014, .03, '#5a3e29', 0, .015, 0, n=6, rx=pi/2)
    for i in range(kol):
        R = Matrix.Rotation(i*2*pi/kol, 4, 'Y'); q.ek([(-.004, 0, 0), (.004, 0, 0), (.004, 0, r), (-.004, 0, r)], [(0, 1, 2, 3), (3, 2, 1, 0)], '#5a3e29', R); q.ek([(.004, -.004, r*.25), (.05, .008, r*.25), (.044, .008, r), (.004, -.004, r)], [(0, 1, 2, 3), (3, 2, 1, 0)], renk, R)
    o = nesne(ad, q, ust, (x, y, z)); don(o, 'dur', 1, 1, 168)
def simge(k, p, L, id, kit, ortam, R):
    """Şehrin ortasındaki yapı: iklim ve şehrin işi belirler"""
    K = KIT[kit]; t = K['d'][0]; bej = '#efe2c4'
    if id == 'nal':
        p.kutu(.3, .26, .13, '#e9d3a6').kutu(.31, .27, .012, '#c99a62', 0, 0, .13).torna([(.1, 0), (.1, .05), (.115, .055), (.105, .11), (.06, .17), (.015, .2), (.002, .24)], '#e0a83a', 14, Matrix.Translation((0, 0, .14))); [p.sil(.028, .26, '#e2c190', x, y, 0, .024).kure(.03, '#e0a83a', x, y, .26, 8, 4, 1.2, True) for x in (-.15, .15) for y in (-.13, .13)]; p.kutu(.07, .02, .1, '#5aa3a0', 0, -.135).kutu(.04, .024, .07, '#4b3322', 0, -.137); [L.kutu(.018, .006, .05, '#ffc45e', x, -.133, .05) for x in (-.1, -.065, .065, .1)]
    elif id == 'kuz':
        [p.torna([(.17-i*.045, i*.075), (.155-i*.045, i*.075+.075)], ['#c79264', '#d3a877', '#e2c190'][i], 8) for i in range(3)]; [p.kutu(.022, .012, .022, '#d3a877', .15*cos(a), .15*sin(a), .075, a+pi/2) for a in [j/12*2*pi for j in range(12)]]; p.kure(.05, '#a5482f', 0, 0, .225, 9, 4, 1, True); [L.kutu(.02, .02, .03, '#ffc45e', .148*cos(a), .148*sin(a), .02, a) for a in (-1.2, -1.9, .2, 3)]
    elif id == 'kum':
        [(p.torna([(.075, 0), (.08, .05), (.05, .12), (.028, .2), (.03, .215)], '#b5583a', 10, Matrix.Translation((x, y, 0))), L.torna([(.026, .205), (.024, .214)], '#ffb040', 8, Matrix.Translation((x, y, 0))), L.kutu(.04, .01, .035, '#ff9a3c', x, y-.078, .01)) for x, y in ((0, 0), (.17, .05), (-.16, .04))]; [p.kure(.016, c, x, -.13, .016, 7, 4) for x, c in ((-.06, '#5fc0c0'), (-.02, '#e0a83a'), (.02, '#c8553d'), (.06, '#7a9fd0'))]
    elif id == 'saf':
        p.kutu(.05, .34, .16, '#c8735a', 0, 0, 0, pi/2).kutu(.07, .06, .12, bej, 0, 0).kutu(.36, .06, .016, bej, 0, 0, .16); [p.sil(.032, .22, '#b5593f', x, 0, 0, .028).torna([(.034, 0), (.04, .02), (.026, .05), (.004, .07)], bej, 8, Matrix.Translation((x, 0, .22))) for x in (-.17, .17)]; [p.torna([(.06, 0), (.002, .055)], c, 8, Matrix.Translation((x, -.12, .06))).sil(.003, .06, '#6b4a30', x, -.12) for x, c in ((-.1, '#e0b04a'), (.02, '#c8553d'), (.13, '#4f8f8a'))]; [p.torna([(.025, 0), (.002, .025)], c, 7, Matrix.Translation((x, -.19, 0))) for x, c in ((-.07, '#d2762a'), (-.01, '#c23a22'), (.05, '#e2b44a'))]
    elif id == 'bah':
        o = nesne('carkS', P(), k); q = P(); q.sil(.016, .07, '#5a3e29', 0, .035, 0, n=6, rx=pi/2); [q.kutu(.26, .008, .012, '#6b4a30', 0, y, -.006).v.__setitem__(slice(-8, None), [tuple(Matrix.Rotation(i*pi/4, 4, 'Y') @ Vector(v)) for v in q.v[-8:]]) for i in range(4) for y in (-.028, .028)]; [q.kutu(.012, .07, .035, '#8a6440', .125, 0, -.0175).v.__setitem__(slice(-8, None), [tuple(Matrix.Rotation(i*pi/5, 4, 'Y') @ Vector(v)) for v in q.v[-8:]]) for i in range(10)]; c = nesne('suCarki', q, k, (.2, -.1, .13)); don(c, 'dur', 1, 1, 144); p.kutu(.16, .15, .15, '#e2c190', .07, .02).kutu(.17, .16, .012, '#b98650', .07, .02, .15).kure(.055, '#5aa3a0', .07, .02, .16, 9, 4, 1, True).torna([(.12, .002), (.115, .008)], '#5fb8c0', 12, Matrix.Translation((.2, -.1, 0))); [p.kure(.02, '#5d8a3c', x, y, .016, 7, 4, .85) for x, y in ((-.05, -.13), (-.09, -.11), (-.07, -.16))]
    elif id == 'tuz':
        [p.torna([(r, 0), (r*.45, r*.5), (.004, r*.75)], '#f6f2ea', 9, Matrix.Translation((x, y, 0))) for x, y, r in ((-.19, .02, .075), (-.13, -.1, .055), (-.24, -.09, .045))]
        for i, (x, y, h) in enumerate(((.02, .03, .27), (.17, .1, .22))): p.torna([(.055, 0), (.04, h)], bej, 10, Matrix.Translation((x, y, 0))).torna([(.05, h), (.002, h+.06)], '#8f5236', 10, Matrix.Translation((x, y, 0))); pervane(k, x, y-.05, h, f'pervane{i}', .16)
    elif id == 'ard': p.kutu(.2, .12, .12, '#ead0a2', 0, .02).kutu(.21, .13, .012, '#c99a62', 0, .02, .12); [p.torna([(.05, 0), (.002, .05)], c, 6, Matrix.Translation((x, -.09, .065))).sil(.003, .065, '#6b4a30', x, -.09) for x, c in ((-.09, '#4f8f8a'), (.0, '#e0b04a'), (.09, '#c8553d'))]; p.torna([(.034, 0), (.028, .24), (.036, .245), (.036, .26)], '#e2c190', 9, Matrix.Translation((.13, .06, 0))); L.sil(.018, .035, '#ffc45e', .13, .06, .26); p.torna([(.032, .295), (.002, .33)], '#a5482f', 9, Matrix.Translation((.13, .06, 0)))
    elif id == 'kor':
        for i in range(4): w = .2-i*.04; p.kutu(w, w, .075, '#a87b4c', 0, 0, i*.1).torna([(w*.98, i*.1+.072), (w*.62, i*.1+.092), (w*.42, i*.1+.118)], '#4f7a4a', 4, Matrix.Rotation(pi/4, 4, 'Z')); [L.kutu(w*.18, .006, .035, '#ffc45e', a*w*.28, -w*.503, i*.1+.022) for a in (-1, 1)]
        p.torna([(.02, .4), (.012, .43), (.002, .5)], '#e0a83a', 6)
    elif id == 'kar':
        p.kutu(.26, .15, .012, '#7b5838', -.02, 0, .06); [p.sil(.008, .06, '#5d432d', x, y, n=4) for x in (-.13, .09) for y in (-.06, .06)]; p.kutu(.2, .12, .1, '#8f6640', -.02, 0, .07).cati(.22, .14, .1, '#6f7a42', -.02, 0, .17, 0, .03); q = P().torna([(.055, -.003), (.055, .003)], '#b8bcc0', 18, Matrix.Rotation(pi/2, 4, 'X')); [q.kutu(.012, .007, .014, '#9aa0a4', 0, 0, .05).v.__setitem__(slice(-8, None), [tuple(Matrix.Rotation(i*pi/6, 4, 'Y') @ Vector(v)) for v in q.v[-8:]]) for i in range(12)]; o = nesne('testere', q, k, (.14, -.09, .055)); don(o, 'dur', 1, 1, 48); [p.sil(.014, .16, '#a8794a', .14+.16*0+x, y+.08, z, rx=pi/2, n=7) for x, y, z in ((.06, 0, .014), (.09, 0, .014), (.12, 0, .014), (.075, 0, .038), (.105, 0, .038))]
    elif id == 'keh': p.torna([(.055, 0), (.035, .3), (.05, .305), (.05, .32)], '#c99a52', 9); L.sil(.024, .045, '#ffc45e', 0, 0, .32); p.torna([(.042, .365), (.002, .41)], '#7a4a2a', 9); [p.kure(.02, '#e8a030', x, y, .015, 6, 4) for x, y in ((.12, -.1), (.16, -.08), (.13, -.06))]; [p.sil(.013, .18, '#8a6440', -.1-.03*i, .02, .013+.0*i, rx=pi/2, n=6) for i in range(4)]
    elif id == 'mer':
        p.kutu(.28, .2, .14, '#f0e2cc').kutu(.3, .22, .014, '#d98d7a', 0, 0, .14); [p.sil(.008, .13, '#fbf4e4', x, -.115, 0, n=6) for x in (-.12, -.072, -.024, .024, .072, .12)]; p.kutu(.29, .05, .014, '#fbf4e4', 0, -.11, .13).torna([(.075, 0), (.075, .04), (.07, .07), (.045, .11), (.002, .13)], '#3f9a94', 12, Matrix.Translation((0, .01, .15))).torna([(.026, .13), (.022, .2), (.002, .26)], '#fbf4e4', 8, Matrix.Translation((0, .01, .14))); [L.kutu(.02, .006, .06, '#ffc45e', x, -.102, .03) for x in (-.096, -.048, 0, .048, .096)]
    elif id == 'sel': p.kutu(.26, .15, .15, '#ece0c8', 0, .02).cati(.27, .16, .1, '#8f3f2d', 0, .02, .15).kutu(.085, .085, .34, '#dcc7a2', .0, -.05).kutu(.1, .1, .014, '#6b4a30', 0, -.05, .34).torna([(.072, .354), (.002, .46)], '#3f6b68', 4, Matrix.Translation((0, -.05, 0)) @ Matrix.Rotation(pi/4, 4, 'Z')); L.torna([(.028, 0), (.028, .004)], '#fff0c0', 14, Matrix.Translation((0, -.0925, .285)) @ Matrix.Rotation(pi/2, 4, 'X')); o = nesne('ibre', P().kutu(.004, .003, .024, '#2b2320', 0, 0, 0), k, (0, -.098, .285)); don(o, 'dur', 1, 1, 240); [L.kutu(.02, .006, .04, '#ffc45e', x, -.057, .06) for x in (-.1, -.07, .07, .1)]
    elif id == 'gok':
        p.kutu(.28, .18, .12, '#847d78').cati(.29, .19, .1, '#4b4340', 0, 0, .12).cati(.29, .19, .1, '#eef3f6', 0, 0, .134, 0, .005); [p.torna([(.045, 0), (.03, h), (.037, h+.01), (.037, h+.025)], '#6b5048', 9, Matrix.Translation((x, .12, 0))) for x, h in ((-.1, .34), (.09, .4))]; L.kutu(.07, .008, .06, '#ff7a2c', 0, -.092, .005); L.torna([(.028, .36), (.026, .366)], '#ff8a3c', 8, Matrix.Translation((-.1, .12, 0))); L.torna([(.028, .42), (.026, .426)], '#ff8a3c', 8, Matrix.Translation((.09, .12, 0))); [p.kure(.022, '#5f656a', x, y, .012, 5, 3) for x, y in ((.17, -.1), (.2, -.07), (.19, -.12))]
        q = P().sil(.006, .1, '#6b4a30', 0, 0, 0, n=5, ry=-pi/2).kutu(.03, .03, .045, '#4a4e52', -.1, 0, -.025); o = nesne('cekic', q, k, (.13, -.13, .06)); canlandir(o, 'dur', lambda t: (0, .75*abs(sin(2*pi*t))**.6, 0), n=48, adim=2); p.kutu(.05, .04, .03, '#3a3e42', .03, -.13)
    elif id == 'ipe': p.torna([(.09, 0), (.08, .1), (.055, .11), (.045, .28), (.06, .285), (.06, .3)], '#aab4ba', 9); L.sil(.03, .05, '#ffe0a0', 0, 0, .3); p.torna([(.055, .35), (.002, .42)], '#eef3f6', 9); [p.torna([(r, 0), (r*.5, h*.7), (.002, h)], '#bfe0ec', 5, Matrix.Translation((x, y, 0))) for x, y, r, h in ((-.17, -.08, .035, .1), (-.21, -.04, .025, .07), (.18, -.09, .03, .08))]
    elif id == 'vad':
        p.torna([(.11, 0), (.11, .035), (.095, .035), (.095, .012)], '#d9bd8a', 14).torna([(.094, .02), (.001, .021)], '#5fb8c0', 14); [p.sil(.009, .13, '#8a6440', x, 0, 0, n=5) for x in (-.085, .085)]; p.cati(.24, .13, .07, '#c8553d', 0, 0, .13, 0, .01); q = P().sil(.012, .15, '#6b4a30', 0, .075, 0, n=7, rx=pi/2).kutu(.006, .05, .006, '#4b3322', 0, .09, -.003); o = nesne('cikrik', q, k, (0, 0, .11)); don(o, 'dur', 1, 1, 168); [p.kutu(.05, .07, .05, c, x, y, 0, a) for x, y, a, c in ((.17, .03, .3, '#e2c190'), (-.18, -.02, -.2, '#d3a877'))]
        [p.torna([(.055, 0), (.002, .05)], c, 8, Matrix.Translation((x, y, .055))).sil(.003, .055, '#6b4a30', x, y) for x, y, c in ((-.13, -.15, '#e0b04a'), (.02, -.17, '#4f8f8a'), (.15, -.13, '#8f2f4a'))]; L.sil(.012, .02, '#ffc45e', .085, 0, .1)
    elif id == 'cin':
        p.torna([(.06, 0), (.04, .05), (.034, .16), (.05, .22)], '#7a5636', 9); [p.torna([(.02, 0), (.01, .16)], '#7a5636', 6, Matrix.Translation((0, 0, .17)) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(.9, 4, 'Y')) for a in (0, 1.3, 2.6, 3.9, 5.1)]; [p.kure(r, c, x, y, z, 9, 5, .72) for x, y, z, r, c in ((0, 0, .36, .15, '#4f8a42'), (.13, .04, .31, .11, '#5b9a4a'), (-.12, .06, .3, .11, '#467d3c'), (-.05, -.12, .29, .1, '#5b9a4a'), (.08, -.1, .33, .09, '#4f8a42'), (0, .13, .32, .1, '#3f7440'))]
        p.torna([(.17, 0), (.17, .018), (.15, .02)], '#cbb68e', 14); [p.kutu(.05, .02, .02, '#8a6440', .13*cos(a), .13*sin(a), .02, a+pi/2) for a in (-.6, -1.4, -2.2, -3)]; [L.kure(.012, '#ffc45e', .1*cos(a), .1*sin(a), .2, 6, 4) for a in (.4, 1.7, 3, 4.2, 5.4)]
    elif id == 'dor':
        p.kutu(.3, .22, .1, '#8b949b').kutu(.31, .23, .012, '#eef3f6', 0, 0, .1); [p.kutu(.025, .025, .025, '#8b949b', x, y, .11) for x in (-.14, -.07, 0, .07, .14) for y in (-.105, .105)]
        for x, y, h in ((-.15, .1, .24), (.15, .1, .24), (-.15, -.1, .19), (.15, -.1, .19)): p.torna([(.042, 0), (.036, h), (.046, h+.005), (.046, h+.025)], '#9aa4ab', 9, Matrix.Translation((x, y, 0))).torna([(.05, h+.025), (.002, h+.1)], '#4d6a8f', 9, Matrix.Translation((x, y, 0)))
        p.kutu(.1, .1, .3, '#a4aeb5', 0, .02).cati(.115, .115, .09, '#4d6a8f', 0, .02, .3).kutu(.06, .02, .075, '#3d2c20', 0, -.108); [L.kutu(.016, .006, .034, '#ffc45e', x, -.032, z) for x in (-.025, .025) for z in (.17, .23)]; L.kutu(.08, .008, .02, '#ff9a4c', 0, -.114, .08)
    elif id == 'zey':
        p.torna([(.12, 0), (.12, .05), (.105, .055)], '#cdb58a', 14).torna([(.1, .05), (.02, .052)], '#a9b04a', 14); q = P().torna([(.062, -.02), (.062, .02)], '#b9b2a4', 14, Matrix.Translation((.055, 0, .06)) @ Matrix.Rotation(pi/2, 4, 'Y')).kutu(.2, .012, .012, '#6b4a30', .07, 0, .055).sil(.01, .1, '#6b4a30', 0, 0, 0, n=6); o = nesne('degirmen', q, k, (0, 0, .05)); don(o, 'dur', 2, 1, 144)
        [p.kutu(.012, .012, .19, '#8a6440', x, y) for x in (-.14, .14) for y in (-.12, .12)]; p.cati(.34, .29, .09, '#b5593f', 0, 0, .19, 0, .015); [p.torna([(.012, 0), (.022, .025), (.016, .05), (.009, .06)], '#b5583a', 8, Matrix.Translation((x, -.18, 0))) for x in (-.1, -.05, 0, .05, .1)]; L.sil(.012, .02, '#ffc45e', 0, -.12, .15)
def sehir(id, kit, ortam, liman):
    R = random.Random(id); k = nesne(id, None); p = P(); L = P(); simge(k, p, L, id, kit, ortam, R)
    halka = [(.33, 11), (.445, 14)]
    for r, n in halka:
        for i in range(n):
            a = i/n*2*pi+R.uniform(-.09, .09); q = r+R.uniform(-.02, .02); w = R.uniform(.07, .1); ev(p, L, kit, cos(a)*q, sin(a)*q, w, R.uniform(.06, .12)*(1.15 if r < .4 else .85), a+pi/2+R.uniform(-.25, .25), R)
    if kit in ('col', 'kar') and ortam != 'liman':   # sur
        n = 20; c = KIT[kit]['d'][1]
        for i in range(n):
            a = i/n*2*pi+pi/n
            if i in (4, 14): continue
            p.kutu(.168, .022, .065, c, .515*cos(a), .515*sin(a), 0, a+pi/2)
            if i % 4 == 0: p.sil(.03, .1, c, .515*cos(a+pi/n), .515*sin(a+pi/n), 0, .026, 7); p.torna([(.034, .1), (.002, .135)], KIT[kit]['c'][0], 7, Matrix.Translation((.515*cos(a+pi/n), .515*sin(a+pi/n), 0)))
    nesne('yapi', p, k); nesne('isikS', L, k); a = R.uniform(0, 6); bayrak(k, .2*cos(a), .2*sin(a), .33, 'flamaS', .1, .05, KIT[kit]['c'][0] if kit != 'kar' else '#c23a22'); q = P().sil(.004, .39, '#5a3e29', .2*cos(a), .2*sin(a), n=5); nesne('direk', q, k)
    if liman: iskele(k, R, .5)
    return k
def iskele(k, R, r, kac=3):
    p = P(); a = -pi/2
    for x in (-.12, .14):
        for i in range(5): p.kutu(.07, .055, .008, '#9a7048', x, -r-.02-i*.058, .06); p.sil(.006, .12, '#5d432d', x-.03, -r-.02-i*.058, -.055, n=4).sil(.006, .12, '#5d432d', x+.03, -r-.02-i*.058, -.055, n=4)
    nesne('iskele', p, k)
    for i in range(kac): q = P(); L = R.uniform(.13, .17); tekne(q, L, R.choice(['#3f7a86', '#c8553d', '#e0b04a', '#6d4429', '#4f8f6a'])); q.sil(.004, .16, '#5a3e29', .01, 0, .02, n=5); q.ek([(.012, 0, .06), (.012, 0, .175), (-.055, .01, .065)], [(0, 1, 2), (2, 1, 0)], R.choice(['#f3ead3', '#e8b8a0', '#d9e4d8'])); o = nesne(f'kayik{i}', q, k, ((-.225, .01, .25)[i % 3], -r-.12-.07*(i % 2), -.02)); o.rotation_euler = (0, 0, R.uniform(.9, 2.1)); b = o.rotation_euler.copy(); canlandir(o, 'dur', lambda t, b=b, i=i: (.13*sin(2*pi*t+i*2), .06*sin(2*pi*t+i), b.z), n=72, adim=6)
def kasaba(id, kit):
    R = random.Random(id+'k'); k = nesne(id, None); p = P(); L = P()
    for i in range(9): a = pi*(.02+i/8*.96); r = .27+.1*(i % 2); ev(p, L, {'fen': 'kar', 'akb': 'kar', 'dik': 'col', 'kuy': 'ilik'}.get(id, 'orman'), cos(a)*r, sin(a)*r-.06, R.uniform(.09, .115), R.uniform(.06, .08), a+pi/2+R.uniform(-.2, .2), R)
    for x, y in ((-.16, -.12), (.17, -.1)) if id != 'dik' else ():   # balık kurutma askıları
        for s in (-.06, .06): p.sil(.004, .085, '#6b4a30', x+s, y, n=4)
        p.kutu(.13, .005, .005, '#6b4a30', x, y, .08); [p.loft([(0, 0, .002, .004), (0, -.014, .004, .009), (0, -.03, .001, .003), (0, -.036, .002, .007)], '#b8c4cc', 5, Matrix.Translation((x-.045+j*.022, y, .08))) for j in range(5)]
    [p.kutu(.035, .03, .028, '#a87b4c', x, y, 0, a) for x, y, a in ((-.03, -.13, .3), (.02, -.15, -.2), (.0, -.13, .8))]
    if id == 'fen':
        [p.torna([(.075-i*.009, i*.09), (.075-(i+1)*.009, (i+1)*.09)], ['#f6f1e4', '#c8432f'][i % 2], 12, Matrix.Translation((.02, .07, 0))) for i in range(5)]; p.torna([(.05, .45), (.05, .462)], '#5d4a38', 12, Matrix.Translation((.02, .07, 0))).torna([(.04, .515), (.002, .56)], '#c8432f', 12, Matrix.Translation((.02, .07, 0))); L.sil(.024, .055, '#ffe0a0', .02, .07, .462); q = P(); [q.ek([(0, 0, 0), (s*.8, -.09, -.03), (s*.8, .09, -.03), (s*.8, .09, .05), (s*.8, -.09, .05)], [(0, 1, 2), (0, 2, 3), (0, 3, 4), (0, 4, 1)], '#ffe9b0') for s in (1, -1)]; o = nesne('huzme', q, k, (.02, .07, .49)); don(o, 'dur', 2, 1, 192)
    elif id == 'inc': p.kutu(.05, .05, .17, '#8f6640', 0, .08).cati(.07, .07, .05, '#6f7a42', 0, .08, .17); L.kutu(.02, .052, .03, '#ffc45e', 0, .08, .12)
    elif id == 'dik': p.torna([(.05, 0), (.05, .04), (.04, .04), (.04, .01)], '#d9bd8a', 12).torna([(.039, .022), (.001, .023)], '#5fb8c0', 12); [p.sil(.006, .11, '#8a6440', x, 0, 0, n=5) for x in (-.045, .045)]; p.kutu(.11, .008, .008, '#6b4a30', 0, 0, .11); [p.torna([(.045, 0), (.002, .045)], c, 8, Matrix.Translation((x, y, .05))).sil(.003, .05, '#6b4a30', x, y) for x, y, c in ((-.14, -.12, '#c8553d'), (.14, -.1, '#e0b04a'))]; L.sil(.01, .016, '#ffc45e', .045, 0, .085)
    elif id == 'akb': p.kure(.085, '#e8f2f6', 0, .07, 0, 10, 4, .85, True).kutu(.05, .07, .045, '#dbe9ef', 0, 0, 0).kutu(.026, .006, .032, '#3a4a55', 0, -.036); p.kure(.055, '#e8f2f6', .13, .03, 0, 9, 4, .85, True); [p.torna([(r, 0), (r*.5, h*.7), (.002, h)], '#bfe0ec', 5, Matrix.Translation((x, y, 0))) for x, y, r, h in ((-.15, .03, .03, .1), (-.19, .05, .02, .06))]; L.kutu(.02, .006, .02, '#ffc45e', 0, -.038, .012)
    elif id == 'kuy': p.kutu(.11, .08, .08, '#ece0c8', 0, .07).cati(.12, .09, .06, '#8f3f2d', 0, .07, .08).kutu(.045, .045, .17, '#dcc7a2', .06, .05).torna([(.04, .17), (.002, .23)], '#3f6b68', 4, Matrix.Translation((.06, .05, 0)) @ Matrix.Rotation(pi/4, 4, 'Z')); L.kutu(.018, .006, .03, '#ffc45e', .06, .026, .12); L.kutu(.018, .006, .03, '#ffc45e', -.02, .029, .03)
    else: p.kutu(.13, .1, .09, '#7b5838', 0, .08, .05).cati(.15, .12, .1, '#5d6a3c', 0, .08, .14); L.kutu(.03, .006, .03, '#e06a4a', -.03, .028, .08); L.kutu(.03, .006, .03, '#e06a4a', .03, .028, .08)
    nesne('yapi', p, k); nesne('isikS', L, k)
    if id != 'dik': iskele(k, R, .22, 3)
    return k
def mahalle(kit, i):
    """Tek ev. Oyun bunları şehrin altıgenlerine düzensiz serper."""
    R = random.Random(f'{kit}{i}'); k = nesne(f'ev_{kit}{i}', None); p = P(); L = P(); w = [.1, .13, .115][i]; ev(p, L, kit, 0, 0, w, [.075, .07, .12][i], 0, R)
    if i == 1: ev(p, L, kit, w*.72, w*.3, w*.7, .055, pi/2, R)
    p.v += L.v if 0 else []; n = len(p.v); p.v += L.v; p.f += [tuple(j+n for j in f) for f in L.f]; p.c += L.c; nesne('evler', p, k); return k
SEHIR = [('nal', 'col', 'borsa', 0), ('kuz', 'col', 'atolye', 0), ('ard', 'col', 'liman', 1), ('kum', 'col', 'atolye', 0), ('tuz', 'col', 'liman', 1), ('kor', 'orman', 'pazar', 0), ('kar', 'orman', 'atolye', 0), ('sel', 'ilik', 'borsa', 1), ('gok', 'kar', 'atolye', 0), ('ipe', 'kar', 'liman', 1), ('saf', 'col', 'pazar', 1), ('bah', 'col', 'atolye', 0), ('keh', 'orman', 'liman', 1), ('mer', 'orman', 'borsa', 1), ('vad', 'col', 'pazar', 0), ('cin', 'orman', 'borsa', 0), ('dor', 'kar', 'atolye', 0), ('zey', 'col', 'liman', 1)]
URET = {**{f.__name__ if f.__name__ != 'okuzA' else 'okuz': f for f in (araba, deve, ulak, okuzA, balon, gemi, merkez, palmiye, tropik, cam, yesilcam, kaktus)}, **{s[0]: (lambda s=s: sehir(*s)) for s in SEHIR}, **{i: (lambda i=i, k=k: kasaba(i, k)) for i, k in (('inc', 'ilik'), ('fen', 'kar'), ('sis', 'orman'), ('dik', 'col'), ('yos', 'orman'), ('akb', 'kar'), ('kuy', 'ilik'))}, **{f'ev_{k}{i}': (lambda i=i, k=k: mahalle(k, i)) for k in ('col', 'orman', 'ilik', 'kar') for i in range(3)}}
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 24
MAT = bpy.data.materials.new('Nal'); MAT.use_nodes = True; nt = MAT.node_tree; cn = nt.nodes.new('ShaderNodeVertexColor'); cn.layer_name = 'Col'; bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); nt.links.new(cn.outputs['Color'], bs.inputs['Base Color'])
top = 0
for sira, (ad, f) in enumerate(URET.items()):
    SAHNE = bpy.data.collections.new(ad); bpy.context.scene.collection.children.link(SAHNE); kok = f(); bpy.context.view_layer.update()
    for o in bpy.context.scene.objects: o.select_set(False)
    for o in SAHNE.objects: o.select_set(True)
    yol = os.path.join(CIKIS, ad+'.glb'); bpy.ops.export_scene.gltf(filepath=yol, export_format='GLB', use_selection=True, export_normals=False, export_texcoords=False, export_vertex_color='ACTIVE', export_animation_mode='NLA_TRACKS', export_materials='EXPORT', export_yup=True, export_optimize_animation_size=True, export_apply=False)
    n = sum(len(p.vertices)-2 for o in SAHNE.objects if o.type == 'MESH' for p in o.data.polygons); b = os.path.getsize(yol); top += b; print('MODEL', ad, 'ucgen', n, 'KB', b//1024, flush=True)
    kok.location = ((sira % 8)*1.6, -(sira//8)*1.6, 0)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(KOK, 'blender/nal-ve-ruzgar.blend'), compress=True); print('TOPLAM KB', top//1024)
