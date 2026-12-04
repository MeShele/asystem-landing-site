import{C as e,E as t,S as n,T as r,_ as i,a,b as o,c as s,d as c,f as l,g as u,h as d,i as f,l as p,m,n as ee,o as te,p as ne,s as h,t as re,u as ie,v as ae,w as oe,x as se,y as ce}from"./reliefData-BHaz67Rs.js";var g=2.6,_=null,v=null,y=0,b=0,x=new Set,S=0,C=0,w=0,T=()=>{if(_)return _;let e=s(),t=new ie({antialias:!e,alpha:!0,premultipliedAlpha:!0,powerPreference:e?`default`:`high-performance`});return t.setPixelRatio(1),t.setClearColor(0,0),t.shadowMap.enabled=!e,t.shadowMap.type=1,t.toneMapping=7,t.toneMappingExposure=1,t.debug.checkShaderErrors=!1,t.domElement.setAttribute(`aria-hidden`,`true`),_=t,t},E=e=>{let t=e.canvas.getBoundingClientRect(),n=Math.min(t.right,window.innerWidth)-Math.max(t.left,0),r=Math.min(t.bottom,window.innerHeight)-Math.max(t.top,0);return n>0&&r>0?n*r:0},D=()=>{let e=null,t=0,n=null,r=0;for(let i of x){if(!i.onScreen||i.cssW<2||i.cssH<2)continue;let a=E(i);a>t&&(t=a,e=i),i.shown===0&&a>i.cssW*i.cssH*.33&&a>r&&(r=a,n=i)}if(v&&x.has(v)&&v.onScreen){let e=E(v);if(e>0){if(v.shown<g&&e>v.cssW*v.cssH*.33)return v;if(n&&n!==v)return n;if(t<e*1.35)return v}}return t>0?e:null},O=(e,t)=>{t.canvas.isConnected&&(e.clear(),e.render(t.scene,t.camera),t.canvas.width=y,t.canvas.height=b,t.ctx.drawImage(e.domElement,0,0),t.canvas.style.visibility=``,t.dirty=!1)},k=48,A=.05,j=(e,t)=>{if(!t.canvas.isConnected)return;let n=Math.max(1,Math.min(window.devicePixelRatio||1,t.maxDpr)),r=Math.max(1,Math.round(t.cssW*n)),i=Math.max(1,Math.round(t.cssH*n));e.setSize(r,i,!1);let a={w:r,h:i,cssW:t.cssW,cssH:t.cssH,dpr:n,still:!0};t.clock===0&&(t.clock=performance.now()/1e3,t.frame(t.clock,A,a),t.clock+=40);for(let e=0;e<k;e++)t.frame(t.clock+=A,A,a);e.setViewport(0,0,r,i),e.clear(),e.render(t.scene,t.camera),t.canvas.width=r,t.canvas.height=i,t.ctx.drawImage(e.domElement,0,0),t.canvas.style.visibility=``,t.shown+=1,t.post?.()},M=()=>{let e=T();v&&(x.has(v)&&O(e,v),v=null,y=0,b=0,e.domElement.remove());let t=!1,n=!1;for(let r of x)if(!(!r.dirty||!r.onScreen||r.cssW<2||r.cssH<2)){if(t){n=!0;continue}j(e,r),r.dirty=!1,t=!0}n&&!document.hidden&&(S=requestAnimationFrame(P))},N=e=>e.traverse(e=>{if(e instanceof i){e.geometry.dispose();for(let t of Array.isArray(e.material)?e.material:[e.material])for(let e of Object.values(t.uniforms??{})){let t=e.value;t&&t.isTexture&&t.dispose()}}}),P=e=>{if(S=0,s()){C=0,M();return}let t=e/1e3,n=C?(t-C)*1e3:16.7;C=t;let r=!1;for(let e of x)e.onScreen?(r=!0,e.away=0):e!==v&&e.away>=0&&++e.away>240?(N(e.scene),e.away=-1):e.away>=0&&(r||=e.away>0);let i=a();if(w++%i===0){let e=D(),r=T();if(e!==v&&(v&&x.has(v)&&O(r,v),v=e,y=0,b=0,v?(r.domElement.className=v.canvas.className,r.domElement.style.cssText=v.canvas.style.cssText,v.canvas.after(r.domElement)):r.domElement.remove()),v){let e=Math.max(1,Math.min(window.devicePixelRatio||1,v.maxDpr)*te()),a=Math.max(1,Math.round(v.cssW*e)),o=Math.max(1,Math.round(v.cssH*e));(a!==y||o!==b)&&(y=a,b=o,r.setSize(a,o,!1));let s=Math.min(.05,n/1e3*i);v.shown+=s,v.frame(t,s,{w:a,h:o,cssW:v.cssW,cssH:v.cssH,dpr:e,still:!1}),r.setViewport(0,0,a,o),r.clear(),r.render(v.scene,v.camera),v.canvas.style.visibility!==`hidden`&&(v.canvas.style.visibility=`hidden`),v.post?.()}}h(e,n),r&&!document.hidden?S=requestAnimationFrame(P):C=0},F=()=>{!S&&!document.hidden&&(S=requestAnimationFrame(P))},I=!1,le=e=>{let t=e.canvas.getContext(`2d`);if(!t)throw Error(`2d context unavailable`);T();let n=e.canvas.getBoundingClientRect(),r={...e,ctx:t,onScreen:!1,cssW:n.width,cssH:n.height,away:0,shown:0,dirty:!0,clock:0,io:new IntersectionObserver(([e])=>{r.onScreen=e.isIntersecting,r.onScreen&&F()},{rootMargin:`60px 0px`}),ro:new ResizeObserver(([e])=>{let t=e.contentRect.width,n=e.contentRect.height;(Math.abs(t-r.cssW)>.5||Math.abs(n-r.cssH)>.5)&&(r.dirty=!0),r.cssW=t,r.cssH=n,F()})};return r.io.observe(e.canvas),r.ro.observe(e.canvas),x.add(r),T().compileAsync(e.scene,e.camera).catch(()=>{}),I||(I=!0,document.addEventListener(`visibilitychange`,F),p(F)),F(),()=>{r.io.disconnect(),r.ro.disconnect(),x.delete(r),v===r&&(v=null,_?.domElement.remove()),x.size===0&&_&&(cancelAnimationFrame(S),S=0,C=0,_.dispose(),_.forceContextLoss(),_=null)}},ue=.25,de=.055,L=`vec3(0.714, 1.0, 0.102)`,R=[74.59,42.87],fe=[[72.8,40.53],[73,40.93],[78.39,42.49],[76,41.43],[72.24,42.52],[70.82,40.06],[77.08,42.65]],z=`
uniform float uIntro;
float introK(float u) { return clamp(uIntro * 1.7 - u * 0.7, 0.0, 1.0); }
float introRise(float k) { return 1.0 - pow(1.0 - k, 3.0); }`,pe=`
attribute float aH;
uniform float uHScale;
${z}
varying vec2 vUv;
varying float vH;
varying float vShow;
void main() {
  vUv = uv;
  vH = aH;
  float k = introK(uv.x);
  vShow = smoothstep(0.0, 0.3, k);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, aH * uHScale * introRise(k), position.z, 1.0);
}`,me=`
uniform sampler2D tData;
uniform vec2 uTexel;
uniform float uTime;
uniform float uRows;
uniform float uLine;
uniform vec3 uPointer;
uniform vec2 uCity;
varying vec2 vUv;
varying float vH;
varying float vShow;
const vec3 LIME = ${L};
const vec3 SNOW = vec3(0.94, 1.0, 0.82);
const vec3 BODY = vec3(0.026, 0.034, 0.022);
void main() {
  vec4 d = texture2D(tData, vUv);
  float sdB = (d.g * 2.0 - 1.0) * 16.0;
  float sdL = (d.b * 2.0 - 1.0) * 8.0;
  float pxB = sdB / max(fwidth(sdB), 1e-4);
  if (pxB < -1.0) discard;
  float inside = clamp(pxB + 0.5, 0.0, 1.0);
  float pxL = sdL / max(fwidth(sdL), 1e-4);
  float lake = clamp(pxL + 0.5, 0.0, 1.0);

  // склоны: свет с запада-юго-запада
  float hL = texture2D(tData, vUv - vec2(uTexel.x, 0.0)).r, hR = texture2D(tData, vUv + vec2(uTexel.x, 0.0)).r;
  float hU = texture2D(tData, vUv - vec2(0.0, uTexel.y)).r, hD = texture2D(tData, vUv + vec2(0.0, uTexel.y)).r;
  float shade = clamp(0.78 + dot(vec2(hR - hL, hD - hU), vec2(1.0, -0.6)) * 7.0, 0.36, 1.3);

  // линии широт постоянной экранной толщины; слишком частые гаснут
  float fv = vUv.y * uRows;
  float wv = fwidth(fv);
  float dl = abs(fract(fv) - 0.5) / max(wv, 1e-5);
  float dense = 1.0 - smoothstep(0.26, 0.5, wv);
  float line = (1.0 - smoothstep(uLine - 0.55, uLine + 0.55, dl)) * dense;
  float halo = exp(-dl * dl * 0.16) * dense;

  float alt = smoothstep(0.03, 0.6, vH);
  float lit = mix(0.46, 1.0, alt) * shade;
  lit *= mix(1.0, 0.55, lake);

  // волны от сервера и подсветка под курсором
  vec2 q = (vUv - uCity) * vec2(2.0, 1.0);
  float r = length(q);
  float ring = pow(max(0.0, 1.0 - abs(fract(r * 4.2 - uTime * 0.42) - 0.5) * 2.0), 8.0) * exp(-r * 3.0);
  vec2 pq = (vUv - uPointer.xy) * vec2(2.0, 1.0);
  float spot = exp(-dot(pq, pq) * 42.0) * uPointer.z;
  lit += ring * 0.9 + spot * 0.9;

  vec3 col = BODY + LIME * (0.018 + 0.06 * alt + 0.06 * spot);
  col = mix(col, vec3(0.012, 0.03, 0.03), lake * 0.85);
  float alpha = 0.86;
  vec3 lcol = mix(LIME, SNOW, smoothstep(0.5, 0.86, vH) * (1.0 - lake));
  float l = clamp(line * lit, 0.0, 1.0) * vShow;
  col += LIME * halo * lit * 0.13 * vShow;
  col = mix(col, lcol, l);
  alpha = mix(alpha, 1.0, l);
  col += LIME * ring * 0.22 * vShow;

  // берег озёр и граница страны
  float shore = (1.0 - smoothstep(0.5, 1.5, abs(pxL))) * 0.7;
  col = mix(col, LIME, shore * vShow);
  float edge = 1.0 - smoothstep(0.9, 1.9, abs(pxB));
  col = mix(col, mix(LIME, SNOW, 0.35), edge * vShow);

  float a = alpha * inside * smoothstep(0.0, 0.2, vShow + 0.001);
  gl_FragColor = vec4(col * a, a);
}`,he=`
attribute float aH;
attribute float aDown;
uniform float uHScale;
uniform float uDepth;
${z}
varying float vY;
varying float vTop;
varying float vShow;
void main() {
  float k = introK(uv.x);
  vShow = smoothstep(0.0, 0.3, k);
  vTop = aH * uHScale * introRise(k);
  vY = mix(vTop, -uDepth, aDown);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, vY, position.z, 1.0);
}`,ge=`
uniform float uDepth;
uniform float uStep;
varying float vY;
varying float vTop;
varying float vShow;
const vec3 LIME = ${L};
const vec3 BODY = vec3(0.026, 0.034, 0.022);
void main() {
  // срез макета: горизонтали через равный шаг высоты, ярче у поверхности
  float f = (vY + uDepth) / uStep;
  float w = fwidth(f);
  float dl = abs(fract(f) - 0.5) / max(w, 1e-5);
  float strata = (1.0 - smoothstep(0.35, 1.25, dl)) * (1.0 - smoothstep(0.3, 0.55, w));
  float near = smoothstep(-uDepth, max(vTop, 0.01), vY);
  vec3 col = BODY * 0.8 + LIME * 0.035 * near;
  col = mix(col, LIME, strata * mix(0.1, 0.5, near) * vShow);
  float a = 0.94 * smoothstep(0.0, 0.2, vShow + 0.001) * smoothstep(-uDepth, -uDepth + fwidth(vY) * 1.5, vY);
  gl_FragColor = vec4(col * a, a);
}`,_e=`
uniform sampler2D tData;
uniform float uIntro;
varying vec2 vUv;
const vec3 LIME = ${L};
void main() {
  float sdB = (texture2D(tData, vUv).g * 2.0 - 1.0) * 16.0;
  float dark = smoothstep(-15.0, 2.0, sdB) * 0.6;
  float rim = exp(-abs(sdB + 3.0) * 0.26) * 0.16;
  float a = clamp(dark + rim, 0.0, 1.0) * uIntro;
  gl_FragColor = vec4(LIME * rim * uIntro, a);
}`,ve=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ye=`
attribute vec3 aNext;
attribute float aSide;
attribute float aT;
attribute vec2 aSeed;
uniform vec2 uRes;
uniform float uWidth;
varying float vT;
varying float vSide;
varying vec2 vSeed;
void main() {
  vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec4 n = projectionMatrix * modelViewMatrix * vec4(aNext, 1.0);
  vec2 dir = normalize((n.xy / n.w - c.xy / c.w) * uRes + vec2(1e-5, 0.0));
  c.xy += vec2(-dir.y, dir.x) * aSide * uWidth / uRes * 2.0 * c.w;
  gl_Position = c;
  vT = aT; vSide = aSide; vSeed = aSeed;
}`,be=`
uniform float uTime;
uniform float uShow;
varying float vT;
varying float vSide;
varying vec2 vSeed;
const vec3 LIME = ${L};
void main() {
  float core = smoothstep(1.0, 0.2, abs(vSide));
  // импульс идёт от города к серверу, за ним гаснущий хвост; между рейсами пауза
  float head = fract(uTime * vSeed.y + vSeed.x) * 1.7;
  float dt = head - vT;
  float comet = dt > 0.0 ? exp(-dt * 7.0) * smoothstep(0.0, 0.012, dt) : 0.0;
  float ends = smoothstep(0.0, 0.05, vT) * smoothstep(1.0, 0.95, vT);
  float a = (0.2 + comet * 0.95) * core * ends * uShow;
  vec3 col = mix(LIME, vec3(1.0), comet * 0.45);
  gl_FragColor = vec4(col * a, a);
}`,xe=`
attribute float aSize;
uniform float uDpr;
uniform float uTime;
varying float vBig;
void main() {
  vBig = step(9.0, aSize);
  float pulse = 1.0 + vBig * 0.14 * sin(uTime * 2.4);
  gl_PointSize = aSize * uDpr * pulse;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Se=`
uniform float uShow;
varying float vBig;
const vec3 LIME = ${L};
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float disc = smoothstep(mix(0.62, 0.26, vBig), mix(0.42, 0.16, vBig), r);
  float halo = exp(-r * r * 3.5) * mix(0.25, 0.8, vBig);
  float a = clamp(disc + halo, 0.0, 1.0) * smoothstep(1.0, 0.85, r) * uShow;
  gl_FragColor = vec4(mix(LIME, vec3(1.0), disc * vBig * 0.8) * a, a);
}`,Ce=`
uniform float uShow;
uniform float uTime;
varying vec2 vUv;
const vec3 LIME = ${L};
void main() {
  float x = abs(vUv.x - 0.5) * 2.0;
  float fade = pow(1.0 - vUv.y, 1.6) * smoothstep(0.0, 0.015, vUv.y);
  float core = exp(-x * x * 220.0);
  float a = (exp(-x * x * 9.0) * 0.34 + core * 0.95) * fade * uShow;
  a *= 0.9 + 0.1 * sin(uTime * 2.4 - vUv.y * 9.0);
  gl_FragColor = vec4(mix(LIME, vec3(1.0), core * 0.6) * a, a);
}`,B=(e,n,r,i=0)=>{let[a,o]=ee(n,r);return new t((a-.5)*2,f(e.height,e,a,o)*ue+i,o-.5)},we=(e,t)=>{let n=t/2,r=t+1,i=n+1,a=new Float32Array(r*i*3),o=new Float32Array(r*i*2),s=new Float32Array(r*i);for(let c=0;c<i;c++)for(let i=0;i<r;i++){let l=c*r+i,u=i/t,d=c/n;a[l*3]=(u-.5)*2,a[l*3+1]=0,a[l*3+2]=d-.5,o[l*2]=u,o[l*2+1]=d,s[l]=f(e.height,e,u,d)}let u=[];for(let i=0;i<n;i++)for(let a=0;a<t;a++){if(f(e.border,e,(a+.5)/t,(i+.5)/n)<-3)continue;let o=i*r+a,s=o+1,c=o+r,l=c+1;u.push(o,c,s,s,c,l)}let d=new l;return d.setAttribute(`position`,new c(a,3)),d.setAttribute(`uv`,new c(o,2)),d.setAttribute(`aH`,new c(s,1)),d.setIndex(new c(new Uint32Array(u),1)),d},Te=e=>{let{w:t,h:n,border:r}=e,i=[],a=[],o=[],s=[],u=[],d=(e,r,i,a,o,s)=>{let c=i/(i-s);return[(e+(a-e)*c+.5)/t,(r+(o-r)*c+.5)/n]},p=(t,n)=>{let r=i.length/3;for(let[r,c]of[t,n]){let t=f(e.height,e,r,c);for(let e of[0,1])i.push((r-.5)*2,0,c-.5),a.push(r,c),o.push(t),s.push(e)}u.push(r,r+1,r+2,r+2,r+1,r+3)};for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let i=r[e*t+n],a=r[e*t+n+1],o=r[(e+1)*t+n+1],s=r[(e+1)*t+n],c=(i>0?8:0)|(a>0?4:0)|(o>0?2:0)|s>0;if(c===0||c===15)continue;let l=()=>d(n,e,i,n+1,e,a),u=()=>d(n+1,e,a,n+1,e+1,o),f=()=>d(n,e+1,s,n+1,e+1,o),m=()=>d(n,e,i,n,e+1,s);switch(c){case 1:case 14:p(m(),f());break;case 2:case 13:p(f(),u());break;case 3:case 12:p(m(),u());break;case 4:case 11:p(l(),u());break;case 6:case 9:p(l(),f());break;case 7:case 8:p(m(),l());break;case 5:p(m(),l()),p(f(),u());break;case 10:p(m(),f()),p(l(),u());break}}let m=new l;return m.setAttribute(`position`,new c(new Float32Array(i),3)),m.setAttribute(`uv`,new c(new Float32Array(a),2)),m.setAttribute(`aH`,new c(new Float32Array(o),1)),m.setAttribute(`aDown`,new c(new Float32Array(s),1)),m.setIndex(new c(new Uint32Array(u),1)),m},Ee=e=>{let n=B(e,R[0],R[1],.012),r=[],i=[],a=[],o=[],s=[],u=[];fe.forEach(([c,l],d)=>{let f=B(e,c,l,.012),p=.1+f.distanceTo(n)*.2,m=e=>new t().lerpVectors(f,n,e).setY(f.y+(n.y-f.y)*e+Math.sin(Math.PI*e)*p),ee=d*.37%1,te=.11+d*7%5*.012,ne=r.length/3;for(let e=0;e<=56;e++){let t=e/56,n=m(t),c=e<56?m((e+1)/56):n.clone().multiplyScalar(2).sub(m((e-1)/56));for(let e of[-1,1])r.push(n.x,n.y,n.z),i.push(c.x,c.y,c.z),a.push(e),o.push(t),s.push(ee,te);if(e<56){let t=ne+e*2;u.push(t,t+1,t+2,t+1,t+3,t+2)}}});let d=new l;return d.setAttribute(`position`,new c(new Float32Array(r),3)),d.setAttribute(`aNext`,new c(new Float32Array(i),3)),d.setAttribute(`aSide`,new c(new Float32Array(a),1)),d.setAttribute(`aT`,new c(new Float32Array(o),1)),d.setAttribute(`aSeed`,new c(new Float32Array(s),2)),d.setIndex(u),d},De=e=>{let t=1,n=0,r=1,i=0;for(let a=0;a<e.h;a++)for(let o=0;o<e.w;o++){if(e.border[a*e.w+o]<=0)continue;let s=(o+.5)/e.w,c=(a+.5)/e.h;s<t&&(t=s),s>n&&(n=s),c<r&&(r=c),c>i&&(i=c)}return{u0:t,u1:n,v0:r,v1:i}},V=async({canvas:a,label:s,url:f})=>{let p=await re(f),te=window.matchMedia(`(pointer: coarse)`).matches||window.innerWidth<768,h=new ne(p.rgba,p.w,p.h,se,oe);h.minFilter=d,h.magFilter=d,h.generateMipmaps=!1,h.needsUpdate=!0;let ie=new n,g=new m;ie.add(g);let _=new ae(30,1.5,.1,20),v=ee(R[0],R[1]),y={uTime:{value:0},uIntro:{value:0},uShow:{value:0}},b={value:ue},x={value:de},S=new e({vertexShader:pe,fragmentShader:me,transparent:!0,premultipliedAlpha:!0,blending:1,uniforms:{tData:{value:h},uTexel:{value:new r(1/p.w,1/p.h)},uTime:y.uTime,uIntro:y.uIntro,uHScale:b,uRows:{value:50},uLine:{value:.7},uPointer:{value:new t(.5,.5,0)},uCity:{value:new r(v[0],v[1])}}}),C=new i(we(p,te?320:512),S);C.frustumCulled=!1;let w=new i(Te(p),new e({vertexShader:he,fragmentShader:ge,transparent:!0,premultipliedAlpha:!0,side:2,uniforms:{uIntro:y.uIntro,uHScale:b,uDepth:x,uStep:{value:.0205}}}));w.frustumCulled=!1;let T=new i(new ce(2,1),new e({vertexShader:ve,fragmentShader:_e,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:2,uniforms:{tData:{value:h},uIntro:y.uIntro}}));T.geometry.rotateX(Math.PI/2),T.position.y=-.10500000000000001,T.renderOrder=-1;let E=new e({vertexShader:ye,fragmentShader:be,transparent:!0,premultipliedAlpha:!0,blending:2,depthWrite:!1,side:2,uniforms:{uTime:y.uTime,uShow:y.uShow,uRes:{value:new r(1,1)},uWidth:{value:1.5}}}),D=new i(Ee(p),E);D.frustumCulled=!1,D.renderOrder=2;let O=B(p,R[0],R[1],.008),k=[O.x,O.y,O.z],A=[18];for(let[e,t]of fe){let n=B(p,e,t,.008);k.push(n.x,n.y,n.z),A.push(6.5)}let j=new l;j.setAttribute(`position`,new c(new Float32Array(k),3)),j.setAttribute(`aSize`,new c(new Float32Array(A),1));let M=new e({vertexShader:xe,fragmentShader:Se,transparent:!0,premultipliedAlpha:!0,blending:2,depthWrite:!1,depthTest:!1,uniforms:{uTime:y.uTime,uShow:y.uShow,uDpr:{value:1}}}),N=new o(j,M);N.frustumCulled=!1,N.renderOrder=3;let P=.6,F=new i(new ce(.1,P),new e({vertexShader:ve,fragmentShader:Ce,transparent:!0,premultipliedAlpha:!0,blending:2,depthWrite:!1,side:2,uniforms:{uTime:y.uTime,uShow:y.uShow}}));F.position.set(O.x,O.y+P/2,O.z),F.renderOrder=4,g.add(T,w,C,D,N,F);let I=.9,L=-.12,z=De(p),V=(z.u0-.5)*2,H=(z.u1-.5)*2,U=z.v0-.5,Oe=z.v1-.5,ke=new t(0,1,0),W=(e,n,r)=>new t(e,n,r).applyAxisAngle(ke,L),G=W((V+H)/2,.03,(U+Oe)/2),Ae=new t(0,Math.sin(I),Math.cos(I)),je=[W(V,.1,U),W(H,.1,U),W(V,-.055,Oe),W(H,-.055,Oe),W(V,-.055,U),W(H,-.055,U)],Me=new t,K=0,Ne=0,Pe=(e,t)=>{_.position.copy(G).addScaledVector(Ae,e),_.lookAt(G),_.setViewOffset(K,1,0,t,K,1),_.updateMatrixWorld()},Fe=e=>{if(Math.abs(e-K)<.001)return;K=e,Ne=0,_.aspect=e,_.clearViewOffset(),_.updateProjectionMatrix();let t=1,n=14;for(let e=0;e<24;e++){let e=(t+n)/2;_.position.copy(G).addScaledVector(Ae,e),_.lookAt(G),_.updateMatrixWorld();let r=!1;for(let e of je)Me.copy(e).project(_),(Math.abs(Me.x)>.96||Math.abs(Me.y)>.74)&&(r=!0);r?t=e:n=e}Pe(n,-.1),_.updateProjectionMatrix()},q={x:0,y:0,nx:0,ny:0,inside:!1},Ie=e=>{if(e.pointerType===`touch`)return;let t=a.getBoundingClientRect();q.nx=(e.clientX-t.left)/t.width*2-1,q.ny=-((e.clientY-t.top)/t.height*2-1),q.inside=Math.abs(q.nx)<=1&&Math.abs(q.ny)<=1,q.x=Math.max(-1.6,Math.min(1.6,q.nx)),q.y=Math.max(-1.6,Math.min(1.6,q.ny))};window.addEventListener(`pointermove`,Ie,{passive:!0});let J=-1,Y=0,Le=0,X=0,Re=new t,Z=new t,Q=new t,ze=new u,Be=new t,Ve=!1,He=0,Ue=-9,We=-9,Ge=-1,$={x:0,y:0,w:0},Ke=le({canvas:a,scene:ie,camera:_,maxDpr:2,frame:(e,t,n)=>{Fe(n.cssW/n.cssH),J<0&&(J=e),y.uTime.value=e-J,y.uIntro.value=Math.min(1,(e-J)/2.6),y.uShow.value=Math.max(0,Math.min(1,(e-J-1.7)/1.1)),E.uniforms.uRes.value.set(n.w,n.h),E.uniforms.uWidth.value=1.3*n.dpr,M.uniforms.uDpr.value=n.dpr,S.uniforms.uLine.value=.55+.22*n.dpr,S.uniforms.uRows.value=Math.round(Math.max(24,Math.min(50,n.cssW/15)));let r=1-Math.exp(-t*3.2),i=Math.sin((e-J)*.22)*.045;Y+=(i+q.x*.085-Y)*r,Le+=(-q.y*.04-Le)*r;let o=a.getBoundingClientRect().top,c=Math.max(0,Math.min(1,(120-o)/Math.max(1,n.cssH*1.4)));He+=(c*.32-He)*r,g.rotation.set(Le+He,L+Y,0),g.updateMatrixWorld(),F.rotation.y=Math.atan2(_.position.x,_.position.z)-L-Y;let l=0;if(q.inside){Q.copy(_.position),Z.set(q.nx,q.ny,.5).unproject(_).sub(Q).normalize(),ze.copy(g.matrixWorld).invert(),Q.applyMatrix4(ze),Z.transformDirection(ze);let e=(.06-Q.y)/Z.y;if(e>0){Re.copy(Q).addScaledVector(Z,e);let t=Re.x/2+.5,n=Re.z+.5;t>-.05&&t<1.05&&n>-.05&&n<1.05&&(S.uniforms.uPointer.value.setX(t).setY(n),l=1)}}X+=(l-X)*(1-Math.exp(-t*6)),S.uniforms.uPointer.value.z=X,s&&(Be.set(O.x,O.y+.2,O.z).applyMatrix4(g.matrixWorld).project(_),$.x=(Be.x*.5+.5)*n.cssW,$.y=(-Be.y*.5+.5)*n.cssH,$.w=n.cssW)},post:()=>{if(!s)return;let{x:e,y:t}=$;Ne||=s.firstElementChild?.offsetWidth??0;let n=e+16+Ne>$.w;n!==Ve&&(Ve=n,s.toggleAttribute(`data-flip`,n)),(Math.abs(e-Ue)>.25||Math.abs(t-We)>.25)&&(Ue=e,We=t,s.style.transform=`translate3d(${e.toFixed(1)}px, ${t.toFixed(1)}px, 0)`),y.uShow.value!==Ge&&(Ge=y.uShow.value,s.style.opacity=String(Ge))}});return()=>{Ke(),window.removeEventListener(`pointermove`,Ie);for(let e of[C,w,T,D,F])e.geometry.dispose(),e.material.dispose();j.dispose(),M.dispose(),h.dispose()}};export{V as mountRelief};