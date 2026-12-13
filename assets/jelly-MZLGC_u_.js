const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/bell-BNISjUKx.js","assets/bell-BHb_K5SA.js","assets/three.core-Ciyd7U8o.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DA47V38c.js";import{At as t,Nt as n,Ot as r,Tr as i,Tt as a,U as o,Yt as s,k as c,nn as l,q as u,rn as d}from"./three.core-Ciyd7U8o.js";import{n as f}from"./bell-BHb_K5SA.js";var p=30,m=15;function h(){let e=new Float32Array(1800),t=new c(e,m,p,d,o);t.name=`蚀月 · 触丝弯曲`,t.needsUpdate=!0;let n=Array.from({length:p},(e,t)=>{let{path:n,short:r}=f(t),a=n(0);return{links:Array.from({length:14},(e,t)=>{let r=(t+1)/14,o=n(r),s=o.clone().sub(n(t/14));return{s:r,length:s.length(),rest:o.sub(a),tangent:s.normalize(),direction:new i,rate:new i}}),angle:Math.atan2(a.x,a.z),short:r,phase:t*2.39996,tint:.5+.5*Math.sin(4.37*t),sail:t<6}}),r=new s,a=new s,l=new i,u=new i,h=new i,g=new i,_=!1,v=0;function y(i,o,s,c,d,f,y){if(y&&(_=!1,v=0),_&&!(i>0))return;let b=Math.min(.1,Math.max(0,i)),x=Math.max(1,Math.ceil(b*90)),S=b/x;v+=b,o.getWorldQuaternion(r),a.copy(r).invert();for(let t=0;t<p;t++){let{links:i,angle:o,short:p,phase:y,tint:b,sail:C}=n[t],w=o+.38*Math.sin(.86*v+y),T=Math.sin(w),E=Math.cos(w),D=v*(1.65+.68*b)+y,O=(p?1.22:C?.96:.86)+.18*b;h.set(0,0,0);for(let n=0;n<14;n++){let{s:o,length:p,rest:v,tangent:w,direction:k,rate:A}=i[n],j=s-o*(5.7+1.95*b),M=Math.sin(j+.35*Math.sin(y))*(.32+.31*c),N=Math.sin(D-6.38*o+.5*Math.sin(j))*.54+.23*Math.sin(D*1.51-10.2*o+.43*y),P=Math.cos(D*.89-5.15*o)*.48+.21*Math.sin(2*j+y),F=(.24+.82*o)*(C?.95:1.12),I=(M+.59*P+.17)*F,L=(N+.16*Math.sin(y+o*3.2))*F;u.lerpVectors(d,f,o),l.set(w.x*.76+T*I+E*L,w.y-.11-.15*Math.cos(j),w.z*.76+E*I-T*L).applyQuaternion(r),l.addScaledVector(u,-o*(.48+.19*b)).normalize(),_||(k.copy(l),A.set(0,0,0));let R=(19-12.6*o)*O;for(let e=0;e<x;e++)g.subVectors(l,k),A.addScaledVector(g,S*R*R).multiplyScalar(Math.exp(-1.34*R*S)),k.addScaledVector(A,S).normalize(),A.addScaledVector(k,-A.dot(k));h.addScaledVector(k,p),g.copy(h).applyQuaternion(a).sub(v).toArray(e,(t*m+n+1)*4)}}_=!0,t.needsUpdate=!0}return{texture:t,update:y,dispose:()=>t.dispose()}}var g=`
attribute vec4 seal;
attribute vec4 current;
varying vec3 vShell;
varying vec4 vSeal;
varying vec4 vCurrent;
uniform float cycle;
uniform float uJellyDrive;
uniform sampler2D uTendrils;
// 同根垂丝与金坠共享插值。顶点横截面保持完整，长流苏随骨链一起弯曲。
vec3 silkOffset(float s) {
  float u = clamp(s,0.,1.) * ${14 .toFixed(1)};
  int i = min(int(u), 13);
  ivec2 a = ivec2(i, int(current.w+.5));
  return mix(texelFetch(uTendrils,a,0).xyz, texelFetch(uTendrils,a+ivec2(1,0),0).xyz, u-float(i));
}
// 每圈前 31% 收伞向后排水，随后缓慢回吸。周期接缝与两个极值处的速度都为零。
float pull(float a) {
  float f=fract(a*.15915494309);
  float u=min(f/.31,(1.-f)/.69);
  return u*u*(3.-2.*u);
}
vec3 pulse(vec3 p) {
  float drive=uJellyDrive;
  if(current.z<1.5) {
    // 伞膜、铜肋、垂丝根部共用同一个形变，伞缘比伞顶晚约 0.07π。
    float tip=smoothstep(.53,2.13,length(p.xz));
    float s=current.x,f=current.y;
    float lag=cycle-.22*tip+.026*p.x;
    float drag=smoothstep(0.,.34,s);
    float fold=pull(lag-2.31*s);
    float flex=mix(.082+.918*tip,.18,drag);
    p.xz*=1.+(.067-(.235+.18*drive)*fold)*flex;
    p.y+=(.145+.09*drive-(.31+.18*drive)*tip)*fold*(1.-.63*drag)
      +.031*tip*sin(cycle+p.x*1.9)*(1.-drag);
    float a=(.086-.055*drive)*sin(lag-.91)*tip*(1.-drag);
    p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
    if(current.z>.5) {
      p+=silkOffset(s);
      // 宽流苏两缘有细小相位差，给薄片留出翻折和反光的变化。
      if (current.w<5.5) p.y+=.071*s*sin(2.*cycle+f+3.1*position.x-8.7*s);
    }
  }else{
    p.y+=.105*pull(cycle-.16);
    if(current.w>.5) {
      p.x+=(.256-.094*drive)*sin(cycle*.5+.28);p.z+=.138*cos(cycle+.35);
    }
  }
  return p;
}
`,_=`
vec3 safeNormal=dot(normal,normal)<.0001?vec3(0.,1.,0.):normal;
vec3 Nside=normalize(cross(safeNormal,abs(safeNormal.y)<.92?vec3(0.,1.,0.):vec3(1.,0.,0.)));
vec3 Nhigh=cross(safeNormal,Nside),P0=pulse(position);
vec3 objectNormal=normalize(cross(pulse(position+.002*Nside)-P0,pulse(position+.002*Nhigh)-P0));
`,v=`
 vec2 uvA=vec2(vShell.x+.57*vShell.y,vShell.z-.49*vShell.y);
 vec4 moss=texture2D(ore,uvA*.67);
 vec4 pits=texture2D(ore,vec2(uvA.y+.64*vShell.y,uvA.x-1.37*vShell.y)*1.49+.19);
 float grain=.6*pits.b+.4*moss.a;
 float pattern=.47*moss.r+.19*moss.g+.25*pits.r+.09*grain;
 float flowPhase=cycle-vCurrent.x*5.4-.39*sin(vCurrent.y);
 float wave=pow(max(0.,.5+.5*cos(flowPhase)),6.);
`,y=`
 float worn=vSeal.x,foil=vSeal.y,fire=vSeal.z;
 float azurite=smoothstep(.36,.56,pattern-.20*worn);
 float crumb=smoothstep(.58,.8,grain);
 float mineral=smoothstep(.32,.675,pattern+.15*(pits.g-.5));
 vec3 green=mix(vec3(.012,.044,.038),vec3(.105,.436,.316),mineral);
 green+=vec3(.10,.19,.162)*smoothstep(.56,.72,moss.r);
 vec3 base=mix(vec3(.085,.029,.013),vec3(.62,.238,.059),worn);
 vec3 brass=mix(vec3(.73,.327,.062),vec3(.986,.706,.278),smoothstep(.22,.72,moss.g));
 vec3 metal=mix(mix(base,green,azurite),brass,foil);
 float chalk=azurite*(1.-foil);
 diffuseColor.rgb=metal*vSeal.w*(.74+.4*grain)*(1.-.39*crumb);
 float roughnessFactor=clamp(.39+.37*chalk-.14*worn+.20*(.5-grain)+.18*crumb,.2,.89);
 float metalnessFactor=.86-.64*chalk;
 vec3 lum=mix(vec3(.083,.57,.48),vec3(1.,.52,.114),smoothstep(.19,.81,foil));
 totalEmissiveRadiance+=lum*fire*(.76+3.75*wave)+vec3(.012,.034,.028)*chalk;
`,b=`
 float h=(.004*moss.g+.002*pits.b+.001*grain-.0035*crumb+.003*azurite)*(.29+.71*chalk);
 vec3 DX=dFdx(-vViewPosition),DY=dFdy(-vViewPosition);
 vec3 AX=cross(DY,normal),AY=cross(normal,DX);
 float vol=dot(DX,AX);
 normal=normalize(normal-(dFdx(h)*AX+dFdy(h)*AY)*sign(vol)/max(.00000005,abs(vol)));
`,x=`
 float edge=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),2.);
 float ray=vSeal.y,silk=smoothstep(.32,.6,vSeal.z);
 vec3 sea=mix(vec3(.011,.11,.109),vec3(.073,.49,.361),smoothstep(.32,.61,pattern));
 sea=mix(sea,vec3(.11,.48,.51),.30*silk);
 diffuseColor.rgb=sea*(.66+.34*grain);
 diffuseColor.a=clamp(vSeal.w+.38*edge+.095*ray,.06,.80);
 float roughnessFactor=.23+.18*grain;
 float metalnessFactor=.21;
 totalEmissiveRadiance+=sea*(.043+.34*ray+.39*edge+.25*silk*wave)+vec3(.018,.08,.09)*wave;
`,S=`
 vec3 V=normalize(vViewPosition);
 float rim=pow(1.-abs(dot(V,normalize(vNormal))),1.45);
 float line=.6*pattern+.4*moss.b;
 vec3 heart=mix(vec3(.68,.159,.018),vec3(1.,.621,.139),smoothstep(.29,.63,line));
 diffuseColor.rgb=heart;
 totalEmissiveRadiance+=heart*(.64+wave*.78)+vec3(1.,.58,.113)*(rim*1.90+.18);
 float roughnessFactor=.55;
 float metalnessFactor=.18;
`;async function C({map:o,period:c=5,phase:d=0,castShadow:f=!0,geometries:p}={}){if(!Number.isFinite(c)||c<=0)throw RangeError(`positive period required`);let m=performance.now(),C=new u,w=new u,T=[];p??=(await e(async()=>{let{castMoon:e}=await import(`./bell-BNISjUKx.js`);return{castMoon:e}},__vite__mapDeps([0,1,2]))).castMoon();let E=h(),D={uTendrils:{value:E.texture},cycle:{value:0},ore:{value:o},uJellyDrive:{value:0},uWakeRoot:{value:new i},uWakeTip:{value:new i}};C.name=`蚀月水母`,w.name=`伞与月核`,C.add(w);let O=0,k=0;function A(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,D),e.vertexShader=g+e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed=pulse(position);vShell=position;vSeal=seal;vCurrent=current;`),t!==`depth`&&(e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,_),e.fragmentShader=`varying vec3 vShell;varying vec4 vSeal;varying vec4 vCurrent;uniform sampler2D ore;uniform float cycle;
`+e.fragmentShader.replace(`#include <color_fragment>`,v+(t===`veil`?x:t===`halo`?S:y)).replace(`#include <roughnessmap_fragment>`,``).replace(`#include <metalnessmap_fragment>`,``).replace(`#include <normal_fragment_maps>`,t===`frame`?b:``))},e.customProgramCacheKey=()=>`moon-under-glass-r5-`+t,e}let j=A(new t({depthPacking:l,side:2}),`depth`);for(let[e,t]of Object.entries(p)){let i=e===`veil`,a=A(new n({side:2,transparent:i,depthWrite:!i}),e),o=new r(t,a);o.name={frame:`青铜飞羽与垂羽`,veil:`透水伞膜与六道流苏`,halo:`明月`}[e],o.castShadow=f&&e===`frame`,o.receiveShadow=!i,i?o.renderOrder=2:o.customDepthMaterial=j,O+=t.index.count/3,k+=t.attributes.position.count,w.add(o),T.push(o)}let M={vertices:k,triangles:O,meshes:T.length,pulseSeconds:c,loopSeconds:4*c,buildMs:performance.now()-m},N=new s,P=new i,F=new i,I=new i;function L(e,t,n=0,r=!1){let i=t?.phase??d+(e%(c*4)+c*4)%(c*4)*Math.PI*2/c;D.cycle.value=i;let o=D.uJellyDrive.value=a.clamp(t?.drive??0,0,1);r&&(F.set(0,0,0),I.set(0,0,0));let s=1-.64*o;w.rotation.set(s*(.019+.12*Math.sin(i*.5+.29)),s*.19*Math.sin(i*.25-.2),s*(-.128+.085*Math.cos(i*.5+.78)),`YXZ`),w.position.set(s*.19*Math.sin(.5*i+.3),.11+s*(.207*Math.sin(i-.49)+.047*Math.sin(2*i-.82)),s*.1*Math.cos(.25*i+.8)),t?.trail&&(o>0||t.trail.lengthSq()>0)?(C.getWorldQuaternion(N),P.copy(t.trail).clampLength(0,1).multiplyScalar(o).applyQuaternion(N),F.lerp(P,-Math.expm1(-10*n)),I.lerp(P,-Math.expm1(-3.7*n)),N.multiply(w.quaternion).invert(),D.uWakeRoot.value.copy(F).applyQuaternion(N),D.uWakeTip.value.copy(I).applyQuaternion(N)):(F.set(0,0,0),I.set(0,0,0),D.uWakeRoot.value.set(0,0,0),D.uWakeTip.value.set(0,0,0)),E.update(n,w,i,o,F,I,r||!t||n===0&&i===0&&o===0)}L(0);let R=!1;return{group:C,stats:M,update:L,dispose(){if(!R){R=!0,C.removeFromParent(),j.dispose(),E.dispose();for(let e of T)e.geometry.dispose(),e.material.dispose()}}}}export{C as t};