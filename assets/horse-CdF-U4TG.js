const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sculpt-C5WciWQl.js","assets/sculpt-Cmngo0-p.js","assets/three.core-Ciyd7U8o.js","assets/profile-D6wfX6Ch.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DA47V38c.js";import{At as t,Nt as n,Ot as r,nn as i,q as a}from"./three.core-Ciyd7U8o.js";var o=`
attribute vec4 aMetal,aSwim;
varying vec4 vMetal;
varying vec3 vLocal;
uniform float uPhase;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 swim(vec3 p) {
  float q=aSwim.x, zone=aSwim.y, w=aSwim.z, r=aSwim.w;
  float t=uPhase,beat=t*2.+.23*sin(2.*t);
  float top=1.-smoothstep(6.,12.,q);
  float tilt=.057*sin(beat-.53);
  p.xy=turn(tilt*top)*(p.xy-vec2(-.4,.99))+vec2(-.4,.99);
  p.x+=.045*sin(beat-.23*q)*smoothstep(6.,10.,q);
  float curl=smoothstep(14.,20.,q), tip=smoothstep(18.,32.,q);
  float reach=sin(t-1.12)+.19*sin(beat-.61);
  vec2 pivot=vec2(.46,-2.34);
  p.xy=pivot+(1.+.114*reach*tip)*turn(-.84*tip*reach)*(p.xy-pivot);
  vec2 base=vec2(-.536,-1.15);
  p.xy=base+turn(curl*(.154*sin(t-.87)+.051*sin(beat-.32)))*(p.xy-base);
  p.z+=(.042+.21*curl)*sin(beat-.159*q)+.155*tip*sin(t-.36*q);
  if(zone>.5 && zone<1.5) {
    float f=t*7.-6.04*r-1.87*w+.28*sin(beat);
    p.z+=w*(.342*sin(f)+.095*sin(f*2.+.4));
    p.x+=w*w*(.119+.088*cos(f*2.))+.067*w*sin(beat-4.*r);
    p.y+=w*w*(.089*sin(f-.85)+.089*cos(beat-2.*r));
  } else if(zone>1.5 && zone<2.5) {
    float f=t*9.-2.57*abs(r)-1.83*w;
    p.z+=sign(r)*w*(.195*sin(f)+.081*sin(beat));
    p.y+=w*(.136*cos(f)-.107);
    p.x+=w*.184*sin(f+.57);
  } else if(zone>2.5) {
    p.x+=w*w*.106*sin(beat-1.58*w+.61*r);
    p.z+=w*(.128*sin(beat-1.62*w+.82*r)+.051*cos(t*3.+r));
    p.y+=w*w*.034*sin(t*3.-w+.46*r);
  }
  return p;
}
`,s=`
  vec2 uvOre=vec2(vLocal.x+.429*vLocal.z,vLocal.y-.749*vLocal.z);
  vec4 a=texture2D(uMinerals,uvOre*.803);
  vec4 b=texture2D(uMinerals,(uvOre.yx+vLocal.z*vec2(.352,-.991))*2.76+.34);
  float grains=.41*a.b+.36*b.b+.23*a.a;
  float erosion=.437*a.r+.214*a.g+.239*b.r+.11*grains;
  float polished=clamp(vMetal.x+.35*(.5-erosion),0.,1.);
  float malachite=smoothstep(.312,.524,erosion-.256*polished+.032);
  float gild=clamp(vMetal.y,0.,1.);
  float fleck=smoothstep(.579,.753,grains);
  vec3 green=mix(vec3(.014,.060,.055),vec3(.048,.331,.243),smoothstep(.34,.594,erosion));
  green=mix(green,vec3(.221,.60,.448),.70*smoothstep(.58,.728,erosion+.11*(a.g-.51)));
  vec3 copper=mix(vec3(.121,.058,.026),vec3(.595,.245,.069),polished);
  vec3 patina=mix(copper,green,malachite);
  vec3 gold=mix(vec3(.664,.254,.034),vec3(1.,.733,.249),.33+.57*grains);
  vec3 pigment=mix(patina,gold,gild);
  float eye=1.-step(.5,abs(vMetal.w-4.));
  vec3 eyeBronze=mix(vec3(.029,.090,.072),vec3(.172,.387,.278),smoothstep(.32,.65,erosion));
  eyeBronze=mix(eyeBronze,vec3(.46,.241,.096),smoothstep(.18,.65,polished)*.68);
  pigment=mix(pigment,mix(eyeBronze,gold,gild*.78),eye);
  float gloss=malachite*(1.-gild);
  diffuseColor.rgb=pigment*vMetal.z*(.759+.472*grains)*(1.-.57*fleck*(1.-.78*gild));
  float roughnessFactor=mix(clamp(.359+.346*gloss+.125*fleck-.12*polished+.27*(.53-grains),.18,.91),.57-.19*polished+.09*fleck,eye);
  float metalnessFactor=mix(.918-.762*gloss,.26+.49*polished,eye);
  #ifdef HORSE_VEIL
    diffuseColor.rgb=mix(vec3(.012,.116,.106),vec3(.155,.663,.489),smoothstep(.32,.68,erosion))*(.49+vMetal.z*.64);
    roughnessFactor=.354;
    metalnessFactor=.31;
    diffuseColor.a=clamp(.475+.39*(vMetal.z-.78)+.44*(erosion-.5),.36,.82);
  #endif
`,c=`
  float grain=(.0028*a.g+.0021*b.b-.0023*fleck+.0014*a.a+.0027*malachite)*(.14+.86*gloss)*(1.-.57*eye);
  vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
  vec3 gx=cross(dy,normal),gy=cross(normal,dx);
  float jac=dot(dx,gx);
  normal=normalize(normal-(dFdx(grain)*gx+dFdy(grain)*gy)*sign(jac)/max(.00000002,abs(jac)));
`,l=`
  outgoingLight+=gild*vec3(.067,.026,.003)*(1.-eye);
  #ifdef HORSE_VEIL
    outgoingLight+=vec3(.032,.132,.087)*(.65+.56*abs(dot(normal,normalize(vViewPosition))));
  #endif
  #include <opaque_fragment>
`;async function u({map:u,geometries:d}={}){let f=performance.now(),[p,m]=d??(await e(async()=>{let{sculpt:e}=await import(`./sculpt-C5WciWQl.js`);return{sculpt:e}},__vite__mapDeps([0,1,2,3]))).sculpt(),h={uPhase:{value:0},uMinerals:{value:u}};function g(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,h),e.vertexShader=o+e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed=swim(position); vMetal=aMetal;vLocal=position;`),t!==`depth`&&(e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`
        vec3 axis=abs(normal.x)<.82?vec3(1.,0.,0.):vec3(0.,1.,0.);
        vec3 p=normalize(cross(axis,normal)),q=cross(normal,p);
        vec3 centre=swim(position);
        vec3 objectNormal=normalize(cross(swim(position+.002*p)-centre,swim(position+.002*q)-centre));
      `),e.fragmentShader=(t===`veil`?`#define HORSE_VEIL
`:``)+`uniform sampler2D uMinerals; varying vec3 vLocal; varying vec4 vMetal;
`+e.fragmentShader.replace(`#include <color_fragment>`,s).replace(`#include <roughnessmap_fragment>`,``).replace(`#include <metalnessmap_fragment>`,``).replace(`#include <normal_fragment_maps>`,c).replace(`#include <opaque_fragment>`,l))},e.customProgramCacheKey=()=>`fusang-mask-1-`+t,e}let _=new a,v=new a;_.name=`扶桑海马`,v.name=`呼吸与俯仰`,_.add(v);let y=new r(p,g(new n({side:2}),`bronze`));y.name=`分节青铜骨甲与金枝`,y.castShadow=y.receiveShadow=!0,y.customDepthMaterial=g(new t({side:2,depthPacking:i}),`depth`);let b=new r(m,g(new n({side:2,transparent:!0,depthWrite:!1}),`veil`));b.name=`透光叶鳍`,b.material.forceSinglePass=!0,v.add(y,b);let x={triangles:(p.index.count+m.index.count)/3,vertices:p.attributes.position.count+m.attributes.position.count,drawCalls:2,period:8,geometryAndMaterialMs:performance.now()-f},S=(e=0)=>{let t=e%8*Math.PI/4;h.uPhase.value=t,v.position.set(.054*Math.sin(t*2-.23),.083*Math.sin(t*2-.91)+.015*Math.sin(t*4-.37),0),v.rotation.set(.035*Math.cos(t*2),.102*Math.sin(t),.035*Math.sin(t*2-.7),`YXZ`)};S(0);let C=!1;return{group:_,update:S,stats:x,dispose(){C||(C=!0,_.removeFromParent(),p.dispose(),m.dispose(),y.material.dispose(),y.customDepthMaterial.dispose(),b.material.dispose())}}}export{u as t};