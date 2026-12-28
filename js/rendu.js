// Rendu de cinéma : lumière prise dans la photo du lieu, herbe en relief, profondeur de champ, halo lumineux et étalonnage.
// Chaque effet s'enlève tout seul si l'appareil ralentit ; sans lui, la scène s'affiche comme avant.
window.Rendu = (() => {
// t : teinte des ombres ; l : teinte des lumières ; c : contraste ; s : saturation ; e : lumière du lieu ; h : part de lumière diffuse gardée ; k : part du soleil gardée ; b : hauteur d'herbe ; g : clarté de l'herbe ; n : part de blanc ajoutée aux projecteurs ; f : flou du fond
const LOOK = {
  collines: { t: [.96, 1.0, 1.05], l: [1.05, .995, .93], c: 0.12, s: 1.12, e: 1.16, h: 0.36, k: 0.97, v: [.30, .42, .10, 1], b: .95, g: 1.12, f: 1 },
  couchant: { t: [.98, .98, 1.04], l: [1.05, 1.0, .94], c: 0.10, s: .92, e: 1.16, h: 0.50, k: 1.10, n: .85, v: [.17, .20, .085, .9], b: .8, g: 1.7, f: 1 },
  nuit: { t: [.92, .98, 1.12], l: [1.03, 1.0, .96], c: .12, s: .86, e: 1.45, h: .95, k: 2.0, n: .2, m: 2.0, v: [.10, .165, .16, .85], b: .75, g: 1.35, f: .9 },
  plage: { t: [.97, 1.0, 1.05], l: [1.05, 1.0, .95], c: 0.11, s: 1.08, e: 1.16, h: 0.38, k: 0.88, b: 0, g: 1, f: 1 },
  prairie: { t: [.97, 1.01, 1.03], l: [1.05, 1.0, .93], c: 0.11, s: 1.12, e: 0.76, h: 0.31, k: 0.81, v: [.32, .44, .11, 1], b: 1, g: 1.0, f: 1 },
  champ: { t: [.98, .98, 1.06], l: [1.05, 1.0, .93], c: 0.11, s: 1.06, e: 1.22, h: 0.38, k: 0.88, v: [.36, .42, .13, .95], b: 1.05, g: 1.15, f: 1 },
  salle: { t: [.98, .99, 1.05], l: [1.0, .985, .96], c: .2, s: 1.06, e: 1, h: 1, k: 1, b: 0, g: 1, f: .35 },
};
const ECRAN = 'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const lire = () => { try { return sessionStorage['sante-rendu']; } catch {} };
const NM = 80000, NB = 30000, RAY = 34;

function brancher(T, st, dec, PANO, ordi) {
  const r = st.r, gl = r.getContext(), A = { q: +(lire() ?? (ordi ? 3 : 2)), on: true }, NT = A.q > 2 ? NM : NB, piece0 = st.sc.environment;
  if (!r.capabilities.isWebGL2 && r.capabilities.isWebGL2 !== undefined) return null;
  const TO = st.key.shadow.mapSize.clone(); if (A.q > 2) { st.key.shadow.mapSize.set(4096, 4096); st.key.shadow.map?.dispose(); st.key.shadow.map = null; }
  // ---------- lumière du lieu ----------
  const BLANC = new T.Color('#fff4ea'), pm = new T.PMREMGenerator(r), es = new T.Scene(), em = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, toneMapped: false, uniforms: { ...dec.p }, vertexShader: 'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 w;${PANO}\nvoid main(){vec3 k=pow(max(pano(w),0.),vec3(2.2));float l=max(k.r,max(k.g,k.b));gl_FragColor=vec4(k*(1.+5.*smoothstep(.55,1.,l)),1.);}` });
  es.add(new T.Mesh(new T.SphereGeometry(50, 48, 32), em));
  let env = null, envDe = '', u0 = 0;
  function lumiere() {
    if (dec.salle) { if (st.sc.environment !== piece0) { st.sc.environment = piece0; st.sc.environmentRotation.set(0, 0, 0); } return; }
    if (dec.cible && dec.p.pB.value.image && envDe !== dec.nom) { const p = dec.p.path.value, k = dec.p.pOk.value; dec.p.path.value = 0; dec.p.pOk.value = 1; const n = pm.fromScene(es, 0, 1, 100); dec.p.path.value = p; dec.p.pOk.value = k; env?.dispose(); env = n; envDe = dec.nom; u0 = dec.p.pU.value; }
    if (env && envDe === dec.nom) { if (st.sc.environment !== env.texture) st.sc.environment = env.texture; st.sc.environmentRotation.y = 2 * Math.PI * (dec.p.pU.value - u0); } else if (st.sc.environment !== piece0) st.sc.environment = piece0;
  }
  // ---------- herbe ----------
  let herbe = null; const hU = { uB: { value: 1 }, uT: { value: 0 }, uMv: { value: 0 }, uG: { value: 1 } };
  function semer() {
    const g = new T.InstancedBufferGeometry(), P = [], I = [], a = new Float32Array(NT * 4), TF = 4, H = [0, .55, 1], W = [1, .7, 0]; let s = 7; const al = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let q = 0; q < TF; q++) { H.forEach((h, i) => { if (i < 2) P.push(-W[i], h, q, W[i], h, q); else P.push(0, h, q); }); I.push(...[0, 1, 2, 1, 3, 2, 2, 3, 4].map((k) => k + 5 * q)); }
    for (let i = 0; i < NT; i++) { const t = al() * 2 * Math.PI, d = RAY * Math.pow(al(), .62); a.set([Math.cos(t) * d, Math.sin(t) * d, al(), al()], i * 4); }
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P.map((_, i) => +(i % 3 === 1)), 3)); g.setIndex(I); g.setAttribute('ia', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = NT;
    const m = new T.MeshLambertMaterial({ side: T.DoubleSide, fog: false });
    m.onBeforeCompile = (S) => { Object.assign(S.uniforms, dec.p, dec.om, hU);
      S.vertexShader = S.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 ia;uniform float uB,uT,uMv,uG;uniform vec4 oM;varying vec3 vK;varying float vH;${PANO}`).replace('#include <begin_vertex>', `
float RR=${RAY.toFixed(1)};float qq=position.z,zz=fract(ia.z+qq*.317),ww=fract(ia.w+qq*.447);vec2 ra=ia.xy+(qq<.5?vec2(0.):vec2(cos(qq*2.1+ia.w*40.),sin(qq*2.1+ia.w*40.))*(.12+.10*qq)*(1.+length(ia.xy)*.06));if(path>.5)ra.x=mod(ra.x-uMv+RR,2.*RR)-RR;
float d0=length(ra),x1=fract(zz*17.3),x2=fract(ww*31.7);
float hh=uB*mix(path>.5?.42:.62,path>.5?1.15:.95,smoothstep(5.,17.,d0))*(.45+.75*zz)*smoothstep(RR,RR*.5,d0+(x2-.5)*9.);
if(oM.z>0.){vec2 e=max(abs(ra-oM.xy)-oM.zw-mix(.06,.25,step(.5,path)),0.);hh*=smoothstep(-.01,.35,length(e))*step(.0001,length(e));}
float an=ww*6.2831853,ve=sin(uT*1.1+ra.x*.23+ra.y*.31)*.5+sin(uT*2.3+ra.x*.7-ra.y*.4)*.22;
vec2 di=vec2(cos(an),sin(an));float po=position.y*position.y,wi=mix(.016,.034,x1)*(1.+d0*.075);
vec3 transformed=vec3(ra.x,-.16,ra.y)+vec3(-di.y,0.,di.x)*position.x*wi+vec3(di.x,0.,di.y)*po*hh*(.35+.5*x2)+vec3(.8,0.,.4)*po*hh*ve*.16+vec3(0.,position.y*hh,0.);
if(hh<.03)transformed=vec3(0.,-50.,0.);
vK=gazon(ra,sol(ra),1.)*mix(vec3(.80,.86,.80),vec3(1.22,1.14,1.06),x1)*mix(uG,1.,smoothstep(16.,30.,d0));vH=position.y;`);
      S.fragmentShader = S.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vK;varying float vH;uniform float oF;uniform vec3 oT;').replace('void main() {', '#include <shadowmask_pars_fragment>\nvoid main() {')
        .replace('#include <dithering_fragment>', 'vec3 om=mix(oT,vec3(1.),mix(1.,getShadowMask(),oF*.9));gl_FragColor=vec4(vK*mix(.45,1.42,vH*vH*.55+vH*.45)*om,1.);'); };
    herbe = new T.Mesh(g, m); herbe.frustumCulled = false; herbe.receiveShadow = true; herbe.name = 'herbe'; st.sc.add(herbe);
  }
  // ---------- image finale ----------
  const cible = (o = {}) => new T.WebGLRenderTarget(4, 4, { depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false, ...o });
  const S0 = cible({ depthBuffer: true, samples: A.q > 2 ? Math.min(8, r.capabilities.maxSamples || 4) : 4 }), SK = cible(), S1 = cible(), S2 = cible(), G1 = cible(), G2 = cible(), O1 = cible(), O2 = cible(); S0.isXRRenderTarget = true; S0.texture.colorSpace = T.SRGBColorSpace; S0.texture.internalFormat = 'RGBA8'; S0.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), tri = new T.BufferGeometry(); tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const LIN = 'uniform highp sampler2D tD;uniform vec2 nf;uniform vec3 uF;float cz(vec2 p){float d=texture2D(tD,p).r,z=nf.x*nf.y/(nf.y-d*(nf.y-nf.x));return smoothstep(uF.x+uF.y*.12,uF.x+uF.y*1.5,z);}';
  const com = { tC: { value: S0.texture }, tD: { value: S0.depthTexture }, nf: { value: new T.Vector2(1, 200) }, uF: { value: new T.Vector3(40, 40, 1) }, px: { value: new T.Vector2() } };
  const pas = (u, f) => { const m = new T.Mesh(tri, new T.ShaderMaterial({ uniforms: u, vertexShader: ECRAN, fragmentShader: 'varying vec2 v;' + f, depthTest: false, depthWrite: false, toneMapped: false })); m.frustumCulled = false; const s = new T.Scene(); s.add(m); return { s, u, m }; };
  // le ciel est dessiné à part : les contours du personnage se fondent sur un fond déjà flou, sans liseré
  com.tK = { value: SK.texture }; const reduire = pas({ ...com }, `uniform sampler2D tC,tK;uniform vec2 px;${LIN}void main(){vec3 c=vec3(0.),f=texture2D(tK,v).rgb;float w=0.;for(int i=0;i<4;i++){vec2 q=v+px*vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5);vec4 t=texture2D(tC,q);float k=cz(q);if(texture2D(tD,q).r>.99999)k*=1.-t.a;k+=.0005;c+=(t.rgb+f*(1.-t.a))*k;w+=k;}gl_FragColor=vec4(c/w,w/4.);}`);
  const flouter = pas({ tS: { value: S1.texture }, ray: { value: new T.Vector2() }, }, `uniform sampler2D tS;uniform vec2 ray;void main(){vec4 c=texture2D(tS,v);float w=c.a+.0005;vec3 s=c.rgb*w;for(int i=1;i<30;i++){float f=float(i),r=sqrt(f/30.),t=f*2.3999632;vec4 k=texture2D(tS,v+vec2(cos(t),sin(t))*r*ray);float l=max(k.r,max(k.g,k.b)),q=(k.a+.0005)*(1.+2.*smoothstep(.75,1.,l));s+=k.rgb*q;w+=q;}gl_FragColor=vec4(s/w,c.a);}`);
  const eclat = pas({ tC: com.tC }, 'uniform sampler2D tC;void main(){vec3 c=texture2D(tC,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.74,1.,l),1.);}');
  const gauss = pas({ tS: { value: null }, dir: { value: new T.Vector2() } }, 'uniform sampler2D tS;uniform vec2 dir;void main(){vec3 s=texture2D(tS,v).rgb*.1964;s+=(texture2D(tS,v+dir*1.41).rgb+texture2D(tS,v-dir*1.41).rgb)*.2969;s+=(texture2D(tS,v+dir*3.29).rgb+texture2D(tS,v-dir*3.29).rgb)*.0945;s+=(texture2D(tS,v+dir*5.2).rgb+texture2D(tS,v-dir*5.2).rgb)*.0104;gl_FragColor=vec4(s,1.);}');
  // ombres de contact : ce qui est tout près d'une autre surface reçoit moins de ciel (mains sur la peau, plis, pieds sur le tapis)
  const POS = 'uniform highp sampler2D tD;uniform vec2 nf,px;uniform vec4 pr;vec2 sn(vec2 p){return (floor(p/px)+.5)*px;}float zl(vec2 p){float d=texture2D(tD,p).r;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}vec3 P(vec2 p){p=sn(p);float z=zl(p);return vec3((p*2.-1.+pr.zw)*pr.xy*z,-z);}';
  com.pr = { value: new T.Vector4() }; const creux = pas({ ...com }, `${POS}void main(){float d0=texture2D(tD,v).r;if(d0>.99999){gl_FragColor=vec4(1.);return;}vec2 h=vec2(px.x*2.,0.),y=vec2(0.,px.y*2.);vec3 c=P(v),a=P(v+h)-c,b=c-P(v-h),e=P(v+y)-c,f=c-P(v-y);vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(e.z)<abs(f.z)?e:f));
const float R=1.5;vec2 k=R*.5/(pr.xy*-c.z);vec2 g=mod(floor(gl_FragCoord.xy),4.);float t0=(g.x*4.+g.y+.5)/16.,o=0.;t0=fract(t0*7.);for(int i=0;i<24;i++){float u=(float(i)+t0)/24.,t=float(i)*2.3999632+t0*6.2831853;vec3 q=P(v+vec2(cos(t),sin(t))*k*u)-c;float l=length(q);o+=max(0.,dot(n,q)/max(l,1e-3)-.12)*(1.-smoothstep(R*.35,R,l))*smoothstep(.0,.06,l);}
gl_FragColor=vec4(vec3(clamp(1.-o/24.*2.6,0.,1.)),1.);}`);
  const lisser = pas({ ...com, tO: { value: O1.texture }, po: { value: new T.Vector2() } }, `${POS}uniform sampler2D tO;uniform vec2 po;void main(){float z=zl(sn(v)),s=0.,w=0.;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++){vec2 p=v+(vec2(float(i),float(j))+.5)*po;float q=exp(-abs(zl(sn(p))-z)*5.);s+=texture2D(tO,p).r*q;w+=q;}gl_FragColor=vec4(vec3(w>1e-4?s/w:1.),1.);}`);
  const fin = pas({ ...com, tO: { value: O2.texture }, fO: { value: 0 }, tB: { value: S2.texture }, tG: { value: G1.texture }, cT: { value: new T.Vector3() }, cL: { value: new T.Vector3() }, cs: { value: new T.Vector4() }, uT: hU.uT }, `uniform sampler2D tC,tB,tG,tO;uniform float fO;uniform vec2 px;uniform vec3 cT,cL;uniform vec4 cs;uniform float uT;${LIN}
void main(){vec4 q=texture2D(tC,v);if(fO>0.)q.rgb*=pow(vec3(mix(1.,texture2D(tO,v).r,fO)),vec3(.88,1.04,1.08));vec3 B=texture2D(tB,v).rgb,c=q.a<.004?B:q.rgb+(1.-q.a)*B;float k=texture2D(tD,v).r>.99999?0.:min(cz(v),min(min(cz(v+vec2(px.x,0.)),cz(v-vec2(px.x,0.))),min(cz(v+vec2(0.,px.y)),cz(v-vec2(0.,px.y)))));
c=mix(c,B,smoothstep(.02,.35,k)*uF.z);vec3 g=texture2D(tG,v).rgb*cs.z;c=1.-(1.-c)*(1.-clamp(g,0.,1.));
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,cs.y);c=mix(c,c*c*(3.-2.*c),cs.x);c*=mix(cT,cL,smoothstep(.08,.8,l));
vec2 e=(v-.5)*vec2(1.,.9);c*=1.-cs.w*smoothstep(.18,.62,dot(e,e)*1.6);
c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.011;gl_FragColor=vec4(c,1.);}`);
  const ciel = new T.Scene(); Object.assign(dec.hal.material, { blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor });
  const passe = (p, t) => { r.setRenderTarget(t); r.render(p.s, cam); };
  let dw = 0, dh = 0, dessine = r.render.bind(r); const v2 = new T.Vector2();
  function dessiner(D) {
    r.getDrawingBufferSize(v2); const w = v2.x, h = v2.y, L = LOOK[dec.salle ? 'salle' : dec.nom] || LOOK.collines;
    if (w !== dw || h !== dh) { dw = w; dh = h; S0.setSize(w, h); const a = Math.max(2, w >> 1), b = Math.max(2, h >> 1); SK.setSize(a, b); S1.setSize(a, b); S2.setSize(a, b); G1.setSize(Math.max(2, w >> 3), Math.max(2, h >> 3)); G2.setSize(Math.max(2, w >> 3), Math.max(2, h >> 3)); if (A.q > 2) { O1.setSize(a, b); O2.setSize(a, b); lisser.u.po.value.set(1 / a, 1 / b); } com.px.value.set(1 / w, 1 / h); }
    const ac = r.shadowMap.autoUpdate; const fond = st.sc.background, ext = !dec.salle;
    if (ext) { dec.sky.parent !== ciel && ciel.add(dec.sky); st.sc.background = null; r.setClearColor(0, 0); r.setRenderTarget(SK); r.clear(); dessine(ciel, st.cam); }
    r.shadowMap.autoUpdate = ac; r.setRenderTarget(S0); r.clear(); dessine(st.sc, st.cam); st.sc.background = fond; if (ext) st.sc.add(dec.sky);
    com.nf.value.set(st.cam.near, st.cam.far); com.uF.value.set(D, dec.salle ? 30 : 46, L.f); r.shadowMap.autoUpdate = false; fin.u.fO.value = 0; if (A.q > 2) { const m = st.cam.projectionMatrix.elements; com.pr.value.set(1 / m[0], 1 / m[5], m[8], m[9]); passe(creux, O1); passe(lisser, O2); fin.u.fO.value = .85; } passe(reduire, S1); flouter.u.ray.value.set(h * .0085 / w, .0085).multiplyScalar(L.f); passe(flouter, S2);
    passe(eclat, G1); for (const e of [1, 2.2]) { gauss.u.tS.value = G1.texture; gauss.u.dir.value.set(8 * e / w, 0); passe(gauss, G2); gauss.u.tS.value = G2.texture; gauss.u.dir.value.set(0, 8 * e / h); passe(gauss, G1); }
    fin.u.cT.value.set(...L.t); fin.u.cL.value.set(...L.l); fin.u.cs.value.set(L.c, L.s, dec.nom === 'nuit' || dec.salle ? .5 : .32, .22); passe(fin, null); r.shadowMap.autoUpdate = ac;
  }
  return Object.assign(A, {
    // réglages de lumière propres au lieu, après ceux du thème
    ambiance(a) { const L = LOOK[a.lieu]; if (dec.salle || !L) return; st.sc.environmentIntensity = L.e; st.key.intensity = a.ki * L.k; if (L.m) st.rim.intensity = a.ri * L.m; if (L.n) for (const o of [st.key, st.rim]) o.color.lerp(BLANC, L.n); st.sc.traverse((o) => { if (o.isHemisphereLight) { o.intensity = a.amb * L.h; if (L.n) o.color.lerp(BLANC, L.n); } }); },
    // appareil trop lent : moins d'herbe, puis rendu simple. Le choix tient jusqu'à la fermeture
    moins() { if (!A.on || A.q < 1) return false; A.q--; if (A.q === 2) { const m = st.key.shadow; m.mapSize.copy(TO); m.map?.dispose(); m.map = null; S0.dispose(); S0.samples = 4; } try { sessionStorage['sante-rendu'] = A.q; } catch {} if (herbe && A.q < 1) herbe.visible = false; return true; },
    // une image ; D : distance du personnage. Renvoie faux si la scène doit se dessiner simplement
    image(D, t, mv) {
      lumiere(); { const v = !dec.salle && A.q > 0 && LOOK[dec.nom]?.v; dec.om.uL.value.set(...(v || [0, 0, 0, 0])); } const b = !dec.salle && LOOK[dec.nom]?.b || 0; if (b && !herbe && A.q > 0 && dec.cible) semer();
      if (herbe) { herbe.visible = b > 0 && A.q > 0 && dec.p.pOk.value > 0; herbe.geometry.instanceCount = A.q > 2 ? NT : A.q > 1 ? NB : NB >> 1; hU.uB.value = b;  hU.uG.value = LOOK[dec.nom]?.g || 1; hU.uT.value = t; hU.uMv.value = mv; }
      if (!A.on || A.q < 1) { if (dec.sky.parent !== st.sc) st.sc.add(dec.sky); return false; } try { dessiner(D); return true; } catch (e) { console.warn('rendu simple', e.message); A.on = false; r.setRenderTarget(null); st.sc.add(dec.sky); st.sc.background = st.bg; return false; }
    },
  });
}
return { brancher, LOOK };
})();
