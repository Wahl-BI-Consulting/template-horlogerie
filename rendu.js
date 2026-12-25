// Rendu de la montre : un seul contexte WebGL2 dessine toutes les scènes, recopiées dans les toiles de la page.
// Le métal reflète un studio de panneaux lumineux calculé dans le shader ; deux cartes d'ombre posent les pièces les unes sur les autres.
import { ident, mul, place, suite, tourX, tourY, tourZ } from "./geometrie.js";

const SOMMET = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n;
uniform mat4 M,V; uniform float torsion; out vec3 P,N,L;
void main(){ vec3 q=p; if(torsion!=0.){float a=torsion*(1.-smoothstep(.08,.98,length(p.xy)/3.1)),c=cos(a),s=sin(a);q.xy=mat2(c,s,-s,c)*q.xy;}
 L=q; vec4 w=M*vec4(q,1.); P=w.xyz; N=mat3(M)*n; gl_Position=V*w; }`;

const TEINTE = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 P,N,L; out vec4 sortie;
uniform mat4 M,S1,S2; uniform vec3 oeil; uniform vec4 C,Q; uniform vec4 D; uniform mat3 E; uniform vec4 foyer,voile; uniform float feu,encre,ident_,burin; uniform int leger;
uniform sampler2D T; uniform sampler2DShadow o1,o2; uniform sampler2D z1,z2;
const float PI=3.14159265;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+3.7));}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
// Panneau lumineux : centre, largeur et hauteur vus de la montre, bord adouci selon la rugosité
float panneau(vec3 d,vec3 c,vec2 t,float s){c=normalize(c);float k=dot(d,c);if(k<.02)return 0.;vec3 u=normalize(cross(vec3(0,1,0),c)),v=cross(c,u);vec2 q=abs(vec2(dot(d,u),dot(d,v))/k)-t;vec2 e=1.-smoothstep(-s,s,q);return e.x*e.y;}
float plein=0.;
vec3 studio(vec3 d,float r,float cle){ d=E*d; float s=.025+r*.75;
 vec3 c=mix(vec3(.008,.01,.017),vec3(.15,.17,.215),smoothstep(-.55,1.05,d.y+d.z*.2+d.x*.15));
 c+=vec3(.97,.985,1.04)*6.4*cle*(.62+.5*smoothstep(.2,.95,d.y))*panneau(d,vec3(-.5,.62,.6),vec2(.62,.3),s)/(1.+r*1.6);
 c+=vec3(1.,.99,.97)*3.4*panneau(d,vec3(.95,.12,.42),vec2(.11,.95),s)/(1.+r*1.6);
 c+=vec3(.9,.95,1.06)*2.4*panneau(d,vec3(.72,.5,-.5),vec2(.5,.1),s)/(1.+r);
 c+=vec3(.85,.92,1.1)*1.5*panneau(d,vec3(-.98,-.3,.12),vec2(.12,.8),s)/(1.+r);
 c+=vec3(.95,.98,1.03)*.7*plein*panneau(d,vec3(.28,.2,1.),vec2(.34,.5),s+.16);
 c+=vec3(.9,.95,1.05)*1.*panneau(d,vec3(.1,-.9,.42),vec2(1.,.14),s)/(1.+r);
 return c*feu; }
vec2 vogel(int i,int n,float j){float a=float(i)*2.39996+j,r=sqrt((float(i)+.5)/float(n));return r*vec2(cos(a),sin(a));}
float ombre(sampler2DShadow s,sampler2D z,mat4 S,float pen,float mini,float maxi,vec3 n){
 vec4 c=S*vec4(P+n*.05,1.);vec3 q=c.xyz*.5+.5;if(any(greaterThan(abs(q-.5),vec3(.499))))return 1.;
 float j=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),b=0.,k=0.,v=0.;
 int A=leger>0?6:10,B=leger>0?8:20;
 for(int i=0;i<A;i++){float h=textureLod(z,q.xy+vogel(i,A,j)*maxi,0.).r;if(h<q.z-.0004){b+=h;k+=1.;}}
 if(k<.5)return 1.; float r=clamp((q.z-b/k)*pen,mini,maxi);
 for(int i=0;i<B;i++)v+=texture(s,vec3(q.xy+vogel(i,B,j)*r,q.z-.0003)); return v/float(B); }
float trait(float u,float s,float t){float a=fwidth(u);return clamp((t*.5*s-abs(fract(u/s+.5)-.5)*s)/a+.5,0.,1.);}
// Taille-douce : des tailles espacées régulièrement à l'écran, plus larges là où la lumière est forte
float tailles(float u,float t,float px){float w=fwidth(u)*px,k=exp2(floor(log2(w))),f=fract(log2(w));return max(trait(u,2.*k,t*mix(1.,.92,f)),trait(u+k,2.*k,t*(1.-f)));}
// Mers de la Lune vues de l'hémisphère nord : centre et demi-axes sur un disque de rayon 1
const vec4 MERS[11]=vec4[11](vec4(-.23,.54,.33,.3),vec4(.265,.47,.19,.18),vec4(.5,.15,.26,.2),vec4(.82,.29,.08,.12),vec4(.76,-.13,.13,.2),vec4(.55,-.26,.1,.1),vec4(-.76,.24,.17,.45),vec4(-.575,-.4,.11,.12),vec4(-.29,-.34,.24,.17),vec4(-.5,.1,.24,.17),vec4(.02,.83,.36,.05));
void main(){
 vec3 n=normalize(N),v=normalize(oeil-P),l=L;if(dot(n,v)<0.)n=-n; int motif=int(Q.z+.5); float r=Q.x,metal=Q.y,k=Q.w; vec3 base=C.rgb;plein=metal;
 if(ident_>0.){sortie=vec4(ident_/255.,0.,0.,1.);return;}
 mat3 R=mat3(M); vec2 g=l.xy; float ro=length(g); vec3 t=vec3(0.); float grain=1.,etal=0.;
 vec3 nl=normalize(transpose(R)*n);
 if(motif==1){t=vec3(-g.y,g.x,0.);float f=ro*9.;grain=.9+.2*mix(bruit(vec2(f,atan(g.y,g.x)*3.)),.5,smoothstep(.3,1.2,fwidth(f)));etal=.3;}
 if(motif==2){t=vec3(g,0.);float a=atan(g.y,g.x)*k,f=a*60.;grain=.94+.12*mix(bruit(vec2(f,ro*.4)),.5,smoothstep(.3,1.2,fwidth(f)));etal=.42;}
 if(motif==3){t=vec3(cos(k),sin(k),0.);if(abs(nl.z)<.5)t=vec3(-nl.y,nl.x,0.);float f=dot(l,abs(nl.z)<.5?vec3(0,0,1):vec3(-sin(k),cos(k),0.))*11.;grain=.88+.24*mix(bruit(vec2(f,dot(l,t)*.35)),.5,smoothstep(.3,1.2,fwidth(f)));etal=.26;}
 if(motif==4&&nl.z>.9){vec2 u=vec2(cos(k),sin(k));float w=dot(g,u)/1.75,f=fract(w)-.5;nl=normalize(vec3(u*f*.5,1.));t=vec3(-u.y,u.x,0.)+vec3(u,0.)*f*1.6;n=normalize(R*nl);etal=.2;grain=.92+.16*bruit(vec2(dot(g,t.xy)*7.,w*3.));}
 if(motif==5&&nl.z>.9){vec2 c=floor(g/.95),b=g;float d=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 q=(c+vec2(i,j)+.5)*.95;q.x+=mod(c.y+float(j),2.)*.47;float e=length(g-q);float o=e<.72?dot(q,vec2(1.,37.)):-1e4;if(e<.72&&(d>8.||o>d)){d=o;b=g-q;}}t=vec3(-b.y,b.x,0.)+1e-4;etal=.17;grain=.94+.12*bruit(vec2(length(b)*14.,3.));}
 if(motif==11){vec2 c=g-D.xy;float f=length(c)*8.;float a=1.-smoothstep(.25,.8,fwidth(f));nl=normalize(vec3(normalize(c+1e-5)*sin(f*6.2832)*.22*a,1.));n=normalize(R*nl);t=vec3(-c.y,c.x,0.);etal=.24;}
 if(motif==6)n=normalize(n+R*vec3(bruit(g*1.3)-.5,bruit(g*1.3+9.)-.5,0.)*.012);
 if(motif==8||motif==9){vec2 q=motif==9?vec2(l.x*mix(.34,.62,smoothstep(3.5,8.5,abs(l.x))),l.y*.42):g*2.6;vec2 i=floor(q),f=fract(q);float a=8.,b=8.;vec2 da=vec2(0.);
  for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),e=o+(h2(i+o)-.5)*(motif==9?.42:.8)+.5-f;float d=motif==9?pow(pow(abs(e.x),3.)+pow(abs(e.y),3.),1./3.):length(e);if(d<a){b=a;a=d;da=e;}else if(d<b)b=d;}
  float s=smoothstep(.0,motif==9?.2:.35,b-a);n=normalize(n-R*vec3(da*(1.-s)*(motif==9?1.1:.5),0.)*.9+R*vec3(bruit(g*9.)-.5,bruit(g*9.+5.)-.5,0.)*.1);base*=mix(.38,1.,s);r=mix(.6,r,s);}
 float a=1.;
 if(encre>0.){vec4 e=texture(T,l.xy/(2.*encre)+.5);base=base*(1.-e.a)+e.rgb;a=1.-e.a;metal*=a;}
 if(motif==10){vec2 e=(l.xy-D.xy)/D.z;vec3 q=vec3(e,sqrt(max(0.,1.-dot(e,e))));n=normalize(R*vec3(e*.75,q.z+.25));float c=smoothstep(-.035,.035,dot(q,vec3(sin(D.w),0.,-cos(D.w))));vec2 w=q.xy+(vec2(bruit(q.xy*6.)+.5*bruit(q.xy*15.),bruit(q.xy*6.+7.)+.5*bruit(q.xy*15.+3.))-.75)*.17;float s=0.;for(int i=0;i<11;i++){vec2 f=(w-MERS[i].xy)/MERS[i].zw;s=1.-(1.-s)*smoothstep(.45,1.3,length(f));}
  s=smoothstep(.12,.8,s*(.72+.5*bruit(q.xy*7.)));float e2=length(q.xy-vec2(-.14,-.68)),an=atan(q.y+.68,q.x+.14);float ra=smoothstep(.75,.05,e2)*(.35+.65*smoothstep(.45,.8,bruit(vec2(an*5.,2.))))+smoothstep(.1,.0,length(q.xy-vec2(-.34,.17)));
  vec3 lu=mix(vec3(.86,.87,.88)*(.86+.2*bruit(q.xy*15.)),vec3(.33,.35,.4),clamp(s-ra*.25,0.,1.))+ra*.16;base=mix(vec3(.012,.016,.035),lu,c);metal=0.;r=mix(.12,.55,c);}
 vec3 cl=normalize(transpose(E)*normalize(vec3(-.5,.62,.6)));
 float o=ombre(o1,z1,S1,1.1,.0006,.028,n),ao=ombre(o2,z2,S2,2.6,.004,.03,n); ao=mix(.34,1.,ao);
 float nv=max(dot(n,v),0.); vec3 F0=mix(vec3(.045),base,metal),F=F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.),spec=vec3(0.);
 if(etal>0.){t=normalize(R*t);vec3 b=normalize(cross(n,t));float w=0.;for(int i=-4;i<5;i++){float x=float(i)/4.,g=exp(-x*x*2.2);spec+=g*studio(reflect(-v,normalize(n+b*x*etal)),r*.5+.1,mix(.12,1.,o));w+=g;}spec/=w;}
 else spec=studio(reflect(-v,n),r,mix(.12,1.,o));
 spec*=mix(.3,1.,a);
 vec3 rf=reflect(-v,n);
 float nl2=max(dot(n,cl),0.); vec3 amb=mix(vec3(.05,.055,.07),vec3(.2,.215,.25),n.y*.4+.6)*feu*1.7;
 vec3 dif=base*(1.-metal)*(amb*ao+vec3(1.,.995,.98)*2.25*nl2*o*feu);
 vec3 c=dif+spec*F*grain*mix(ao,1.,.25)*(metal>.5?1.:mix(1.,ao,.5));
 if(motif==7){vec2 q=g*7.;vec2 i=floor(q);float e=h1(i);vec2 f=fract(q)-.5-(h2(i)-.5)*.6;float p=pow(max(0.,sin(e*40.+dot(v.xy,vec2(9.,7.))*3.+cl.x*8.)),14.)*step(.45,e);c+=a*vec3(.75,.85,1.15)*p*smoothstep(.22,.02,length(f))*2.2*o*feu;}
 if(motif==12)c+=vec3(.5,.012,.05)*(.25+.75*pow(max(0.,dot(n,normalize(v-cl*.6))),2.))*ao*feu;
 if(motif==13){float f=.026+.8*pow(1.-nv,5.);vec3 s=studio(rf,.015,1.)*f*vec3(.82,.93,1.12);s=pow(s/(1.+s*.5),vec3(1./2.2));sortie=vec4(s*.32,max(s.b*.18,f*.4));return;}
 if(burin>0.){
  float y=1.-exp(-(dot(dif,vec3(.3))+dot(spec*mix(ao,1.,.2),vec3(.13)))*.62);y*=mix(1.15,.16,smoothstep(.05,1.,length(P-foyer.xyz)/foyer.w));y=clamp(y*1.1-.03,0.,1.);
  vec3 d1=normalize(D.xyz),d2=normalize(cross(d1,vec3(.31,.17,.93)));
  float e=max(tailles(dot(l,d1),y*.95,burin),tailles(dot(l,d2),(y-.8)*2.,burin)*step(.8,y));
  float s=smoothstep(.3,.12,nv)*.75;e=max(e,s*y);
  sortie=vec4(mix(vec3(.043,.051,.078),vec3(.843,.862,.902),e),1.);return;}
 c=c*(1.+c/12.)/(1.+c*.72);c=pow(c,vec3(1./2.2)); c=mix(c,voile.rgb,voile.a); sortie=vec4(c+(h1(gl_FragCoord.xy)-.5)/255.,1.); }`;

const OMBRE = `#version 300 es
precision mediump float; void main(){}`;

const ortho = (dir, haut, R, prof) => {
  const n = Math.hypot(...dir), z = dir.map((v) => v / n), c = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  let x = c(haut, z); const q = Math.hypot(...x); x = x.map((v) => v / q); const y = c(z, x);
  return [x[0] / R, y[0] / R, -z[0] / prof, 0, x[1] / R, y[1] / R, -z[1] / prof, 0, x[2] / R, y[2] / R, -z[2] / prof, 0, 0, 0, 0, 1];
};

export function atelierRendu() {
  const toile = document.createElement("canvas"), gl = toile.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const programme = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o)); } gl.linkProgram(p); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); } return { p, u }; };
  const A = programme(SOMMET, TEINTE), B = programme(SOMMET, OMBRE), cote = 2048;
  const cartes = [0, 1].map(() => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, cote, cote);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); return { t, f };
  });
  const douce = gl.createSampler(); for (const [k, v] of [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.samplerParameteri(douce, k, v);
  const vide = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, vide); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  const pixel = new Uint8Array(4);

  const maille = (m) => { if (m.vao) return m; const d = new Float32Array(m.t); m.nb = d.length / 6; m.t = null; m.vao = gl.createVertexArray(); m.tampon = gl.createBuffer(); gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, m.tampon); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); } return m; };
  const texture = (image, ancienne) => { const t = ancienne || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const x = gl.getExtension("EXT_texture_filter_anisotropic"); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; };

  const pieces = (P, u, racine, sansOmbre) => { for (const p of P) { if (sansOmbre && p.verre) continue; const m = maille(p.g); gl.uniformMatrix4fv(u.M, false, p.m ? mul(racine, p.m) : racine); gl.uniform1f(u.torsion, p.torsion || 0); if (!sansOmbre) { const q = p.mat; gl.uniform4f(u.C, ...q.c, q.a ?? 1); gl.uniform4f(u.Q, q.r, q.m, q.p || 0, q.k || 0); gl.uniform4f(u.D, ...(p.d || [0, 0, 1, 0])); gl.uniform4f(u.voile, ...(p.voile || [0, 0, 0, 0])); gl.uniform1f(u.encre, p.encre ? p.encre.R : 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, p.encre?.t || vide); } gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES, 0, m.nb); } };
  const preparer = (v) => {
    const { l, h } = v, d = v.distance || 170, f = d / v.demi, pres = Math.max(d - 90, 5), loin = d + 90;
    const proj = [(f * h) / l, 0, 0, 0, 0, f, 0, 0, -(v.dx || 0), -(v.dy || 0), (loin + pres) / (pres - loin), -1, 0, 0, (2 * loin * pres) / (pres - loin), 0];
    return { VP: mul(proj, place(0, 0, -d)), oeil: [0, 0, d] };
  };
  return {
    gl, texture,
    // Rend à la carte graphique la place des volumes qui ne serviront plus
    oublier(mailles) { for (const m of mailles) if (m.vao) { gl.deleteVertexArray(m.vao); gl.deleteBuffer(m.tampon); m.vao = null; } },
    // Dessine les pièces dans la toile 2D : v = { racine, demi, dx, dy, lampe, feu, burin }
    dessiner(cible, P, v, leger) {
      const w = cible.width, h = cible.height; if (!w || gl.isContextLost()) return;
      if (toile.width < w || toile.height < h) { toile.width = Math.max(toile.width, w); toile.height = Math.max(toile.height, h); }
      const { VP, oeil } = preparer({ ...v, l: w, h }), E = v.lampe || ident(), cle = [-0.5, 0.62, 0.6], clm = [0, 1, 2].map((i) => E[i * 4] * cle[0] + E[i * 4 + 1] * cle[1] + E[i * 4 + 2] * cle[2]), R = v.rayon || 36;
      const S = [ortho(clm, [0.1, 1, 0], R, 60), ortho([v.racine[8] * (v.dos ? -1 : 1), v.racine[9] * (v.dos ? -1 : 1), v.racine[10] * (v.dos ? -1 : 1)], [0, 1, 0.01], R, 60)];
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(B.p); gl.viewport(0, 0, cote, cote); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
      cartes.forEach((c, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, c.f); gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(B.u.V, false, S[i]); pieces(P, B.u, v.racine, true); });
      gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const u = A.u; gl.useProgram(A.p); gl.uniformMatrix4fv(u.V, false, VP); gl.uniform3fv(u.oeil, oeil); gl.uniformMatrix4fv(u.S1, false, S[0]); gl.uniformMatrix4fv(u.S2, false, S[1]);
      gl.uniformMatrix3fv(u.E, false, [E[0], E[1], E[2], E[4], E[5], E[6], E[8], E[9], E[10]]); gl.uniform1f(u.feu, v.feu ?? 1); gl.uniform1i(u.leger, leger ? 1 : 0); gl.uniform1f(u.burin, v.burin || 0); gl.uniform4f(u.foyer, ...(v.foyer || [0, 0, 0, 1])); gl.uniform1f(u.ident_, 0); gl.uniform1i(u.T, 0);
      [["o1", 0, douce], ["o2", 1, douce], ["z1", 0, null], ["z2", 1, null]].forEach(([n, c, s], i) => { gl.activeTexture(gl.TEXTURE1 + i); gl.bindTexture(gl.TEXTURE_2D, cartes[c].t); gl.bindSampler(1 + i, s); gl.uniform1i(u[n], 1 + i); });
      pieces(P.filter((p) => !p.verre), u, v.racine);
      const verres = P.filter((p) => p.verre); if (verres.length && !v.burin) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); pieces(verres, u, v.racine); gl.depthMask(true); }
      const c = cible.getContext("2d"); c.clearRect(0, 0, w, h); c.drawImage(toile, 0, toile.height - h, w, h, 0, 0, w, h);
    },
    // Position à l'écran (0 à 1) d'un point de la scène
    projeter(v, l, h, [x, y, z]) { const m = mul(preparer({ ...v, l, h }).VP, v.racine), w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w) * 0.5 + 0.5, 0.5 - ((m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 0.5]; },
    // Numéro de la pièce sous le point (x, y) de la toile, en pixels de la toile
    viser(cible, P, v, x, y) {
      const w = cible.width, h = cible.height; if (gl.isContextLost()) return 0;
      const { VP, oeil } = preparer({ ...v, l: w, h }), u = A.u; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.enable(gl.SCISSOR_TEST); gl.scissor(x, h - y - 1, 1, 1); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.useProgram(A.p); gl.uniformMatrix4fv(u.V, false, VP); gl.uniform3fv(u.oeil, oeil);
      for (const p of P) if (p.no && !p.verre) { gl.uniform1f(u.ident_, p.no); pieces([p], u, v.racine); }
      gl.readPixels(x, h - y - 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); gl.disable(gl.SCISSOR_TEST); return pixel[3] ? pixel[0] : 0;
    },
  };
}
export const pose = (lacet, tangage, roulis = 0) => suite(tourX(tangage), tourY(lacet), tourZ(roulis));
