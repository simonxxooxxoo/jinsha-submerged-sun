import{$n as e,Bn as t,H as n,Nt as r,Ot as i,Tt as a,_t as o,c as s,dr as c,er as l,f as u,h as d,i as f,k as p,or as m,q as h,qn as g,s as _,tr as v,vt as y,wr as b}from"./three.core-B6YkZBRj.js";import{a as x,d as S,i as ee,l as C,n as w,o as T,r as E,t as D,u as O}from"./ports-Co5ftDfO.js";var k={geometry:new URL(`/jinsha-submerged-sun/assets/crown-Yt26oDzf.bin`,``+import.meta.url),images:{base:`/jinsha-submerged-sun/assets/crown-base-a4adfa340987e344.avif`,normal:`/jinsha-submerged-sun/assets/crown-normal-0789c2d8a3ce708b.avif`,orm:`/jinsha-submerged-sun/assets/crown-orm-c067cec2698a3cab.avif`}},A={geometry:new URL(`/jinsha-submerged-sun/assets/head-DC2FwWIo.bin`,``+import.meta.url),images:{base:`/jinsha-submerged-sun/assets/head-base-fab189d5e8f443a7.avif`,normal:`/jinsha-submerged-sun/assets/head-normal-320acac790c2a811.avif`,orm:`/jinsha-submerged-sun/assets/head-orm-2a45420d49c0a1e6.avif`}},j={geometry:new URL(`/jinsha-submerged-sun/assets/front-DXCqbuCu.bin`,``+import.meta.url),images:{base:`/jinsha-submerged-sun/assets/front-base-d45d96ea35f72690.avif`,normal:`/jinsha-submerged-sun/assets/front-normal-6a6cbb3e7e5d6320.avif`,orm:`/jinsha-submerged-sun/assets/front-orm-36d2d30a206396f7.avif`}},te={geometry:new URL(`/jinsha-submerged-sun/assets/hind-BKSoeOtq.bin`,``+import.meta.url),images:{base:`/jinsha-submerged-sun/assets/hind-base-c00367461d73309a.avif`,normal:`/jinsha-submerged-sun/assets/hind-normal-06adfe2c0b3399f3.avif`,orm:`/jinsha-submerged-sun/assets/hind-orm-bde647b9c6aaf14f.avif`}};async function ne(e){return Promise.all([k,A,j,te].map(async t=>{let n=await fetch(t.geometry,{signal:e});if(!n.ok)throw Error(`Xuanjia mesh HTTP `+n.status);let r=await n.arrayBuffer(),[i,a]=new Uint32Array(r,0,2);if(!i||!a||a%3||r.byteLength!==8+48*i+2*a)throw Error(`Invalid Xuanjia mesh`);return{...t,payload:r}}))}function M(e,t){e.userData.jinshaCaustics&&(t.fragmentShader=t.fragmentShader.replace(`#include <opaque_fragment>`,`
    float castLuma=dot(outgoingLight,vec3(.2126,.7152,.0722));
    float castEdge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
    float castWarm=smoothstep(.025,.18,diffuseColor.r-diffuseColor.b)*smoothstep(.11,.38,diffuseColor.r);
    float castShine=smoothstep(.42,.79,metalnessFactor)*(1.-smoothstep(.36,.72,roughnessFactor));
    float castRange=.38+3.1*max(castWarm*castWarm,.22*castShine*castShine)+.14*castEdge;
    float castOver=max(castLuma-.34,0.);
    float castLimited=.34+castOver/(1.+castOver/castRange);
    outgoingLight*=min(1.,castLimited/max(.0001,castLuma));
    outgoingLight+=vec3(1.,.62,.21)*castEdge*(.09+.23*castShine)*(.25+shellCharge);
    float castFar=smoothstep(3.4,7.6,length(vViewPosition));
    outgoingLight+=vec3(1.,.515,.095)*castFar*castWarm*castShine*(.12+.89*shellCharge);
    ${e.userData.sunDisk?`
    float crownR=length(vMapUv-.5);
    float fillet=1.-smoothstep(.002,.006,abs(crownR-.479));
    float solarCorona=(1.-smoothstep(.031,.039,coreDistance))*(.4+.6*jadeCore);
    outgoingLight+=vec3(1.,.555,.13)*(fillet*(.23+.65*castFar)+.49*solarRing+.36*solarRays)*(.18+.92*shellCharge);
    outgoingLight+=vec3(.43,1.,.78)*solarCorona*(.14+.85*shellCharge)*(1.+castFar);
    `:``}
    #include <opaque_fragment>
  `))}function N(e,{payload:t,images:n},a=null){let[o,c]=new Uint32Array(t,0,2),l=new s,u=8;for(let[e,n]of[[`position`,3],[`normal`,3],[`uv`,2],[`tangent`,4]])l.setAttribute(e,new _(new Float32Array(t,u,o*n),n)),u+=o*n*4;l.setIndex(new _(new Uint16Array(t,u,c),1));let d=[],f=!1;function p(e,t=!1){let r=new m;if(r.name=`Xuanjia `+e,r.colorSpace=t?g:``,r.flipY=!1,r.anisotropy=4,a)a.image(n[e],3).adopt(r);else if(typeof Image<`u`){let t=new Image;d.push(new Promise((i,a)=>{t.onload=()=>{f||(r.image=t,r.needsUpdate=!0),i()},t.onerror=()=>a(Error(`Failed to decode Xuanjia `+e)),t.src=n[e]}))}return r}let h=p(`base`,!0),v=p(`normal`),y=p(`orm`),b=new r({map:h,normalMap:v,aoMap:y,aoMapIntensity:.88,roughnessMap:y,metalnessMap:y,metalness:1,roughness:1,side:0});b.userData.sunDisk=!0,b.name=`玄甲 • 兽面与四鸟 | H3.5`,b.onBeforeCompile=t=>{t.uniforms.shellCharge=e,t.fragmentShader=t.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      float wearFoil=smoothstep(.018,.135,diffuseColor.r-diffuseColor.b)*smoothstep(.10,.31,diffuseColor.r);
      roughnessFactor=max(.205,roughnessFactor*(.93-.215*wearFoil));
    `),t.fragmentShader=`uniform float shellCharge;
`+t.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      vec3 metalTint=diffuseColor.rgb;
      float foil=smoothstep(.025,.15,metalTint.r-metalTint.b)*smoothstep(.11,.38,metalTint.r);
      float reach=length(vMapUv-.5)*1.42;
      float q=shellCharge-.86*reach;
      float wave=smoothstep(.0,.14,q)*(1.-smoothstep(.14,.32,q));
      vec2 coreUV=(vMapUv-vec2(.5,.300))*vec2(.78,1.);
      float coreDistance=length(coreUV);
      float jadeCore=1.-smoothstep(.024,.031,coreDistance);
      float solarRing=smoothstep(.027,.031,coreDistance)*(1.-smoothstep(.035,.041,coreDistance));
      float solarRays=(1.-smoothstep(.057,.069,coreDistance))*foil;
      float border=smoothstep(.436,.474,length(vMapUv-.5));
      vec3 sunMetal=vec3(1.,.51,.115);
      totalEmissiveRadiance += sunMetal*foil*(.038+.40*shellCharge+.42*wave+.34*border*shellCharge);
      totalEmissiveRadiance += sunMetal*(solarRing+.75*solarRays)*(.11+1.27*shellCharge);
      totalEmissiveRadiance += vec3(.31,1.,.76)*jadeCore*(.11+1.01*shellCharge);
    `)};let x=b.onBeforeCompile;b.onBeforeCompile=e=>{x(e),M(b,e)},b.customProgramCacheKey=()=>`jinsha-ocular-crown-r6`;let S=new i(l,b);return S.name=`玄甲背铸 · 纵目四鸟`,S.visible=d.length===0,{mesh:S,ready:Promise.all(d).then(()=>{f||(S.visible=!0)}),dispose(){f||(f=!0,S.removeFromParent(),l.dispose(),b.dispose(),h.dispose(),v.dispose(),y.dispose())}}}var{smoothstep:re}=a;function ie(e,t,n,r){let i=n<0?e.slice(0):e,[a,o]=new Uint32Array(i,0,2),c=new s,l=8;for(let[e,t]of[[`position`,3],[`normal`,3],[`uv`,2],[`tangent`,4]]){let n=new _(new Float32Array(i,l,a*t),t);c.setAttribute(e,n),l+=a*t*4}let u=new Uint16Array(i,l,o),{position:d,normal:f,tangent:p}=c.attributes,m=new Uint16Array(4*a),h=new Float32Array(4*a);for(let e=0;e<a;e++){let i=d.getX(e),a=d.getZ(e);t===`head`?(m[e*4]=2,h[e*4]=1):S(r,O(t===`front`,i,a),m,h,e*4),n<0&&(d.setX(e,-i),f.setX(e,-f.getX(e)),p.setX(e,-p.getX(e)),p.setW(e,-p.getW(e)))}if(n<0)for(let e=0;e<o;e+=3){let t=u[e+2];u[e+2]=u[e+1],u[e+1]=t}return c.setAttribute(`skinIndex`,new _(m,4)),c.setAttribute(`skinWeight`,new _(h,4)),c.setIndex(new _(u,1)),c}function ae(e,t,n,i,a,o,s,c){let u=[],d=[],f=[],p=!1;function h(e,t,n=!1){let r=new m;if(r.flipY=!1,r.anisotropy=4,r.name=t,r.colorSpace=n?g:``,s)s.image(e,3).adopt(r);else if(typeof Image<`u`){let n=new Image;u.push(new Promise((i,a)=>{n.onload=()=>{p||(r.image=n,r.needsUpdate=!0),i()},n.onerror=()=>a(Error(`Decode failed `+t)),n.src=e}))}return d.push(r),r}for(let[s,p,m]of[[`head`,i,`龟首`],[`front`,a,`前鳍`],[`hind`,o,`后鳍`]]){let i=h(p.images.base,m+` base`,!0),a=h(p.images.normal,m+` normal`),o=h(p.images.orm,m+` ORM`),g=new r({map:i,normalMap:a,roughnessMap:o,aoMap:o,metalnessMap:o,aoMapIntensity:.87,roughness:1,metalness:1});g.name=`H35_`+m+` · 分铸`,g.onBeforeCompile=e=>{e.uniforms.shellCharge=n,e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        float wearFoil=smoothstep(.03,.14,diffuseColor.r-diffuseColor.b)*smoothstep(.11,.32,diffuseColor.r);
        roughnessFactor=max(.22,roughnessFactor*(.94-.20*wearFoil));
      `),e.fragmentShader=`uniform float shellCharge;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        float foil=smoothstep(.028,.18,diffuseColor.r-diffuseColor.b)*smoothstep(.14,.43,diffuseColor.r);
        totalEmissiveRadiance+=vec3(1.,.52,.16)*foil*(.023+.31*shellCharge+.22*sin(3.14159*shellCharge));
      `),M(g,e)},g.customProgramCacheKey=()=>`jinsha-cast-v3`,d.push(g);for(let n of s===`head`?[0]:[-1,1]){let r=n?c[n<0?0:1][s]:null,i=ie(p.payload,s,n,r),a=new l(i,g);d.push(i),f.push(a),a.name=`H35_`+(n===0?``:n<0?`左`:`右`)+m,a.bind(t.skeleton,t.bindMatrix),a.boundingSphere=t.boundingSphere.clone(),a.visible=u.length===0,e.add(a)}}return{ready:Promise.all(u).then(()=>{if(!p)for(let e of f)e.visible=!0}),dispose(){if(!p){p=!0;for(let e of f)e.removeFromParent();for(let e of d)e.dispose()}}}}var{sin:P,cos:oe,PI:F,acos:se,pow:ce,max:le,min:ue,hypot:de}=Math,I=5675654,fe=3763037,L=796201,R=1391931,z=3439724,pe=12289598,me=e=>le(0,P(F*e)),B=e=>ce(me(e),.63);function he(e){let t=new u(e.map(([e,t])=>new b(e,t,0)));return e=>{let n=t.getPoint(e);return[n.x,n.y]}}var ge=[[-1,-.003,L],[-.89,.34,R],[-.73,.88,I],[-.5,.79,z],[0,1.06,fe],[.5,.82,fe],[.73,.94,I],[.93,.49,R],[1,-.003,L]],V=[[-1,-.002,L],[-.73,.58,R],[0,1,I],[.66,.78,z],[1,-.002,L]];function H(e,t,n,r,i,a,o=ge){let s=Array.from({length:r+1},(e,t)=>n(t/r));e.grid(r,o.length-1,(e,n,c,l)=>{let u=s[le(0,c-1)],d=s[ue(r,c+1)],f=d[0]-u[0],p=d[1]-u[1],[m,h]=s[c],[g,_]=o[l],v=.035+.965*B(e),y=g*i*v/(de(f,p)||1),b=_<0?_:_*a*ue(1,v*2.5)-.0015*(1-v);return t(m-p*y,h+f*y,b)},(e,t,n,r)=>o[r][2],-1,!1)}function _e(e,t,n){for(let n of[0,1])e.grid(7,2,(e,r)=>{let[i,a,o]=t(e,n),s=1-.036*r*e;return[i*s,a-.034*r,.084+(o-.084)*s]},(e,t)=>t===0?R:L,-1,!1);e.grid(6,7,(e,n,r)=>{let i=.068+.864*n;return t(.726-.13*P(F*i)+[-.035,-.019,-.003,.0425,.088,.104,.12][r],i,[-.004,.002,.0039,.005,.0039,.002,-.004][r])},(e,t,n)=>[L,I,R,L,R,I,L][n],-1,!1);for(let n of[.068,.932])e.grid(2,1,(e,r)=>t(.726-.13*P(F*n)+.085*e,n,-.003+r*(.006+.005*P(F*e))),R,-1,!1);let r=(e,n,r)=>t(e/.218,n/.16,r);H(e,r,((e,t,n,r)=>i=>[.218*(e-t*P(F*(n+(r-n)*i))),.16*(n+(r-n)*i)])(.894,.139,.043,.957),12,.009,.01,V);for(let t of[-1,1])H(e,r,he([[.604,.112],[.468,.097],[.288,.083],[.149,.15],[.139,.274],[.216,.337],[.328,.309],[.33,.216],[.258,.206],[.245,.248]].map(([e,n])=>[.218*e,.16*(t<0?n:1-n)])),19,.0074,.012,V);let i=n%3==1,a=i?.46:.387;e.grid(10,8,(e,n,r,o)=>{let s=B(e),c=(i?.153:.127)*s,l=[-.003,.008,.014,.013,.01,.013,.014,.008,-.003][o];return t(.088+a*e,.5+2*(n-.5)*c,l*s-.001*(1-s))},(e,t,n,r)=>[L,R,I,z,R,z,I,R,L][r],-1,!1),i&&e.grid(7,4,(e,n,r,i)=>{let a=B(e);return t(.138+.311*e,.5+(n-.5)*.079*a,(.01+.005*P(F*n))*a+.002)},pe,.93,!1)}var{sin:U,cos:W,sqrt:ve,PI:G,hypot:ye}=Math,K=2*G,{clamp:be,lerp:q,smoothstep:J}=a,xe=15842144,Y=12024114,X=1125422,Se=2581337,Z=5675654,Q=2247752;function Ce(e){let{position:t,normal:n}=e.attributes,r=new b,i=new b;for(let e=0;e<n.count;e++){if(r.fromBufferAttribute(n,e).lengthSq()>.9)continue;i.fromBufferAttribute(t,e);let a=1/0,o=-1;for(let e=0;e<n.count;e++){if(r.fromBufferAttribute(n,e).lengthSq()<.9)continue;let s=r.fromBufferAttribute(t,e).distanceToSquared(i);if(s<a&&(o=e,a=s,s===0))break}o>=0&&n.copyAt(e,n,o)}}function $(){let e=[],t=[],r=[],i=[],a=[],o=new d;function c(n,s,c,l,u=-1,d=!0){let f=e.length/3,p=d?s:s+1;for(let d=0;d<=n;d++)for(let m=0;m<p;m++){let h=d/n,g=m/s,_=c(h,g,d,m);e.push(..._);let v=typeof l==`function`?l(h,g,d,m):l;if(o.set(v),a.push(+(v===Z)),t.push(o.r,o.g,o.b),i.push(typeof u==`function`?u(h,g,_):u),d<n&&m<s){let e=f+d*p+m,t=f+d*p+(m+1)%p;r.push(e,t,e+p,t,t+p,e+p)}}}function l(e,t,n,r,i,a,o,s=-1,l=12){c(8,l,(o,s)=>{let c=U(G*o);return[e+r*c*W(K*s),t+i*c*U(K*s),n-a*W(G*o)]},o,s)}function u(e,t,n,r,i,a,o,s=3){let l=Array.from({length:e+1},(n,r)=>t(r/e));c(e,s,(t,a,o)=>{let[s,c]=l[o],u=l[Math.max(0,o-1)],d=l[Math.min(e,o+1)],f=d[0]-u[0],p=d[1]-u[1],m=typeof r==`function`?r(t):r,h=(.5-a)*m/(ye(f,p)||1),g=typeof r==`function`?Math.min(1,m/.017):1;return n(s-p*h,c+f*h,i*g*U(a*G)-(a===0||a===1?.002:0))},a,o,!1)}function f(o){let c=new s;if(c.setAttribute(`position`,new n(e,3)),c.setAttribute(`color`,new n(t,3)),c.setAttribute(`inlay`,new n(i,1)),c.setAttribute(`wear`,new n(a,1)),c.setIndex(r),c.computeVertexNormals(),Ce(c),o){let e=c.attributes.position,t=c.attributes.normal,n=new s,r=e.clone();for(let t=0;t<e.count;t++)r.setXYZ(t,...o(e.getX(t),e.getY(t),e.getZ(t),t));n.setIndex(c.index).setAttribute(`position`,r),n.computeVertexNormals(),Ce(n);for(let[r,i]of[[`position`,e],[`normal`,t]]){let e=n.attributes[r];for(let t=0;t<e.array.length;t++)e.array[t]-=i.array[t];c.morphAttributes[r]=[e]}c.morphTargetsRelative=!0}return c}return{grid:c,oval:l,relief:u,finish:f,count:()=>i.length}}function we(){let e=$(),t=.084,n=(e,n,r=0)=>[.602*e*(1-.178*n),.018+.308*Math.max(0,1-e*e-n*n)**.73+x(e,n)+r,t+.765*n],r=(e,t,r=0)=>n(e*W(t),e*U(t),r),i=e=>t=>[e*W(K*t),e*U(K*t)],a=(t,r,a,o,s,c,l=72)=>e.relief(l,i(t),(e,t,r)=>n(e,t,r+a),r,o,s,c),o=e.count();e.grid(8,10,(e,t)=>[.073*(1-e)*W(K*t),-.076+.048*(1-e)*U(K*t),.703+.264*e],Q);let s=e.count(),c=(e,r,i=0)=>{let[a,,o]=n(e,r);return[a*.895,E(e,r)-i,t+(o-t)*.895]};e.grid(11,48,(e,t)=>{let n=.98*U(G*.5*e);return c(n*W(K*t),n*U(K*t))},(e,t,n)=>n===11?X:Q);for(let t of[-1,1])for(let n of[-.6,-.31,0,.31,.6]){let r=e=>[t*.78*ve(1-n*n)*e,n-.044*U(G*e)];e.relief(10,r,c,.056,.011,X,-1,2),e.relief(10,r,(e,t,n)=>c(e,t,n+.008),.013,.007,Y,.73,2)}e.relief(38,e=>[0,1.66*e-.83],c,e=>.097*U(G*e),.019,Z,-1,4),e.relief(38,e=>[0,1.55*e-.775],(e,t,n)=>c(e,t,n+.017),.016,.006,Y,.58,2),e.relief(64,i(.81),c,.029,.008,Y,.91,2),e.grid(20,104,(e,t)=>r(.993*e,K*t,-.024*(1-J(e,.69,.89))),X);let l=[[.778,-.014],[.792,.022],[.806,.035],[.817,.039],[.832,.037],[.845,.031],[.849,.024],[.859,.025],[.869,.028],[.885,.006],[.903,-.018]];e.grid(l.length-1,144,(e,t,n)=>r(l[n][0],K*t,l[n][1]),(e,t,n)=>[X,Q,X,Y,Z,Q,X,Se,Z,Se,X][n]),a(.842,.012,.032,.006,xe,.837,144),a(.866,.014,.028,.006,Y,.875,144);for(let t=0;t<24;t++){let n=K*t/24,i=(e,t,i=0)=>{let a=n+(t-.5)*(.062-.017*e),o=.813+.083*e;return r(o,a,.047-.032*e+.009*U(e*G)+i)};e.grid(6,6,(e,t)=>i(e,t,.009*U(G*t)-.021*Math.abs(2*t-1)**6-.021*Math.abs(2*e-1)**6),(e,t)=>t===0||t===1||e===1||e===0?X:t===.5?Q:Z,-1,!1),e.grid(4,4,(e,t)=>i(.23+.49*e,.5+(t-.5)*.46*U(G*e),.008+.005*U(G*t)),Y,.84,!1)}let u=e.count(),{shutterStart:d,deform:f}=D(e,_e),p=e.finish(f);return p.userData.skirt=d,p.userData.socketStart=u,p.userData.tailRange=[o,s],p}function Te(){let e=new Uint8Array(262144),n=7331,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,i=[8,16,32,64,128,256].map(e=>{let t=Float32Array.from({length:e*e},r);return(n,r)=>{let i=n*e/256,a=r*e/256,o=i|0,s=a|0,c=(o+1)%e,l=(s+1)%e,u=J(i-o,0,1),d=J(a-s,0,1);return q(q(t[s*e+o],t[s*e+c],u),q(t[l*e+o],t[l*e+c],u),d)}});for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(n+t*256)*4,a=i[0](n,t),o=i[1](n,t),s=i[2](n,t),c=i[3](n,t),l=i[4](n,t),u=i[5](n,t);e[r]=255*(.37*a+.29*o+.2*s+.14*c),e[r+1]=255*(.32*s+.25*c+.22*l+.21*u),e[r+2]=255*u,e[r+3]=255}let a=new p(e,256,256);return a.wrapS=a.wrapT=t,a.magFilter=o,a.minFilter=y,a.generateMipmaps=a.needsUpdate=!0,a}function Ee(e,t){let n=new r({side:2,vertexColors:!0,roughness:.49,metalness:.32});return n.onBeforeCompile=n=>{n.uniforms.shellCharge=e,n.uniforms.patinaTile={value:t},n.vertexShader=`attribute float inlay; attribute float wear;
varying float vInlay; varying float vWear; varying vec3 vCast;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vInlay=inlay; vWear=wear; vCast=position;`),n.fragmentShader=`uniform float shellCharge; uniform sampler2D patinaTile;
varying float vInlay; varying float vWear; varying vec3 vCast;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 uvCast = vCast.xz + vCast.y * vec2(.51,-.76);
        vec3 s1 = texture2D(patinaTile,uvCast*1.85).rgb;
        vec3 s2 = texture2D(patinaTile,3.79*(vCast.zx+vec2(.37,.6)*vCast.y)+.54).rgb;
        vec3 side = texture2D(patinaTile,2.76*vec2(vCast.x+.53*vCast.z,vCast.y-.27*vCast.z)+.25).rgb;
        s1 = mix(s1,side,.29);
        float grain = .43*s1.b+.57*s2.b;
        float weather = .48*s1.r+.2*s1.g+.26*s2.r+.06*grain;
        float rim = smoothstep(.35,.84,vWear)*smoothstep(.27,.51,s2.r);
        float verdigris = smoothstep(.399,.492,weather-.089*rim);
        float pore = smoothstep(.68,.91,mix(s1.b,s2.g,.39));
        float gild = step(0.,vInlay);
        float gem = step(-3.25,vInlay)*(1.-step(-2.5,vInlay));
        float scaleSkin = 1.-step(-4.,vInlay);
        float enamel = 1.-step(-1.5,vInlay);
        vec3 ore = mix(vec3(.09,.046,.021),vec3(.37,.174,.051),smoothstep(.33,.52,s2.g));
        vec3 patina = diffuseColor.rgb*mix(.38,1.26,smoothstep(.34,.64,weather));
        patina += vec3(.028,.072,.054)*smoothstep(.53,.71,weather);
        vec3 alloy = mix(ore*(.35+diffuseColor.g*2.2),patina,verdigris);
        alloy = mix(alloy,vec3(.48,.219,.084)*(.67+.36*s1.g),.91*rim);
        vec3 foil = diffuseColor.rgb*(.38+.63*s1.g+.2*s2.r);
        vec3 polish = mix(diffuseColor.rgb,diffuseColor.rgb*(.51+s1.r),gem);
        diffuseColor.rgb = mix(mix(alloy,foil,gild),polish,enamel);
        diffuseColor.rgb *= 1.+(.49*(grain-.5)-.63*pore)*(1.-.83*enamel);
        float wax = max(gild,enamel);
      `).replace(`#include <roughnessmap_fragment>`,`
        float roughnessFactor = mix(mix(.48,.68,verdigris),.355,gild)+.18*(grain-.5)+pore*.16;
        roughnessFactor = mix(roughnessFactor,.294,rim);
        roughnessFactor = mix(roughnessFactor,.246+scaleSkin*(.33+.17*pore),enamel);
      `).replace(`#include <metalnessmap_fragment>`,`
        float metalnessFactor = mix(mix(mix(.74,.25,verdigris),.81,rim),.69,gild)*(1.-.76*enamel);
      `).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
        vec3 iU = cross(dy,normal), iV = cross(normal,dx);
        float det = dot(iU,dx);
        float height = (.00043*grain + .00148*s1.g + .0012*s2.r + .00066*verdigris - .00069*pore)*(1.-.46*wax-.47*enamel+.48*scaleSkin);
        normal = normalize(normal-(iU*dFdx(height)+iV*dFdy(height))*sign(det)/max(abs(det),1.e-10));
      `).replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        float wave = shellCharge-.72*max(0.,vInlay);
        float hot = smoothstep(0.,.23,wave);
        float crest = hot*(1.-smoothstep(.23,.47,wave));
        totalEmissiveRadiance += gild*vec3(1.,.352,.025)*(.023 + (.36*hot + .32*crest)*(.56+.76*s1.g));
        totalEmissiveRadiance += gem*vec3(.035,.26,.18)*(.12+.67*hot);
      `),n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`
      if(vInlay< -4.){
        // Inside the carapace: soft wrap and ambient bounce from the belly.
        float strip=1.-smoothstep(.024,.141,abs(vCast.y+.068));
        float fleck=smoothstep(.47,.76,weather+.2*(grain-.5));
        float dusk=mix(.41,.79,strip);
        vec3 skin=diffuseColor.rgb*(.4+1.23*fleck)*dusk;
        skin+=vec3(.074,.047,.018)*smoothstep(.61,.77,s1.g)*fleck;
        outgoingLight=(skin+outgoingLight*.65/(1.+outgoingLight*3.8))*
          (.68+.64*grain-.44*pore)*(.64+.36*strip);
      }else if(vInlay<-3.25){
        outgoingLight=outgoingLight/(1.+outgoingLight*3.8);
        outgoingLight*=(vInlay< -3.55?.51:.115);
      }
      #include <opaque_fragment>
    `)},n.customProgramCacheKey=()=>`jinsha-turtle-casting-ports-r6`,n}function De(t){let r=[],i=[],a=[],o=[],u=[],d=[],p=[],m=[],h=[],g=[],_=[],y=[];function x(e,t,n=0,i=0,a=0){let o=new f;return o.name=t,o.position.set(n,i,a),e&&e.add(o),r.push(o),o}let S=x(null,`玄甲`),C=x(S,`尾梢`,0,-.076,.703),E=x(S,`龟首`,0,-.003,-.502),D=T(S,x,r);function O(e,t,n=1,s=t,c=()=>0){let l=i.length/3,f=r.indexOf(t),v=r.indexOf(s),{position:b,normal:x,color:S,inlay:ee,wear:C}=e.attributes;m.push({name:t.name,offset:l,count:b.count,firstIndex:p.length,indices:e.index.count,rim:e.userData.skirt,tail:e.userData.tailRange,joints:e.userData.socketStart});let w=t.position,T=e.morphAttributes;for(let e=0;e<b.count;e++){let t=b.getX(e),r=b.getY(e),s=b.getZ(e),l=c(t,r,s,e);i.push(w.x+n*t,w.y+r,w.z+s),a.push(n*x.getX(e),x.getY(e),x.getZ(e)),o.push(S.getX(e),S.getY(e),S.getZ(e)),u.push(ee.getX(e)),d.push(C.getX(e)),h.push(f,v,0,0),g.push(1-l,l,0,0);for(let t=3*e;t<3*e+3;t++)_.push(T.position?.[0].array[t]??0),y.push(T.normal?.[0].array[t]??0)}let E=e.index.array;for(let e=0;e<E.length;e+=3)p.push(l+E[e],l+E[e+(n>0?1:2)],l+E[e+(n>0?2:1)])}let k=we(),[A,j]=k.userData.tailRange;O(k,S,1,C,(e,t,n,r)=>+(r>=A&&r<j));let te=i.length/3;O(ee($(),!0),S);let ne=i.length/3,M=new s;for(let[e,t,r]of[[`position`,i,3],[`normal`,a,3],[`color`,o,3],[`inlay`,u,1],[`wear`,d,1],[`skinWeight`,g,4]])M.setAttribute(e,new n(t,r));M.setAttribute(`skinIndex`,new c(h,4)),M.setIndex(p),M.userData.parts=m,M.morphAttributes.position=[new n(_,3)],M.morphAttributes.normal=[new n(y,3)],M.morphTargetsRelative=!0,w(M,te,ne,D);let N=new l(M,t);return N.name=`玄甲神龟 · 合铸`,N.add(S),N.bind(new e(r)),N.boundingSphere=new v(new b,1.74),{body:N,spine:S,neck:E,tail:C,limbs:D}}async function Oe(e,t=null){let[n,r,i,a]=await ne(e);e?.throwIfAborted();let o=new h;o.name=`玄甲神龟`;let s={value:0},c=Te(),l=Ee(s,c),u=De(l),{body:d,spine:f,neck:p,tail:m,limbs:g}=u;o.add(d);let _=N(s,n,t);f.add(_.mesh);let v=ae(o,d,s,r,i,a,t,g),y=!1,b=C(o,u,s);function x(){y||(y=!0,o.removeFromParent(),v.dispose(),_.dispose(),d.skeleton.dispose(),d.geometry.dispose(),c.dispose(),l.dispose())}return b(),{group:o,update:b,dispose:x,ready:Promise.all([_.ready,v.ready])}}export{Oe as createTurtle};