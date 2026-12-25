function buildLodge(T,g){
  const packs=new Map(), dummy=new T.Object3D(), up=new T.Vector3(0,1,0);
  let seed=765;const rnd=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
  function group(n,c,m=.1,r=.74,glow=0){
    packs.set(n,{mat:new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,emissive:glow}),matrix:[]});
  }
  group('post',0x484646);group('timber',0x706e6b);group('edge',0x272625,.15,.42);group('slate',0x353537,.4,.35);
  group('wall',0xbebbb6);group('warm',0xe7e4dd,.03,.5,0x363534);group('glow',0xe9e7df,.04,.32,0xbcbab6);
  group('glass',0x292929,.38,.26,0x101010);group('rock',0x95938f);group('dark',0x181818);group('iron',0xaaa9a6,.55,.36);
  function box(m,x,y,z,w,h,d,rx=0,ry=0,rz=0) {
    dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(w,h,d);dummy.updateMatrix();packs.get(m).matrix.push(dummy.matrix.clone())
  }
  function beam(m,a,b,thick=.09,depth=thick){
    const v=new T.Vector3(...a),t=new T.Vector3(...b),d=t.distanceTo(v);
    dummy.position.copy(v).lerp(t,.5);dummy.quaternion.setFromUnitVectors(up,t.sub(v).normalize());
    dummy.scale.set(thick,d,depth);dummy.updateMatrix();packs.get(m).matrix.push(dummy.matrix.clone());
  }
  // A standing-seam roof and an open timber gable facing the meadow.
  box('rock',0,.45,-2.9,12.8,1,9.6);
  box('dark',0,3.64,-3.22,11.7,5.76,6.3);
  box('edge',0,3.56,-.15,8.85,6.1,.28);
  for(let j=0;j<4;j++)box(j%2?'wall':'rock',0,.78-j*.22,2+j*.45,9.0+j*.53,.23,.56);
  for(let j=-29;j<30;j++)box(j%3?'timber':'post',j*.208,1.02,.81,.197,.1,2.1);
  for(let j=-22;j<=22;j++)box('post',j*.194,1.364,.008,.133,.63,.118);
  for(let s of [-1,1]){
    const rise=2.65,span=6.95,angle=Math.atan2(rise,span),w=Math.hypot(span,rise);
    box('slate',s*span/2,7.725,-2.45,w,.245,8.45,0,0,-s*angle);
    box('edge',s*span/2,7.55,-2.45,w,.123,8.42,0,0,-s*angle);
    for(let j=0;j<=39;j++){
      const z=1.76-j*.215;
      box('edge',s*span/2,7.876,z,w+.04,.05,.032,0,0,-s*angle);
      if(j%3===0)box('timber',s*span/2,7.42,z,w,.17,.087,0,0,-s*angle);
    }
    beam('wall',[0,9.02,1.79],[s*6.94,6.36,1.79],.17,.17);
    beam('edge',[0,8.78,1.72],[s*6.94,6.12,1.72],.14,.17);
    box('post',s*5.04,3.9,-.12,1.67,5.92,.17);
    box('warm',s*5.03,3.78,-.017,1.46,4.97,.08);
    for(let j=0;j<14;j++)box('edge',s*(4.315+j*.113),3.825,.055,.046,5.3,.115);
    for(let j=0;j<6;j++)box('post',s*5,1.8+j*.85,.15,1.56,.065,.085);
    for(let x of [4.18,5.96]){
      box('post',s*x,3.92,.68,.21,5.92,.23);box('edge',s*x,1.3,.68,.28,.45,.28);
      beam('post',[s*x,5.84,.68],[s*(x+.6),6.44,.68],.155,.17);
      beam('post',[s*x,5.84,.68],[s*(x-.6),6.44,.68],.155,.17);
    }
    for(let j=0;j<8;j++){
      const z=-j*.798-.3;
      box('glass',s*5.87,3.69,z,.11,5.57,.785);
      box('timber',s*6,3.83,z+.36,.17,5.98,.135);
      for(let k=0;k<5;k++)box('post',s*5.945,3.825,z+k*.143-.34,.065,5.82,.034);
    }
    box('post',s*4.04,4,.057,.115,4.71,.067);
    box('glow',s*5.65,1.88,1.58,.064,1.31,.084);
    for(let j=0;j<3;j++){
      const x=s*(7.7+j*1.2),z=-1-j*2.1;
      box('edge',x,.75,z,.1,1.6,.1);
      box('glow',x,1.54,z,.16,.36,.16);box('iron',x,1.76,z,.25,.075,.25);
      if(j<2)beam('post',[x,.94,z],[x+s*1.2,.94,z-2.1],.095);
    }
  }
  box('edge',0,9.18,-2.45,.19,.21,8.72);
  for(let j=-32;j<=32;j++){
    const x=j*.183,h=2.2-Math.abs(x)*.38;
    if(h>0)box(j%2?'post':'timber',x,6.585+h/2,-.07,.164,h,.1);
  }
  box('timber',0,6.62,.635,12.2,.29,.365);
  box('edge',0,6.375,.11,8.5,.13,.2);
  box('glow',0,6.46,.194,7.88,.035,.025);
  box('timber',0,1.68,.11,8.42,.15,.22);
  for(let j=-10;j<=10;j++){
    const h=2.05-Math.abs(j)*.19;
    if(h>0)box('edge',j*.505,6.71+h/2,.6,.08,h,.14);
  }
  for(const s of [-1,1]) {
    beam('timber',[0,6.7,.65],[s*2.84,7.8,.65],.135);
    box('edge',s*4.72,2.47,-.1,.7,1.54,.14);
    box('edge',s*7.18,.56,1,.14,1.24,.14);
  }
  const unit=new T.BoxGeometry();
  for (const {mat,matrix} of packs.values()){
    if(!matrix.length)continue;
    const mesh=new T.InstancedMesh(unit,mat,matrix.length);
    matrix.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=mesh.receiveShadow=true;g.add(mesh);
  }
  // Sloped meadow and wind-driven blades, in world space.
  const part=new T.BufferGeometry(), verts=[],colors=[],phases=[];
  function blade(x,z,y,h,w){
    let dx=(rnd()-.5)*h*.7,k=.07+rnd()*.14,p=rnd()*2;
    verts.push(x-w,y,z,x+w,y,z,x+dx+w*.42,y+h*.6,z+.04,x+dx+w*.42,y+h*.6,z+.04,x+dx*1.32,y+h,z+.09,x-w,y,z);
    for(let i of [0,0,.6,.6,1,0]){let q=k*(.25+1.3*i);colors.push(q,q*.99,q*.96);phases.push(i,p)}
  }
  for(let i=0;i<33500;i++){
    const x=rnd()*45-26,z=rnd()*28-13;
    if((z<2.15&&Math.abs(x)<6.43)||Math.abs(x-.085*z)<3.8-z*.135)continue;
    const h=.085+rnd()*.45;
    blade(x,z,-.03,h,.012+rnd()*.023);
  }
  part.setAttribute('position',new T.Float32BufferAttribute(verts,3));part.setAttribute('color',new T.Float32BufferAttribute(colors,3));part.setAttribute('phase',new T.Float32BufferAttribute(phases,2));
  const time={value:0};
  const meadow=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,fog:true});
  meadow.onBeforeCompile=s=>{s.uniforms.windy=time;s.vertexShader='uniform float windy;attribute vec2 phase;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.x+=phase.x*phase.x*(.06+.13*sin(position.x*.83+position.z*.32+windy*1.48+phase.y*.23)+.03*sin(windy*4.+position.z));');};
  const grass=new T.Mesh(part,meadow);g.add(grass);
  return t=>{time.value=t};
}
// Pan'an. Origin is the sill's centre line; local +Z faces the audience.
function buildPanan(T, g, helpers) {
  const pi=Math.PI, sin=Math.sin, cos=Math.cos;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const shades=new Map();
  function ink(n) {
    n=Math.max(0,Math.min(255,Math.round(n)));
    if (!shades.has(n)) shades.set(n,new T.Color(n*0x010101));
    return shades.get(n);
  }
  // Aggregate solid pieces by shape. Only the hanging fixtures move.
  function batch(group, name, segments=8) {
    const blocks=[], poles=[], pos=[], rgb=[];
    const vec=new T.Vector3(), quat=new T.Quaternion(), yaxis=V(0,1,0);
    const mat=new T.MeshStandardMaterial({roughness:.86,metalness:.04});
    function box(x,y,z,w,h,d,c,ax=0,ay=0,az=0) {
      quat.setFromEuler(new T.Euler(ax,ay,az));
      blocks.push([new T.Matrix4().compose(V(x,y,z),quat,V(w,h,d)),ink(c)]);
    }
    function span(a,b,r,c,square=false,d=0) {
      vec.subVectors(b,a);
      const len=vec.length(); if (len<1e-6) return;
      quat.setFromUnitVectors(yaxis,vec.divideScalar(len));
      (square?blocks:poles).push([new T.Matrix4().compose(V().lerpVectors(a,b,.5),quat,V(r,len+.002,d||r)),ink(c)]);
    }
    function post(x,y,z,r,h,c) {
      span(V(x,y-h*.5,z),V(x,y+h*.5,z),r,c);
    }
    function quad(a,b,c,d,tone) {
      const color=ink(tone);
      for (const p of [a,b,c,a,c,d]) {
        pos.push(p.x,p.y,p.z);rgb.push(color.r,color.g,color.b);
      }
    }
    function finish() {
      for(const [items,base] of [[blocks,new T.BoxGeometry()],[poles,new T.CylinderGeometry(1,1,1,segments)]]) {
        if (!items.length) {base.dispose();continue;}
        const mesh=new T.InstancedMesh(base,mat,items.length);
        items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
        mesh.name=name;mesh.receiveShadow=true;mesh.castShadow=true;
        mesh.computeBoundingSphere();group.add(mesh);
      }
      if (pos.length) {
        const geometry=new T.BufferGeometry();
        geometry.setAttribute("position",new T.Float32BufferAttribute(pos,3));
        geometry.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
        geometry.computeVertexNormals();geometry.computeBoundingSphere();
        const roof=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.76,metalness:.035}));
        roof.name=name+" / ceramic";roof.castShadow=true;roof.receiveShadow=true;group.add(roof);
      }
    }
    return {box,span,post,quad,finish};
  }
  const {box,span,post,quad,finish}=batch(g,"Pan'an / gatehouse");
  const sides=[-1,1];
  const beam=(a,b,h,d,tone)=>span(a,b,h,tone,true,d);
  const varied=(i)=>.5+.5*Math.sin(423.4*i+2.43);
  // Mortared flagstone platform and eight broad stair courses.
  box(0,.585,-1.44,12.04,1.17,5.08,68);
  box(0,1.18,-1.4,12.16,.13,5.34,146);
  box(0,1.07,1.15,12.09,.08,.12,94);
  box(0,.135,1.12,12.15,.27,.18,106);
  for(let n=0;n<8;n++){
    const top=1.247*(n+1)/8, z=3.85-n*.351;
    box(0,top-.105,z,7.95,.17,.37,63);
    for(let j=0;j<5;j++){
      box((j-2)*1.595,top-.027,z+.04,1.586,.054,.406,119+varied(n*5+j)*17);
      box((j-2)*1.595,top-.012,z+.242,1.578,.017,.022,158+varied(n*5+j)*12);
    }
  }
  for(const s of sides){
    // Carved cheek stones either side of the steps.
    beam(V(s*4.16,.1,4.04),V(s*4.16,1.38,1.14),.43,.2,126);
    beam(V(s*4.16,.204,4.085),V(s*4.16,1.48,1.18),.29,.042,172);
    for (let i=0;i<8;i++) {
      const h=.155*(i+1);
      box(4.16*s,h*.5,3.846-.35*i,.398,h,.355,90);
    }
    for (let i=0;i<5;i++)for(let j=0;j<2;j++){
      box((4.84+j*.778)*s,.346+.154*i,1.139,.767,.147,.1,90+21*varied(i*7+j));
    }
    for(const [x,z,y,k] of [[4.16,3.94,.18,.85],[4.16,1.5,1.27,1],[5.91,1.02,1.24,1]]){
      const X=s*x;
      box(X,y+.16*k,z,.455*k,.44*k,.455*k,125);
      box(X,y+.4*k,z,.49*k,.075*k,.49*k,172);
      post(X,y+.48*k,z,.178*k,.12*k,120);
      post(X,y+.58*k,z,.115*k,.1*k,165);
      post(X,y+.663*k,z,.069*k,.07*k,119);
    }
    box(s*5.07,1.515,1.03,1.55,.12,.12,148);
    for(let i=0;i<6;i++)box(s*(4.51+i*.223),1.377,1.03,.068,.264,.086,128);
  }
  // Deep recess behind the aperture, with a stepped, light-catching moulding.
  box(0,3.972,-2.01,11.54,5.46,3.85,38);
  box(0,1.45,.02,8.53,.395,.235,68);
  box(0,1.524,.165,8.48,.035,.075,151);
  for (let i=-12;i<=12;i++) {
    box(i*.324,1.397,.161,.274,.139,.036,48);
    box(i*.324,1.397,.185,.07,.07,.025,140,0,0,pi/4);
  }
  for(const s of sides){
    box(0,4+s*2.297,.009,8.188,.09,.121,38);
    box(0,4+s*2.342,.065,8.23,.024,.038,176);
    box(s*4.048,4,.009,.09,4.5,.121,38);
    box(s*4.106,4,.067,.023,4.675,.032,176);
  }
  // Recessed paper screens. A second fret layer sits in front of the mullions.
  function lattice(x,y,z,w,h,nx,ny,pale){
    box(x,y,z,w+.11,h+.11,.119,46);
    box(x,y,z+.063,w,h,.02,pale);
    for(let i=0;i<=nx;i++){
      const X=x-w/2+i*w/nx;
      box(X,y,z+.091,i%3===0?.046:.023,h,.045,71);
    }
    for(let j=0;j<=ny;j++){
      const Y=y-h/2+j*h/ny;
      box(x,Y,z+.092,w,j%4===0?.051:.022,.048,66);
    }
    for (const side of sides) {
      box(x+side*(w/2+.042),y,z+.099,.089,h+.14,.074,95);
      box(x,y+side*(h/2+.045),z+.099,w+.17,.088,.08,79);
    }
    for(let i=0;i<nx;i+=3)for(let j=0;j<ny;j+=4){
      const X=x-w/2+(i+1.5)*w/nx,Y=y-h/2+(j+2)*h/ny;
      for(const s of sides){
        box(X+s*.68*w/nx,Y,z+.127,.035,2.2*h/ny,.051,65);
        box(X,Y+s*1.1*h/ny,z+.127,1.53*w/nx,.033,.051,76);
      }
    }
  }
  for(const s of sides){
    const x=4.91*s;
    lattice(x,4.55,-.056,.822,2.99,6,12,169);
    box(x,2.235,.012,.897,1.32,.159,74);
    box(x,2.24,.097,.723,1.13,.057,47);
    box(x,2.24,.144,.428,.428,.06,95,0,0,pi/4);
    box(x,2.24,.18,.326,.326,.032,62,0,0,pi/4);
    box(x,2.24,.205,.146,.146,.015,148,0,0,pi/4);
    for(const X of [s*4.3,s*5.55]){
      post(X,4.065,.236,.151,4.85,89);
      for(const [y,r,h,color] of [[1.435,.274,.33,126],[1.633,.249,.088,165],[1.748,.208,.145,91],[1.847,.19,.045,151],[5.991,.185,.068,146],[6.118,.199,.124,69],[6.277,.251,.175,114]]){
        post(X,y,.236,r,h,color);
      }
    }
    post(s*5.622,4.067,-3.696,.166,5.38,91);
    for(let j=0;j<10;j++){
      box(s*5.78,3.9,-.3-j*.35,.09,5.11,.344,73+12*varied(j));
    }
    for(const y of [1.54,2.82,5.73,6.24])box(s*5.82,y,-1.974,.152,.126,3.769,54);
    for(const z of [-.67,-1.95,-3.23])box(s*5.838,3.91,z,.153,5.078,.102,112);
  }
  box(0,6.515,-.81,11.75,.367,2.764,61);
  box(0,6.361,.6,11.83,.073,.105,101);
  box(0,6.41,.642,11.825,.016,.042,177);
  box(0,6.73,-.81,11.83,.132,3.03,43);
  for(let i=-7;i<=7;i++){
    const x=i*.778;
    for(let j=0;j<3;j++){
      const y=6.46+j*.124,z=.696+j*.162;
      box(x,y,z,.197+j*.083,.136,.38+j*.103,75+15*j);
      box(x,y+.048,z+.14,.53+j*.09,.059,.131,127-j*12);
      for(const s of sides)box(x+s*(.214+j*.036),y+.028,z+.14,.103,.14,.173,70,0,0,-s*.62);
    }
    box(x,6.803,.616,.102,.17,1.46,117);
  }
  // The original facade's horizontal name board flanked by carved roundels.
  box(0,6.632,1.085,2.9,.648,.178,64);
  box(0,6.628,1.183,2.754,.532,.038,35);
  for(const s of sides) {
    box(s*1.399,6.634,1.211,.025,.595,.04,169);
    box(0,6.634+s*.288,1.211,2.8,.024,.04,169);
    for(let j=0;j<8;j++) {
      const a=pi*j/4;
      box(s*1.01+.139*sin(a),6.628+.139*cos(a),1.219,.067,.067,.028,162,0,0,pi/4);
    }
    box(s*1.01,6.628,1.226,.122,.122,.028,115,0,0,pi/4);
  }
  if(typeof document!=='undefined'){
    const plaque=document.createElement("canvas");
    plaque.width=576;plaque.height=192;
    const pen=plaque.getContext("2d");
    if(pen) {
      pen.fillStyle="#dadada";pen.textBaseline="middle";pen.textAlign="center";
      pen.font='bold 161px "KaiTi","STKaiti","Songti SC","SimSun",serif';
      pen.fillText("靈",151,105);pen.fillText("赫",425,105);
      const tex=new T.CanvasTexture(plaque);tex.colorSpace=T.SRGBColorSpace;
      const nameboard=new T.Mesh(new T.PlaneGeometry(1.57,.523),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
      nameboard.name="Pan'an / lintel";nameboard.position.set(0,6.63,1.211);g.add(nameboard);
    }
  }
  // Bent roof surfaces and radial courses of convex ridge tiles.
  // Both ends rise progressively toward each of the four hip tips.
  function roof(s,t,side) {
    const u=Math.abs(s);
    const wing=Math.pow(Math.max(0,(u-.48)/.52),2.25);
    const y=7.075+1.365*Math.pow(1-t,1.56)+wing*(.173+.811*t*t);
    return V(s*(4.415+2.26*t),y,-1.77+side*(3.472*t+.416*t*wing));
  }
  function below(v,d){ return V(v.x,v.y-d,v.z); }
  const N=58, rows=13;
  for(const side of sides){
    for(let i=0;i<=N;i++){
      const s=2*i/N-1, k=s+2/N;
      const e=roof(s,1,side);
      if(i<N) {
        const n=roof(k,1,side);
        quad(e,n,below(n,.236),below(e,.236),52);
        beam(below(e,.196),below(n,.196),.068,.077,133);
        beam(below(e,.08),below(n,.08),.084,.098,76);
        if(i%2===0)beam(below(e,.17),below(roof(s,.54,side),.35),.097,.097,132);
      }
      for(let j=0;j<rows;j++){
        const t=j/rows,q=(j+1)/rows;
        const a=roof(s,t,side),b=roof(s,q,side),arg=varied(i*59+j);
        if(i<N){
          const c=roof(k,q,side),d=roof(k,t,side);
          quad(a,b,c,d,53+arg*16);
          if(side>0){
            const f=below(b,-.017),h=below(c,-.017);
            quad(V().lerpVectors(f,a,.14),f,h,V().lerpVectors(h,d,.14),84+arg*12);
          }
          if(!j||j===rows-1||i===0||i===N-1)quad(below(d,.19),below(c,.19),below(b,.19),below(a,.19),49);
        }
        if(side<0&&i%2&&i!==N-1) continue;
        const r=(i===0||i===N)?.106:.061;
        const coord=(p,j,ex)=>V(p.x+cos(j*pi/4)*r*ex,p.y+sin(j*pi/4)*r*ex+.007,p.z);
        for(let l=0;l<4;l++){
          quad(coord(a,l,1),coord(a,l+1,1),coord(b,l+1,1.11),coord(b,l,1.11),79+arg*19);
        }
      }
      if(side>0){
        span(V(e.x,e.y-.012,e.z-.123),V(e.x,e.y-.012,e.z+.04),.079,94);
        span(V(e.x,e.y-.012,e.z+.041),V(e.x,e.y-.012,e.z+.054),.057,59);
        span(V(e.x,e.y-.012,e.z+.055),V(e.x,e.y-.012,e.z+.063),.024,158);
      }
    }
  }
  // Side hips, with a slightly upturned bargeboard.
  for(const s of sides){
    function hip(t,j) {
      const a=roof(s,t,1),b=roof(s,t,-1),p=V().lerpVectors(a,b,j);
      p.y-=Math.sin(j*pi)*t*.855;return p;
    }
    for(let j=0;j<32;j++){
      for(let i=0;i<rows;i++){
        const t=i/rows,q=(i+1)/rows;
        const a=hip(t,j/32),b=hip(q,j/32),c=hip(q,(j+1)/32),d=hip(t,(j+1)/32);
        quad(a,b,c,d,57+14*varied(j*97+i));
        if(j%2===0)span(a,b,.041,96);
        if(i===rows-1) {
          quad(b,c,below(c,.22),below(b,.22),52);
          beam(below(b,.17),below(c,.17),.047,.15,124);
        }
      }
    }
    for(const d of sides){
      let end=roof(s,0,d);
      for(let j=1;j<=rows;j++){
        const p=roof(s,j/rows,d);
        span(below(end,-.037),below(p,-.037),.149,80);
        span(below(end,-.173),below(p,-.173),.037,166);
        beam(below(end,.112),below(p,.112),.153,.136,107);
        end=p;
      }
      let prev=below(end,-.014);
      for(let j=1;j<=5;j++){
        const s1=j/5;
        const p=V(end.x+s*.355*s1,end.y+.56*s1*s1+.014,end.z+d*.27*s1);
        span(prev,p,.152*(1.1-.99*s1),84+10*j);prev=p;
      }
    }
  }
  for(let i=0;i<32;i++){
    const a=roof(i/16-1,0,1),b=roof((i+1)/16-1,0,1);
    span(below(a,-.113),below(b,-.113),.153,89+varied(i)*6);
    span(below(a,-.25),below(b,-.25),.035,154);
  }
  for(const s of sides) {
    const end=roof(s,0,1);
    span(end,V(end.x+s*.14,8.744,end.z),.136,93);
    span(V(end.x+s*.14,8.744,end.z),V(end.x+s*.39,8.83,end.z),.067,117);
  }
  // Low stepped plaster wings behind the gateway.
  for (const s of sides){
    const x=9.77*s;
    box(x,1.92,-3.147,7.91,3.84,4.15,181);
    box(x,.359,-1.067,7.919,.71,.161,98);
    box(x,.757,-1.01,7.95,.112,.229,142);
    for(let j=0;j<5;j++){
      const tx=s*(6.607+j*1.576),h=4.075+.364*Math.min(j,4-j);
      box(tx,(h+3.605)*.5,-1.236,1.579,h-3.605,.318,178);
      box(tx,h-.086,-1.177,1.604,.135,.602,58);
      box(tx,h-.218,-1.171,1.601,.047,.53,116);
      box(tx,h+.049,-1.199,1.695,.148,.899,72);
      for(let k=-5;k<=5;k++){
        span(V(tx+k*.147,h+.21,-1.639),V(tx+k*.147,h+.104,-.713),.047,96);
      }
      const px=s*(5.842+1.576*j);
      box(px,2.227,-1.013,.144,3.34,.234,149);
      if(j%2===0)lattice(tx,2.368,-1.025,.942,1.82,6,8,96);
      else {
        box(tx,1.838,-1.008,1.215,3.53,.223,83);
        for (const side of sides) {
          box(tx+.263*side,1.9,-.877,.49,2.945,.053,46);
          box(tx+.263*side,2.016,-.839,.375,2.338,.066,65);
          post(tx+.099*side,1.89,-.78,.036,.133,182);
        }
        box(tx,3.617,-.823,1.51,.139,.627,55);
      }
    }
    box(x,3.864,-3.318,7.93,.21,4.17,61);
  }
  finish();
  // Paper and timber lanterns. The larger octagonal ones mark the two front posts.
  const swing=[];
  function lantern(large){
    const frame=new T.Group(), shell=new T.Group();
    const b=batch(frame,"Pan'an / lamp",large?8:5);
    b.post(0,-.24,0,.016,.48,95);
    const pieces=large?1:3;
    for(let index=0;index<pieces;index++){
      const y=-(large?.885:.891)-index*1.032;
      const h=large?.726:.632,r=large?.339:.253,steps=large?8:16;
      const profile=large?[[.83,-.5],[1,-.32],[1,.32],[.83,.5]]:
        [[.49,-.5],[.79,-.414],[.947,-.3],[1,-.12],[1,.12],[.947,.3],[.79,.414],[.49,.5]];
      const points=profile.map(([k,z])=>new T.Vector2(k*r,z*h));
      const paper=new T.Mesh(new T.LatheGeometry(points,steps),new T.MeshBasicMaterial({color:ink(large?229:203),side:T.DoubleSide}));
      paper.position.y=y;shell.add(paper);
      for(let i=0;i<steps;i++){
        const a=pi*2*i/steps;
        function on(k,dy){return V((r*k+.003)*sin(a),y+dy*h,(r*k+.003)*cos(a));}
        for(let j=0;j<profile.length-1;j++){
          b.span(on(...profile[j]),on(...profile[j+1]),large?.021:.006,large?67:143);
        }
      }
      for(const dir of sides){
        const v=y+dir*h*.51;
        b.post(0,v,0,large?.346:.15,.079,54);
        b.post(0,v+dir*.044,0,large?.286:.14,.027,137);
        b.post(0,v+dir*.082,0,large?.192:.104,.061,68);
        if(large)b.post(0,y+dir*h*.313,0,.345,.035,78);
      }
      b.post(0,y-.53,0,.013,.32,88);
      b.post(0,y-.562,0,.039,.109,138);
      if(large||index===pieces-1) {
        b.post(0,y-.769,0,.033,.324,85);
        for(let k=0;k<9;k++) {
          const a=k*2*pi/9;
          b.span(V(.029*sin(a),y-.7,.029*cos(a)),V(.062*sin(a),y-.988+.045*sin(k),.062*cos(a)),.007,116);
        }
      }
    }
    b.finish();frame.add(shell);return frame;
  }
  const inner=lantern(true),outer=lantern(false);
  for(const s of sides){
    for(const [lamp,x,y,z] of [[inner,4.988,6.845,1.303],[outer,5.96,7.124,1.348]]){
      const group=lamp.clone();group.position.set(x*s,y,z);g.add(group);swing.push(group);
    }
  }
  return function animatePanan(seconds) {
    swing.forEach((lamp,i)=>{
      const t=seconds*(i%2?1.09:1.54)+i*1.43;
      lamp.rotation.z=(i%2?.029:.058)*(sin(t)+.21*sin(2.15*t+.55));
      lamp.rotation.x=.015*cos(t*1.23);
      lamp.rotation.y=.072*sin(t*.65);
    });
  };
}

// Open court and cantilevered grandstand. Dimensions are in metres.
// The unobstructed plane x = [-4,4], y = [1.75,6.25], z = .08 belongs to the film.
function buildArena(T, g, helpers) {
  const { sin, cos, PI, hypot } = Math;
  const gray = n => n * 0x010101;
  let seed = 8325;
  const random = () => (seed = Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  const metal = new T.MeshStandardMaterial({metalness:.46,roughness:.46});
  const cement = new T.MeshStandardMaterial({metalness:.06,roughness:.86});
  const coated = new T.MeshStandardMaterial({metalness:.12,roughness:.45});
  const glass = new T.MeshStandardMaterial({metalness:.29,roughness:.19});
  const acrylic = new T.MeshStandardMaterial({metalness:.12,roughness:.21,transparent:true,opacity:.29,depthWrite:false});
  const lamp = new T.MeshBasicMaterial({toneMapped:false});
  const cube = new T.BoxGeometry(), tube = new T.CylinderGeometry(1,1,1,8,1,true);
  const pin = new T.CylinderGeometry(1,1,1,5,1,true);
  const batches = new Map();
  const v = (x,y,z) => new T.Vector3(x,y,z);
  const up = v(0,1,0);
  const q = (x=0,y=0,z=0) => new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
  function add(geo, mat, c, pos, rot, size) {
    const id = geo.uuid + mat.uuid;
    if(!batches.has(id)) batches.set(id,{geo,mat,parts:[]});
    batches.get(id).parts.push([new T.Matrix4().compose(pos,rot,size),new T.Color(gray(c))]);
  }
  const box = (m,c,x,y,z,w,h,d,r=q()) => add(cube,m,c,v(x,y,z),r,v(w,h,d));
  function bridge(geo,m,c,a,b,w,d=w){
    const from=v(...a),to=v(...b),dir=to.clone().sub(from),len=dir.length();
    if(len<.0001)return;
    const rot=new T.Quaternion().setFromUnitVectors(up,dir.normalize());
    add(geo,m,c,from.lerp(to,.5),rot,v(w,len,d));
  }
  const beam = (m,c,a,b,w,d=w) => bridge(cube,m,c,a,b,w,d);
  const rod = (m,c,a,b,r) => bridge(r<.01?pin:tube,m,c,a,b,r);
  function frame(x,y,z,w,h,t,d,m,c,r=0){
    const rot=q(0,r,0);
    for(const s of [-1,1]){
      box(m,c,x,y+s*(h+t)/2,z,w+2*t,t,d,rot);
      box(m,c,x+s*cos(r)*(w+t)/2,y,z-s*sin(r)*(w+t)/2,t,h,d,rot);
    }
  }
  // The glass carries an imperfect, pale reflection of the roofline.
  if(typeof document!=='undefined') {
    function texture(w,h,fn){
      const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
      const ctx=cv.getContext('2d'); fn(ctx,w,h);
      const t=new T.CanvasTexture(cv); t.colorSpace=T.SRGBColorSpace;
      t.anisotropy=2;
      return t;
    }
    glass.map=texture(128,256,(ctx,w,h)=>{
      const grad=ctx.createLinearGradient(28,0,108,h);
      for(const [s,c] of [[0,'#595959'],[.28,'#929292'],[.49,'#f2f2f2'],[.5,'#898989'],[1,'#141414']]) grad.addColorStop(s,c);
      ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);
      ctx.fillStyle='rgba(255,255,255,.14)';
      ctx.beginPath();ctx.moveTo(45,0);ctx.lineTo(82,0);ctx.lineTo(32,h);ctx.lineTo(-5,h);ctx.fill();
    });
    cement.map=texture(128,128,(ctx,w,h)=>{
      ctx.fillStyle='#e4e4e4';ctx.fillRect(0,0,w,h);
      for(let i=0;i<3100;i++){
        ctx.fillStyle='rgba(0,0,0,'+(.02+random()*.09)+')';
        ctx.fillRect(random()*w,random()*h,1.5,1.2);
      }
    });
    metal.map=texture(32,128,(ctx,w,h)=>{
      for(let i=0;i<h;i++){
        const r=204+(random()*51|0);
        ctx.fillStyle='rgb('+r+','+r+','+r+')';ctx.fillRect(0,i,w,1);
      }
    });
    const fascia=texture(1536,128,(ctx,w,h)=>{
      ctx.fillStyle='#262626';ctx.fillRect(0,0,w,h);
      ctx.save();ctx.translate(w/2,h/2);
      ctx.fillStyle='#eeeeee';ctx.font='500 82px "Microsoft YaHei","PingFang SC",sans-serif';
      ctx.textAlign='center';ctx.textBaseline='middle';
      const letters='武汉大学　腾飞杯';
      [...letters].forEach((s,i)=>ctx.fillText(s,(i-3.5)*126,0));ctx.restore();
      ctx.fillStyle='#a0a0a0';ctx.fillRect(40,h/2-1,165,2);ctx.fillRect(w-205,h/2-1,165,2);
    });
    const sign=new T.Mesh(new T.PlaneGeometry(4.1,.342),new T.MeshBasicMaterial({map:fascia,toneMapped:false}));
    sign.position.set(0,6.634,.042);g.add(sign);
  }

  // Glazed concourse, ribbons of pre-cast concrete, return walls and mullions.
  box(cement,89,0,3.02,-4.96,27.8,6.02,3.7);
  box(cement,63,0,1.56,-2.58,27.86,3.12,1.22);
  box(metal,41,0,4.63,-2.62,27.9,3.48,.65);
  for(let i=-14;i<14;i++){
    const x=i+.5;
    box(glass,109+(random()*54|0),x,4.71,-2.26,.97,2.94,.066);
    box(metal,166,x-.49,4.71,-2.176,.042,3.14,.12);
    if(i%2===0) {
      const foot=[x-.48,3.23,-2.11], crown=[x+1.45,6.28,-2.11];
      beam(metal,154,foot,crown,.054,.065);
      beam(metal,118,[x+1.45,3.23,-2.10],[x-.48,6.28,-2.10],.042,.058);
    }
  }
  for(const y of [3.24,4.23,5.4,6.21]) box(metal,112,0,y,-2.105,28,.058,.17);
  box(cement,137,0,3.13,-2,28,.29,.68);
  box(lamp,154,0,3.258,-1.645,28,.015,.026);
  box(metal,91,0,6.39,-2,28,.28,.84);
  for(let i=-3;i<=3;i++){
    const x=4.42*i;
    box(cement,157,x,3.45,-1.54,.28,6.85,.52);
    box(metal,95,x,3.42,-1.25,.115,6.81,.07);
    if(i!==0)beam(metal,188,[x,4.65,-1.39],[x,7.12,.69],.162,.162);
  }

  // Cantilever canopy. Each standing seam follows a shallow central crown.
  const roof = x => 7.94 - .69*Math.pow(Math.abs(x)/14,1.7);
  const nose = x => 1.38 - .0043*x*x;
  const eave = (x,z) => roof(x) - .115*(nose(x)-z);
  for(let i=-14;i<14;i++){
    const x=i+.5, z=nose(x), depth=z+6.34;
    const slope=Math.atan(roof(i+1)-roof(i));
    box(metal,182+(i%2)*8,x,roof(x)-depth*.0575,z-depth/2,1.016,.16,depth*1.009,q(-.1145,0,slope));
    for(const a of [-.5,-.166,.166]) {
      beam(metal,222,[x+a,eave(x+a,-6.32)+.09,-6.32],[x+a,roof(x+a)+.09,nose(x+a)+.02],.024);
    }
    const p0=[i,roof(i),nose(i)],p1=[i+1,roof(i+1),nose(i+1)];
    beam(metal,206,p0,p1,.146);
    beam(metal,65,[i,p0[1]-.133,p0[2]],[i+1,p1[1]-.133,p1[2]],.082);
    beam(lamp,219,[i,p0[1]-.2,p0[2]+.006],[i+1,p1[1]-.2,p1[2]+.006],.021);
    const foot=[i,p0[1]-.78,p0[2]-.24],next=[i+1,p1[1]-.78,p1[2]-.24];
    beam(metal,163,foot,next,.106);
    const center=[x,roof(x)-.17,nose(x)-.24];
    beam(metal,171,foot,center,.057);
    beam(metal,171,center,next,.057);
    beam(metal,123,[i,p0[1]-.14,p0[2]-.24],foot,.048);
    beam(metal,135,foot,[i,eave(i,-5.8)-.1,-5.8],.085);
    if(i%2===0) {
      // Recessed floodlight rack with paired rows of silver reflectors.
      const Y=roof(x)-.865,Z=nose(x)-.25;
      box(metal,56,x,Y,Z,.86,.22,.155,q(-.24));
      for(let j=-3;j<=3;j++)for(let k of [-1,1]){
        box(lamp,242,x+j*.112,Y+k*.05,Z+.091,.087,.062,.026,q(-.24));
      }
    }
  }

  // Central dark video housing in a deep metal reveal.
  box(cement,102,0,3.52,-1.38,8.8,6.96,1.97);
  box(coated,29,0,4,-.254,8.64,4.98,.52);
  box(coated,49,0,6.635,-.058,8.43,.418,.186);
  frame(0,4,.021,8.014,4.514,.043,.089,metal,200);
  frame(0,4,-.011,8.10,4.60,.109,.114,coated,43);
  frame(0,4,-.012,8.32,4.82,.039,.119,metal,178);
  for(const s of [-1,1]) {
    box(metal,111,s*4.365,4.085,-.19,.29,5.58,.48);
    for(let i=0;i<5;i++) box(metal,161,s*(4.235+i*.062),4.075,.075,.024,5.56,.085);
    box(lamp,218,s*4.205,4,.055,.016,4.89,.026);
    for(let i=0;i<18;i++){
      box(metal,99,s*(2.13+i*.105),6.64,.044,.038,.275,.056);
    }
  }
  for(let i=0;i<6;i++)box(metal,140,0,1.356+i*.035,.023,8.6,.015,.122,q(-.26));
  box(metal,53,0,.734,-.209,8.65,1.34,.289);
  for(let i=-6;i<=6;i++){
    box(glass,99+(i%2)*12,i*.64,.698,-.043,.62,1.155,.065);
    box(metal,119,i*.64-.31,.694,-.014,.025,1.15,.089);
  }
  for(const x of [-3.86,-2.29,-.93,.93,2.29,3.86])box(cement,148,x,.655,.014,.148,1.32,.32);
  box(lamp,206,0,1.278,.065,8.54,.033,.068);
  for(let j=0;j<3;j++)box(cement,126+j*13,0,.047+j*.094,.42-j*.164,8.51,.095,1.24-j*.328);

  // Lateral stands, central access stairs, safety rails and individual moulded seats.
  for(const s of [-1,1]){
    const front=1.09, rise=.384, run=.535;
    for(let j=0;j<7;j++){
      const y=.135+j*rise,z=front-j*run;
      box(cement,131,s*9.23,y-.13,z,9.37,.26,.55);
      box(coated,54,s*9.23,y-.185,z+.27,9.37,.12,.066);
      box(metal,165,s*9.23,y-.02,z+.276,9.38,.023,.046);
      box(cement,126,s*8.15,y+.093,z-.143,.96,.184,.28);
      box(cement,161,s*8.15,y+.174,z+.002,.965,.021,.036);
      for(let k=0;k<16;k++){
        const x=s*(4.84+.513*k+(k>=6?1.02:0));
        const c=((k+j*3)%9===0?135:72)+(random()*23|0);
        box(metal,57,x,y+.088,z,.067,.18,.068);
        box(coated,c+13,x,y+.201,z,.441,.066,.373,q(-.035));
        box(coated,c,x,y+.342,z-.173,.44,.274,.05,q(-.139));
        box(metal,c+47,x,y+.479,z-.192,.416,.019,.045);
      }
    }
    for(const edge of [4.61,7.66,8.65,13.75]){
      const x=s*edge;
      for(const j of [0,2,4,6]){
        const z=front-j*run+.13,y=.135+j*rise;
        rod(metal,193,[x,y,z],[x,y+.95,z],.025);
      }
      for(const h of [.59,1.085]) rod(metal,204,[x,h,front+.13],[x,h+6*rise,front-6*run+.13],.023);
    }
    // Back row guard rail and upper bowl access.
    for(let i=0;i<=10;i++) {
      const x=s*(4.56+.91*i);
      rod(metal,183,[x,3.2,-1.673],[x,4.04,-1.673],.018);
    }
    for(const y of [3.54,4.04])rod(metal,173,[s*4.53,y,-1.673],[s*13.74,y,-1.673],.022);
  }

  // Courtside goal. The 1.80 x 1.05 m board, 45 cm hoop and braided net
  // are modelled in one local frame, turned towards centre court.
  const angle=-.46, rotation=q(0,angle);
  function local(x,y,z){return [5.42+cos(angle)*x+sin(angle)*z,y,2.35-sin(angle)*x+cos(angle)*z];}
  const goal=(m,c,x,y,z,w,h,d)=>box(m,c,...local(x,y,z),w,h,d,rotation);
  const spar=(c,a,b,d)=>beam(metal,c,local(...a),local(...b),d);
  goal(metal,112,0,.109,-.967,.58,.218,.76);
  goal(coated,53,0,.317,-1,.436,.392,.49);
  goal(metal,186,0,1.709,-1,.172,3.035,.188);
  goal(coated,81,0,.993,-1,.28,1.4,.291);
  goal(metal,201,0,1.727,-1,.194,.072,.207);
  goal(metal,199,0,2.969,-.516,.133,.147,1.056);
  spar(151,[0,2.31,-1],[0,2.962,-.244],.087);
  for(const s of [-1,1]){
    spar(199,[0,3.13,-.995],[s*.73,3.819,-.062],.045);
    spar(189,[0,3.05,-.758],[s*.72,2.931,-.064],.053);
    goal(metal,106,s*.727,3.378,-.069,.039,.905,.069);
    goal(coated,89,s*.89,3.073,.019,.077,.362,.064);
  }
  goal(acrylic,143,0,3.425,0,1.8,1.05,.044);
  frame(...local(0,3.425,0),1.76,1.01,.023,.073,metal,221,angle);
  frame(...local(0,3.268,.027),.537,.396,.034,.013,lamp,236,angle);
  goal(coated,67,0,2.889,.013,1.862,.076,.1);
  goal(metal,111,0,3,.086,.232,.135,.165);
  goal(metal,191,0,3.048,.151,.198,.023,.238);
  const hoopGeo=new T.TorusGeometry(.228,.0145,9,44);
  add(hoopGeo,coated,211,v(...local(0,3.05,.385)),q(PI/2,angle),v(1,1,1));
  const node=(a,h,r)=>local(r*cos(a),3.044-h,.385+r*sin(a));
  const widths=[.223,.19,.165,.14,.132,.126];
  for(let k=0;k<12;k++){
    const a=2*PI*k/12;
    for(let i=0;i<5;i++){
      const phi=a+(i%2)*PI/12;
      const p=node(phi,.083*i,widths[i]);
      for(const s of [-1,1]){
        rod(lamp,i<3?228:188,p,node(phi+s*PI/12,.083*(i+1),widths[i+1]),.0048);
      }
    }
    rod(lamp,182,node(a+PI/12,.415,.126),node(a+PI/4,.415,.126),.0041);
  }
  let count=0;
  for(const {geo,mat,parts} of batches.values()){
    const mesh=new T.InstancedMesh(geo,mat,parts.length);
    mesh.name='arena-batch-'+(++count);
    parts.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    mesh.instanceMatrix.needsUpdate=true;
    mesh.instanceColor.needsUpdate=true;
    mesh.computeBoundingSphere();
    mesh.castShadow=mat!==lamp&&mat!==acrylic;
    mesh.receiveShadow=mat!==lamp;
    g.add(mesh);
  }
  // The floodlight banks are emissive only. No extra scene lights or passes.
  return t => { lamp.color.setScalar(.97+.02*sin(t*.67)); };
}


function gallery3D(canvas,getAsset,lowMotion){
  const T=THREE, r=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'});
  const cam=new T.PerspectiveCamera(45,1,.18,170), quadCam=new T.OrthographicCamera(-1,1,1,-1,0,2);
  const frames=[new T.WebGLRenderTarget(1,1),new T.WebGLRenderTarget(1,1)];
  const vec=(...a)=>new T.Vector3(...a), u=value=>({value});
  const zero=new T.Vector2(), stills={}, scenes=[], texload=new T.TextureLoader();
  const picture=key=>stills[key]||(stills[key]=texload.load(getAsset(key)));
  const films=[null, 'tease1.mp4', null,'tease3.mp4'].map(name=>{
    if(!name)return;
    const el=document.createElement('video');
    el.loop=el.muted=el.defaultMuted=el.playsInline=true;el.preload='none';
    el.setAttribute('playsinline','');el.setAttribute('muted','');
    const texture=new T.VideoTexture(el);return {el,texture,name};
  });
  const vertex='varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const local='varying vec2 coord; void main(){coord=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const shade=(vertexShader,fragmentShader,uniforms,params={})=>new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,...params});
  const random='float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);} float noise(vec2 p){vec2 f=fract(p),c=f*f*(3.-2.*f),i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),c.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),c.x),c.y);}';
  let W,H,A,small,driftX=0,driftY=0,mouseV=0,prevKey='',stopped=false,hover=0;
  const cu={from:u(null),to:u(null),k:u(0),ratio:u(1),phase:u(1),time:u(0),pointer:u(new T.Vector2()),velocity:u(0)};
  const composite=new T.Mesh(new T.PlaneGeometry(2,2),shade(vertex,`
    varying vec2 coord;
    uniform sampler2D from,to;
    uniform float k,ratio,phase,time,velocity;
    uniform vec2 pointer;
    ${random}
    void main(){
      vec2 q=coord;vec2 ds=vec2(ratio,1.);
      vec2 delta=(q-pointer)*ds;
      float d=length(delta);
      q+=sin(32.*d-3.2*time)*exp(-11.*d)*delta*.13*velocity;
      vec2 s=q;float f=0.;float wave=sin(k*3.141593);
      if(k>.0){
        if(phase<1.5){
          float cut=1.62*k-.32-.32*(q.x-.5);
          float jitter=.018*noise(17.*q)+.04*noise(5.*q);
          f=1.-smoothstep(cut-.115,cut+.115,q.y-jitter);
          q.y-=.055*wave*(1.-f);
          s.y+=.075*wave*f;
        }else{
          vec2 mid=vec2(.63,.48);
          if(ratio<1.1)mid=vec2(.5,.70);
          vec2 v=(q-mid)*ds;float l=length(v)/length(max(mid,1.-mid)*ds);
          float x=k*1.36-.18-l;
          f=smoothstep(-.16,.16,x);
          float rim=exp(-18.*abs(x))*wave;
          q-=v/ds*(.16*wave+rim*.18);
          s-=v/ds*(rim*.12+.09*wave);
        }
      }
      vec3 rgb=texture2D(from,q).rgb;
      if(k>0.)rgb=mix(rgb,texture2D(to,s).rgb,f);
      float tone=sqrt(dot(rgb,vec3(.273,.617,.11)));
      tone=clamp((tone-.14)*1.045+.135,0.,1.);
      float vig=dot(coord-.5,coord-.5);
      tone*=1.-.44*vig;
      tone+=.027*(hash(gl_FragCoord.xy+mod(floor(time*11.),100.))-.5);
      gl_FragColor=vec4(vec3(tone)*vec3(.995,.997,1.),1.);
    }`,cu,{depthTest:false,depthWrite:false}));
  composite.frustumCulled=false;
  const journey=[null,[[7.2,3.4,22.4],[4.7,4.7,19.1],[2.9,5,17],[.1,4.2,15.1],[-5.6,3,12.4]],
      [[-8.4,2.1,19.7],[-5.4,3,18.2],[-2.15,4.6,17.9],[.15,5.2,16.5],[4,4.6,12.6]],
      [[.6,8.8,13],[2.7,6.8,14.9],[4.7,5.3,17.3],[5.7,4.2,18.9],[6.8,3,20]]]
    .map(path=>path&&new T.CatmullRomCurve3(path.map(p=>vec(...p))));
  function make(n){
    const scene=new T.Scene(),g=new T.Group();scene.add(g);
    scene.fog=new T.FogExp2(n===2?0x303032:0x69696a,n===1?.009:.008);
    const sky=new T.HemisphereLight(0xffffff,0x898888,n===2?1.04:1.59);scene.add(sky);
    const key=new T.DirectionalLight(0xffffff,n===2?1.5:2.21);key.position.set(n===2?8:-6,8,5);scene.add(key);
    const rim=new T.DirectionalLight(0xffffff,2.4);rim.position.set(8,5,-5);scene.add(rim);
    const spill=new T.PointLight(0xfffefa,n===2?23:13,8,2);
    spill.position.set(0,3.82,2.12);scene.add(spill);
    const building=[null,buildLodge,buildPanan,buildArena][n](T,g,{});
    const env={shot:u(picture(['','yufu.png','p3.webp','court.jpg'][n])),loc:u(n),offset:u(new T.Vector2()),t:u(0),ar:u(1),phone:u(0)};
    const bg=new T.Mesh(new T.PlaneGeometry(2,2),shade(vertex,`
      varying vec2 coord;
      uniform sampler2D shot;
      uniform vec2 offset;
      uniform float t,loc,ar,phone;
      ${random}
      void main(){
        float y=1.-coord.y;
        vec2 q=vec2(.5+(coord.x-.5)*min(.935,ar*.85),y);
        q.x+=.023*sin(t*.077)+offset.x;
        if(loc<1.5){
          // Frame the two Yufu peaks above the lodge, with a little room for parallax.
          float span=mix(.889,clamp(ar*1.12,.485,.89),phone);
          float centre=mix(.525,.507,phone);
          q.x=centre+(coord.x-.5)*span+.012*sin(t*.077)+offset.x*.78;
          float sy=mix(clamp(span*1.502/ar,.65,1.01),clamp(span*1.502/ar,1.34,1.7),phone);
          float sky=y-mix(.064,.067,phone)+.0027*sin(t*.17)+offset.y*.45;
          q.y=min(.999,sy*.5*(sky+sqrt(sky*sky+.001)));
        }else if(loc<2.5){
          q.x=.045+q.x*.81;q.y=.013+y*mix(1.03,1.49,phone)+offset.y;
        }else{
          q.y=.01+y*mix(.565,.94,phone)+offset.y;
        }
        vec3 rgb=texture2D(shot,vec2(q.x,1.-q.y)).rgb;
        float grey=dot(rgb,vec3(.29,.57,.14));
        float l=loc<1.5?(.067+.67*grey):loc<2.5?(.057+.48*grey):(.038+.46*grey);
        float mist=noise(vec2(coord.x*4.+.038*t,y*13.))+noise(vec2(coord.x*9.-.023*t,y*32.))*.3;
        float h=y*mix(1.,1.54,phone);
        l+=.09*mist*smoothstep(.2,.66,h);
        l=mix(l,loc<1.5?.29:.126,smoothstep(.51,.795,h));
        gl_FragColor=vec4(vec3(l*l),1.);
      }`,env,{depthWrite:false,depthTest:false}));
    bg.frustumCulled=false;bg.renderOrder=-1000;scene.add(bg);
    const ground=new T.Mesh(new T.PlaneGeometry(100,100),shade(local,`
      varying vec2 coord;
      uniform float loc;
      ${random}
      float stroke(float x){return 1.-smoothstep(.013,.026+fwidth(x)*.7,abs(x));}
      void main(){
        vec2 p=(coord-.5)*vec2(100.,-100.)+vec2(0.,42.);
        float a=noise(p*4.),b=noise(p*31.),c=noise(p*.85);
        float l=.12;
        if(loc<1.5){
          float trail=1.-smoothstep(1.45,3.5,abs(p.x-p.y*.075)+c*.8);
          l=.21+.13*c+.067*b+.07*a+trail*.105;
        }
        else if(loc<2.5){
          vec2 uv=p*vec2(.78,1.69);uv.x+=.5*floor(mod(uv.y,2.));
          vec2 m=abs(fract(uv)-.5);
          float line=smoothstep(.48,.499,max(m.x,m.y));
          l=.13+c*.06+a*.044+b*.06-.074*line+.056*hash(floor(uv));
          l+=.14*exp(-.53*abs(abs(p.x+.045*p.y)-5.8))*(a*.76+.4);
        }else{
          vec2 v=p-vec2(5.25,2.7);
          float stripe=stroke(length(v)-6.75)+stroke(p.y-1.32);
          if(v.y>0.)stripe+=stroke(abs(v.x)-2.45)*step(v.y,4.22)+stroke(v.y-4.22)*step(abs(v.x),2.45)+stroke(length(v-vec2(0.,4.22))-1.8);
          l=.25+.047*c+.028*a+.05*b+.35*min(1.,stripe);
          if(v.y>0.&&abs(v.x)<2.45&&v.y<4.22)l+=.07;
        }
        float sh=length(max(abs(p-vec2(0.,-3.))-vec2(6.2,5.),0.));
        l*=mix(.28,1.,smoothstep(0.,2.75,sh));
        l=mix(l,loc<1.5?.29:.126,smoothstep(5.,8.,-p.y));
        gl_FragColor=vec4(vec3(l*l),1.);
      }`,{loc:u(n)}));
    ground.position.set(0,-.04,42);ground.rotation.x=-Math.PI/2;scene.add(ground);
    const photos=n===2?['p1.webp','p13.webp','p3.webp','p21.webp','p19.webp','p5.webp']:[n===1?'reel.jpg':'basket.jpg'];
    const poster=picture(photos[0]);
    const screenU={first:u(poster),second:u(poster),fade:u(0),boost:u(0)};
    const face=new T.Mesh(new T.PlaneGeometry(8,4.5),shade(local,`
      varying vec2 coord;
      uniform sampler2D first,second;
      uniform float fade,boost;
      void main(){
        vec2 uv=coord;
        vec3 col=texture2D(first,uv).rgb;
        if(fade>0.)col=mix(col,texture2D(second,uv).rgb,fade);
        float l=dot(col,vec3(.268,.606,.126));
        l=clamp(l*1.09+.04,.065,1.);
        l*=.90+boost*.1-.29*smoothstep(.52,.93,1.-uv.y);
        l*=.96+.04*sin(uv.y*643.);
        gl_FragColor=vec4(vec3(l*l),1.);
      }`,screenU));
    face.position.set(0,4,.081);scene.add(face);
    const motes=[],count=n===2?350:196;let seed=n*157;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<count;i++)motes.push(rand()*31-19,rand()*15,rand()*15-4);
    const pt=new T.BufferGeometry();pt.setAttribute('position',new T.Float32BufferAttribute(motes,3));
    const dustU={tim:u(0),loc:u(n),density:u(1)};
    const dust=new T.Points(pt,shade(`
      uniform float tim,loc,density;
      varying float gain;
      void main(){
        vec3 p=position;float ember=1.-step(.25,abs(loc-2.));
        p.y=mod(16.+p.y+tim*mix(-.175,.68,ember),15.);
        p.x+=sin(tim*.39+p.z)*.92+cos(p.y*.62+p.z)*.45;
        vec4 cam=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*cam;
        gl_PointSize=clamp(39./max(2.,-cam.z),1.5,6.)*density;
        gain=(.52+.41*sin(tim*1.4+p.x*3.))*(.36+.55*ember)*smoothstep(.1,2.,p.y)*smoothstep(0.,2.,15.-p.y);
      }`,`varying float gain;void main(){float a=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,gain*(1.-smoothstep(.05,.50,a)));}`,dustU,{transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
    dust.frustumCulled=false;scene.add(dust);
    return scenes[n]={scene,building,dustU,screenU,env,photos};
  }
  function resize(w,h){
    W=w;H=h;A=w/h;small=A<=1.1;
    const scale=Math.min(Math.max(small?1.5:1,devicePixelRatio||1),1.85,Math.sqrt(2350000/(W*H)));
    r.setSize(Math.round(W*scale),Math.round(H*scale),false);
    frames.forEach(f=>{f.samples=r.capabilities.isWebGL2&&canvas.width*canvas.height<1950000&&!small?2:0;f.setSize(canvas.width,canvas.height)});
    cu.ratio.value=A;
  }
  const corners=[vec(-4,6.25,.08),vec(4,6.25,.08),vec(4,1.75,.08),vec(-4,1.75,.08)];
  function compose(n,delta,t,target,getBox){
    const {scene,env,building,dustU,screenU,photos}=scenes[n]||make(n);
    const ww=small?Math.max(n===1?16.9:13.4,A*(n===1?24.5:21.5)):Math.max(27.4,A*17.65);
    cam.aspect=A;cam.fov=T.MathUtils.radToDeg(2*Math.atan(ww/(34*A)));
    journey[n].getPoint(Math.min(1,Math.max(0,.5+delta*.47)),cam.position);
    const dir=n===2?-1:1;
    cam.position.x+=Math.sin(t*.244+n*4)*.65*dir+driftX*.92;
    cam.position.y+=Math.sin(t*.328+n)*.18-driftY*.55;
    cam.position.z+=Math.sin(t*.22)*.36;
    if(small){cam.position.x*=.59;cam.position.y-=.47}
    cam.lookAt(0,4,.08);
    const cx=small?.5:(n===3?.702:.684),cy=small?(A>=.667?.292:(n===1?.301:.274)):.493;
    cam.setViewOffset(W,H,(.5-cx)*W,(.5-cy)*H,W,H);
    cam.updateMatrixWorld();
    env.t.value=t;env.offset.value.set(.0032*cam.position.x,.007*(cam.position.y-4));env.ar.value=A;env.phone.value=small?1:0;
    if(typeof building==='function')building(t);
    dustU.tim.value=t;dustU.density.value=canvas.width/W;screenU.boost.value=hover;
    if(films[n]){
      const {el,texture}=films[n];
      screenU.first.value=el.readyState>=2&&!lowMotion?texture:picture(photos[0]);
    }else{
      const slot=t/4.5,idx=Math.floor(slot)%photos.length;
      const current=picture(photos[idx]),upcoming=picture(photos[(idx+1)%photos.length]);
      if(current.image)screenU.first.value=current;
      screenU.second.value=upcoming;
      screenU.fade.value=upcoming.image?T.MathUtils.smoothstep(slot%1,.76,1):0;
    }
    r.setRenderTarget(target);r.render(scene,cam);
    if(getBox)return corners.map(point=>{
      const p=point.clone().project(cam);return [(p.x+1)*W*.5,(1-p.y)*H*.5]
    });
  }
  function sync(key){
    if(key===prevKey)return;
    prevKey=key;
    films.forEach((f,i)=>{if(!f)return;
      if(key.includes(String(i))&&!lowMotion){
        if(!f.el.hasAttribute('src'))f.el.src=getAsset(f.name);
        f.el.play().catch(()=>{});
      }else f.el.pause()
    });
  }
  function draw(pos,t,mouse,over){
    const a=Math.max(1,Math.floor(pos)),b=Math.min(3,a+1),k=Math.max(0,pos-a);
    const now=a+(k>=.5?1:0);
    driftX+=(mouse.x-driftX)*.06;driftY+=(mouse.y-driftY)*.06;
    mouseV=Math.max(mouseV*.89,Math.min(1,Math.hypot(mouse.x-driftX,mouse.y-driftY)));
    hover+=((over?1:0)-hover)*.13;
    sync(stopped?'':String(a)+(k>0?String(b):''));
    if(lowMotion){t=0;driftX=driftY=mouseV=0}
    let box=compose(a,pos-a,t,frames[0],now===a);
    if(k>0)box=compose(b,pos-b,t,frames[1],now===b)||box;
    cu.time.value=t;cu.from.value=frames[0].texture;cu.to.value=frames[1].texture;
    cu.k.value=k;cu.phase.value=a;cu.velocity.value=mouseV;
    cu.pointer.value.set(driftX*.5+.5,.5-driftY*.5);
    r.setRenderTarget(null);r.render(composite,quadCam);
    return box
  }
  return {resize,draw,stop(v){stopped=v;if(v)sync('')},warm(){make(1)}};
}

// Self-contained exhibition player. Only the current work owns an active media element.
function createPlayer(getAsset, captions, onToggle) {
  const paths = {
    play: '<path fill="currentColor" stroke="none" d="M6 4.5a.8.8 0 0 1 1.2-.7l13 7.5a.8.8 0 0 1 0 1.4l-13 7.5a.8.8 0 0 1-1.2-.7Z"/>',
    pause: '<path fill="currentColor" stroke="none" d="M5.5 4h4.2v16H5.5zm8.8 0h4.2v16h-4.2z"/>',
    sound: '<path d="M3 9h4l5-4v14l-5-4H3zM15.5 9a5 5 0 0 1 0 6M18.5 6a9 9 0 0 1 0 12"/>',
    mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
    close: '<path d="M5 5l14 14M5 19 19 5"/>',
    expand: '<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
    shrink: '<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',
    subs: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M6 11h6m3 0h3M6 15h2m3 0h7"/>'
  };
  const times = [[0,1],[12,3],[21.566,23],[30,32],[48.2,13],[70,31],[90.466,23],[124.5,13],[158,31],[187.4,4],[220,21],[256,13],[264.7,21],[283,4],[315,21],[355,31],[390.53,19],[430,31],[462,19],[492.5,13],[526.3,23],[557.53,3],[579,31],[614.77,3],[646.5,1],[668.93,3],[693,5],[717.93,3],[752.93,5],[778.33,1],[808,3],[837.16,5],[861.67,3],[878,1],[900,5],[917.73,1],[940.3,5],[965,3],[988.5,5]];
  const d = document.createElement('dialog');
  d.className = 'pf-player';
  d.setAttribute('data-lenis-prevent', '');
  d.setAttribute('aria-labelledby', 'pf-title');
  d.innerHTML =
    '<div class="pf-wrap"><div class="pf-head"><div class="pf-label"><span id="pf-title"></span><span class="pf-edition"></span></div><button class="pf-close" type="button" autofocus></button></div>' +
    '<div class="pf-stage"><div class="pf-art"></div><div class="pf-caption" dir="auto"></div><button type="button" class="pf-resume" aria-label="播放"></button><div class="pf-msg" role="status"></div></div>' +
    '<div class="pf-bar"><input class="pf-seek" type="range" aria-label="播放进度" value="0" min="0" step=".01" max="1">' +
    '<div class="pf-row"><button type="button" class="pf-toggle"></button><span class="pf-clock"><span class="pf-now">00:00</span><span class="pf-end"></span></span>' +
    '<button type="button" class="pf-sound"></button><input class="pf-volume" type="range" aria-label="音量" min="0" max="1" value="1" step=".01">' +
    '<button type="button" class="pf-subs"></button><button type="button" class="pf-fs"></button></div></div></div>';
  document.body.appendChild(d);
  const $ = name => d.querySelector('.pf-' + name);
  const head = d.querySelector('#pf-title'), stage = $('stage'), art = $('art'), bar = $('seek'), vol = $('volume'), fs = $('fs'), subs = $('subs'), shell = $('wrap');
  const finalCut = document.querySelector('#work-2 .pan-editions').cloneNode(true);
  finalCut.hidden = true;
  $('close').before(finalCut);
  // Pause the soundtrack before leaving for the subtitled cut. Keep the viewer's place.
  const leaveForFilm=()=>{if (soundtrack && media && !media.paused) media.pause()};
  finalCut.querySelector('a').addEventListener('click',leaveForFilm);
  finalCut.querySelector('a').addEventListener('auxclick',e=>{if(e.button===1)leaveForFilm()});
  const icon = (node, key, label) => {
    node.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">' + paths[key] + '</svg>';
    node.setAttribute('aria-label', label);
    node.title = label;
  };
  icon($('close'), 'close', '关闭播放器');
  icon($('resume'), 'play', '播放');
  icon(subs, 'subs', '字幕');
  const fmt = t => {
    const n = Math.max(0, Math.floor(t || 0));
    return [Math.floor(n / 60), n % 60].map(x => String(x).padStart(2, '0')).join(':');
  };
  function cueIndex(list, sec) {
    let left = 0, right = list.length;
    while (left < right) {
      const mid = (left + right) >>> 1;
      if (list[mid][0] > sec) right = mid;
      else left = mid + 1;
    }
    return left - 1;
  }
  let media = null, soundtrack = false, before = null, picture = 0, showSubs = true, tick = 0, waitTimer = 0;
  function clearWait() {
    clearTimeout(waitTimer);
    if (!media?.error) $('msg').textContent = '';
  }
  function buffering() {
    clearTimeout(waitTimer);
    waitTimer = setTimeout(() => {
      if (media && !media.paused && !media.error && media.readyState < 3) {
        $('msg').textContent = media.currentTime ? '正在缓冲…' : '正在加载…';
      }
    }, 450);
  }
  const cache = new Map();
  function still(k) {
    if (!cache.has(k)) {
      const pic = new Image();
      pic.className = 'pf-still';
      pic.alt = '《他乡重阳》剧照';
      pic.src = getAsset('p' + k + '.webp');
      cache.set(k, pic);
    }
    return cache.get(k);
  }
  function sync() {
    if (!media) return;
    const t = media.currentTime;
    if (Number.isFinite(media.duration) && media.duration > 0) {
      bar.disabled = false;
      bar.max = media.duration;
      bar.value = t;
      const elapsed = fmt(media.ended ? Math.round(media.duration) : t), length = fmt(Math.round(media.duration));
      bar.setAttribute('aria-valuetext', elapsed + ' / ' + length);
      bar.style.setProperty('--pf-fill', 100*t/media.duration + '%');
      $('now').textContent = elapsed;
      $('end').textContent = ' / ' + length;
    }
    if (!soundtrack) return;
    const pos = Math.max(0, cueIndex(times, t)), k = times[pos][1];
    if (k !== picture) {
      if (picture) still(picture).classList.remove('is-current');
      const pic = still(k);
      if (!pic.isConnected) art.appendChild(pic);
      pic.classList.add('is-current');
      picture = k;
      if (times[pos+1]) still(times[pos+1][1]);
    }
    const cue = captions[cueIndex(captions, t)];
    const text = cue && t < cue[1] && showSubs ? cue[2] : '';
    if ($('caption').textContent !== text) $('caption').textContent = text;
  }
  function state() {
    if (!media) return;
    const paused = media.paused || media.ended || !!media.error;
    if (paused) clearWait();
    $('resume').hidden = !paused || !!media.error;
    icon($('toggle'), paused ? 'play' : 'pause', media.error ? '重新加载' : paused ? '播放' : '暂停');
    clearInterval(tick);
    if (soundtrack && !paused) tick = setInterval(sync, 85);
    sync();
  }
  function volume() {
    if (!media) return;
    const off = media.muted || !media.volume;
    icon($('sound'), off ? 'mute' : 'sound', off ? '开启声音' : '静音');
    vol.value = off ? 0 : media.volume;
    vol.style.setProperty('--pf-fill', 100*vol.value + '%');
  }
  function updateFs() {
    const full = document.fullscreenElement === shell;
    const nativeVideo = media && !soundtrack && media.webkitEnterFullscreen;
    fs.hidden = !(document.fullscreenEnabled && shell.requestFullscreen) && !nativeVideo;
    icon(fs, full ? 'shrink' : 'expand', full ? '退出全屏' : '全屏');
  }
  function toggleFs() {
    if (document.fullscreenElement === shell) document.exitFullscreen().catch(()=>{});
    else if (document.fullscreenEnabled && shell.requestFullscreen) {
      shell.requestFullscreen().catch(() => { if (!soundtrack) media?.webkitEnterFullscreen?.(); });
    } else if (!soundtrack) media?.webkitEnterFullscreen?.();
  }
  document.addEventListener('fullscreenchange', updateFs);
  function play() {
    const current = media;
    if (current.error) {
      $('msg').textContent = '';
      current.load();
    }
    if (current.readyState < 3) buffering();
    current.play().catch(() => { if (current === media) state(); });
  }
  function toggle() {
    if (!media) return;
    if (media.paused || media.ended || media.error) play();
    else media.pause();
  }
  function mute() {
    if (!media.volume) { media.volume = 1; media.muted = false; }
    else media.muted = !media.muted;
  }
  function open(n) {
    if (media || ![1,2,3].includes(n)) return;
    const source = n === 2 ? getAsset('country.mp4') : getAsset(n === 1 ? 'reel.mp4' : 'game.mp4');
    before = document.activeElement;
    soundtrack = n === 2 && !source;
    finalCut.hidden = !soundtrack;
    head.textContent = ['', '火影跑', '他乡重阳', '薪火腾飞'][n];
    $('edition').textContent = soundtrack ? '原声版 · 剧照与字幕' : n === 1 ? 'Instagram Reels' : '纪录片';
    $('msg').textContent = '';
    $('now').textContent = '00:00';
    $('end').textContent = ' / --:--';
    $('caption').textContent = '';
    bar.value = 0;
    bar.disabled = true;
    bar.style.setProperty('--pf-fill', '0%');
    subs.hidden = !soundtrack;
    subs.setAttribute('aria-pressed', String(showSubs));
    media = document.createElement(soundtrack ? 'audio' : 'video');
    media.className = 'pf-media';
    media.playsInline = true;
    media.preload = 'auto';
    if (!soundtrack) media.poster = getAsset(n === 1 ? 'reel.jpg' : 'basket.jpg');
    media.setAttribute('aria-label', head.textContent);
    const el = media;
    for (const [events, fn] of [
      ['loadedmetadata timeupdate seeking seeked durationchange', sync],
      ['play playing pause ended', state], ['volumechange', volume],
      ['waiting', buffering], ['playing canplay', clearWait],
      ['error', () => { $('msg').textContent = '加载失败，点击画面重试'; state(); }]
    ]) {
      for (const evt of events.split(' ')) el.addEventListener(evt, () => { if (media === el) fn(); });
    }
    art.appendChild(media);
    media.src = source || getAsset('country.m4a');
    d.showModal();
    onToggle(true);
    state();
    volume();
    updateFs();
    play();
  }
  function close() {
    if (!media) return;
    if (document.fullscreenElement === shell) document.exitFullscreen().catch(()=>{});
    const old = media;
    media = null;
    clearWait();
    old.pause();
    old.removeAttribute('src');
    old.load();
    clearInterval(tick);
    if (picture) still(picture).classList.remove('is-current');
    picture = 0;
    art.replaceChildren();
    if (d.open) d.close();
    onToggle(false);
    if (before?.isConnected) before.focus({preventScroll:true});
  }
  $('close').onclick = close;
  $('toggle').onclick = stage.onclick = toggle;
  $('sound').onclick = mute;
  bar.oninput = () => { media.currentTime = +bar.value; sync(); };
  vol.oninput = () => { media.muted = false; media.volume = +vol.value; };
  fs.onclick = toggleFs;
  subs.onclick = () => { showSubs = !showSubs; subs.setAttribute('aria-pressed', String(showSubs)); sync(); };
  d.addEventListener('cancel', e => { e.preventDefault(); close(); });
  d.addEventListener('close', () => { if (!d.open) close(); });
  d.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.altKey || e.ctrlKey || e.metaKey || !media) return;
    const key = e.key.toLowerCase();
    if (key === 'escape' && document.fullscreenElement !== shell) close();
    else if (key === 'f' && !fs.hidden) toggleFs();
    else if (key === 'm') mute();
    else if (key === 'k' || key === ' ' && (e.target === $('close') || e.target.tagName !== 'BUTTON')) toggle();
    else if ((key === 'arrowleft' || key === 'arrowright') && e.target.tagName !== 'INPUT' && Number.isFinite(media.duration))
      media.currentTime = Math.max(0, Math.min(media.duration, media.currentTime + (key === 'arrowright' ? 5 : -5)));
    else return;
    e.preventDefault();
  });
  return {open, close, get active() { return !!media; }};
}

(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
const available=new Set(["basket.jpg", "country.m4a", "court.jpg", "cover-web.mp4", "cover.mp4", "cover.webp", "fallback1.jpg", "fallback1m.jpg", "fallback2.jpg", "fallback2m.jpg", "fallback3.jpg", "fallback3m.jpg", "game.mp4", "p1.webp", "p13.webp", "p19.webp", "p21.webp", "p23.webp", "p3.webp", "p31.webp", "p32.webp", "p4.webp", "p5.webp", "reel.jpg", "reel.mp4", "tease1.mp4", "tease3.mp4", "yufu.png"]);
function media(name){return available.has(name)?'media/'+name:null}
const wave=$('#wave'),intro=$('#start'),world=$('#immersive'),screen=$('#screen'),menu=$('#index'),cv=$('#scene'),flat=$('#flat'),dot=$('.bead'),
txt=$$('#chapters article'),buttons=$$('#path nav button'),header=$('#top'),footer=$('#path'),next=$('#next');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
wave.muted=true;wave.play().catch(()=>{});
const notes=['','点击播放全片　00:12','播放原声版　16:37','点击播放全片　06:55'];
const locked=()=>player.active||menu.open;
const pointer={x:0,y:0};let hover=false,last=-1,cur=0,w=innerWidth,h=innerHeight,gallery,boot=false,
goal=0,wheelEnd=0,touchStart,manualUntil=0,swipe=0,prev=0,stamp=0,freeze=false;
const player=createPlayer(media,[[2.966,3.966,"恩恩"],[21.566,24.766,"阿弥陀佛"],[25.266,26.166,"来多"],[38.666,40.766,"i'm syed hammad from Pakistan"],[41.5,43.2,"and i study in remote sensing at"],[43.2,45,"least March wuhan university"],[48.2,50.5,"i've been in China for one and a half year now"],[50.5,53.533,"and this is the first time my friends have invited me"],[53.7,56.666,"to celebrate Chongyang festival in the countryside"],[57.5,58,"oh"],[58,58.8,"this is the"],[59.2,61.066,"i've heard there are many folk"],[61.066,63.666,"traditions here that i've never seen before"],[69.866,75.6,"哈喽拜拜朋友"],[82.2,82.933,"你好"],[82.933,83.733,"哇"],[85.066,90.466,"哈哈 so the old people are going to the same place"],[90.466,91.166,"去寺庙"],[91.166,91.8,"哦去寺庙"],[91.8,92.733,"去 all the"],[93.3,94.3,"呃 Dragon king"],[96.4,97.733,"he can make rain"],[98.066,98.466,"oh"],[98.466,99.933,"for the farmer"],[100,100.566,"farmers"],[100.566,101.733,"yeah so people like"],[101.733,102.8,"pray to him"],[102.8,104.7,"uh"],[105.766,107.9,"there is so many fruit can we eat"],[112.766,114.533,"the fruit is for them"],[114.966,118.3,"yeah but we are a people of them so yes"],[119.166,120.666,"you know what in Pakistan"],[120.733,122.266,"whenever we we give something"],[122.766,124.266,"we give it to the people because"],[124.5,126,"哎你好你好你好"],[126.866,128.333,"巴基斯坦巴铁"],[128.8,130.066,"啊谢谢谢谢"],[133.266,135.266,"华佑身体健康保平安"],[136.333,138.266,"he wish you healthy"],[138.5,139.333,"oh thank you"],[139.333,140.733,"谢谢谢谢谢谢"],[141.166,142.966,"do you wish anything for him"],[142.966,146.5,"i wish that they all be happy and they grow"],[147.966,148.966,"谢谢谢谢啊"],[149.366,150.5,"谢谢谢谢谢谢"],[150.5,151.566,"很难得到啊"],[151.7,152.133,"是的"],[152.133,153.466,"这里很难得的啊"],[153.533,154.4,"哎对"],[154.4,156.933,"他们现在那边打仗也打的很厉害啊"],[157.533,158.466,"也在打仗啊"],[158.466,159.266,"they are asking"],[159.5,161.666,"is there fighting in your country"],[162.4,164.466,"啊 they think you are fighting"],[164.8,166.133,"firstly in the country"],[166.133,168.766,"no no no no no no no no no no"],[176.566,178.6,"but i don't know why they think"],[178.6,179.8,"there is a war in our country"],[180.4,181.2,"呃"],[187.4,190.366,"到那边的就大明村有庙祠庙的嘛"],[190.7,194,"把这个这个四龙四海龙王"],[194,196.066,"小镇龙王给转到那个庙里去了"],[196.066,197.333,"过个夜晚"],[197.966,199.6,"明天再给请到山上去"],[200.266,202.3,"然后呢今天晚上就在那个庙旁边啊"],[202.3,203.1,"8点钟"],[203.6,204.4,"荷花节"],[208.933,210.1,"重大的盗销"],[210.9,211.966,"3座卷头"],[212.066,213,"免费接送"],[213.666,215.266,"乌东的小屯龙啊"],[215.266,216.266,"西黑龙啊到"],[216.5,217.9,"直接到吉米双桥"],[219.4,220.2,"let's check"],[253.6,254.933,"啊"],[262.066,264.2,"uh i want to ask"],[264.7,265.966,"can i hold the flag"],[267.1,268.733,"他他想问一下"],[268.9,270.8,"他能不能举这个旗子"],[271.933,272.766,"what did you ask"],[273.133,273.933,"哦"],[273.933,274.733,"哈哦"],[274.866,276.9,"他想给你 the flag"],[276.9,277.533,"哦对"],[277.533,278.333,"i i i"],[279.3,279.866,"哦 no"],[279.866,280.933,"no no"],[281,282.733,"对 i don't i don't think they will give it"],[282.733,283.966,"because it's not their tradition"],[286.533,287.066,"对 it's OK"],[287.066,288.166,"it's OK don't don't worry"],[290.5,291.266,"i can hold it"],[291.266,293.566,"but if he doesn't want to give it's OK"],[294.066,297.133,"because you know uh some things are their tradition"],[297.4,298.966,"and i'm outsider"],[299.333,301.766,"so maybe that they don't want"],[316.266,317.066,"啊"],[318.6,319.5,"啊谢谢"],[326.933,329.266,"i think this will be the first time a"],[329.266,330.766,"foreigner is holding the flag"],[351.133,351.933,"啊"],[362,362.8,"请进"],[363.366,364.733,"哈哈哈"],[368.466,372.9,"i think China should have more milk tea like Pakistan"],[372.9,375.9,"so it it it because tea is a culture"],[376.3,379.1,"呃 which is common between both countries"],[379.466,383.766,"so maybe it can bring the two countries together"],[386.4,387.2,"嗯"],[390.533,391.333,"有人"],[391.533,392.866,"啊巴基斯坦"],[393.066,395.5,"对你们可以去地图上查一下"],[395.5,398.133,"巴基斯坦在地球上的哪个位置"],[399.666,400.733,"巴基斯坦对吧"],[401.066,404.2,"然后我们非常友好的来看一下"],[404.3,406.666,"虽然他跟我们长得是不一样对吧"],[406.733,408.366,"你看我他的肤色跟什么"],[408.366,409.733,"是不是跟我们长得不一样"],[410.333,412.133,"但他也是我们地球"],[412.133,413.533,"里面共同的一个人"],[414.3,416.466,"就是这个朋友给我们做奶茶喝啊"],[416.466,417.966,"那我们先出去了拜拜"],[417.966,418.4,"拜拜"],[418.4,420.5,"拜拜我们等着喝奶茶啊"],[420.933,421.766,"走快走"],[430.5,431.3,"这么多"],[440.133,441.666,"OK this is very boring"],[444.566,445.366,"i hope so"],[448.5,451.133,"哈哈哈"],[451.133,452.6,"我给你端端下面的"],[456.5,457.333,"谢谢"],[458.733,459.933,"哎拿座拿席子"],[460.366,461.166,"呃"],[468.7,469.5,"其实就是"],[469.5,470.3,"好吃吗"],[470.466,473.333,"他们来了解我们的这个古风文化"],[473.333,474.6,"还有我们的那个"],[474.766,476.2,"呃小镇文化"],[476.333,478.066,"那我觉得有外国人来"],[478.466,480.3,"我们大家一起"],[480.7,481.8,"和和谐谐的啊"],[481.8,482.7,"哈哈"],[482.7,484.466,"谢谢谢谢谢谢谢谢"],[484.466,485.266,"哈哈"],[486.5,487.3,"这是"],[492.5,494.2,"this is like my village"],[495.533,497.166,"so in Pakistan for example"],[497.366,498.466,"flood is a big problem"],[498.7,500.566,"every summer we have floods"],[501.1,503.066,"because of the rain and climate change"],[503.166,505.133,"and a lot of people die from it"],[505.6,506.666,"so you know"],[506.666,508.566,"i study what i study from here"],[508.566,510.966,"and i take these things back to my country"],[511.466,513.733,"and then i use this exact technique"],[513.933,517.6,"with China is using to better the country and to better"],[517.6,520.966,"the city and work for the betterment of the people"],[526.3,528.1,"胡老爷原先"],[528.1,528.9,"呃对胡公"],[528.966,532.533,"他原先是北宋时期的一个清官"],[532.8,534.333,"他的名字叫胡则"],[535.566,537.4,"他为官一任"],[537.866,538.9,"造福百姓"],[539.066,540.766,"啊那在他过世以后"],[540.866,544.133,"啊被老百姓就供奉为神"],[544.766,547.466,"然后就是希望他一直呃"],[547.466,550.066,"保佑庇护呃这帮老百姓"],[557.533,558.733,"胡公大帝你把我们这"],[558.733,561,"圣阳的这个烈火发扬了"],[561.4,562.366,"发扬出去了"],[562.6,563.8,"呃每年中秋"],[564.7,566.266,"跟重阳都是要练的"],[566.866,568.366,"这个中秋这个练练火呢"],[568.366,569.466,"就是为了纪念他"],[579.266,580.066,"哎你好"],[580.366,581.9,"是不是你要玩一下"],[582.1,582.9,"能"],[588.866,590.8,"好平呐"],[593.9,595,"啊"],[595.666,596.866,"现在我我已经退出了"],[596.866,598.333,"我在在旁边的"],[598.6,600.2,"我就安排一下就好了"],[600.2,600.566,"哦"],[600.566,602.133,"that's that's very good"],[602.266,606.466,"and he keeps everything in place it's very"],[607,607.8,"他叫"],[607.933,610,"辛苦是肯定辛苦的啊"],[610.366,613.2,"呃我们为了这个把这个东西的"],[613.4,614.766,"一点点传承下去"],[630.933,632.2,"我哋爸爸买嘅"],[646.5,648.766,"有朋自远方来"],[648.766,649.933,"不亦乐乎"],[650.2,652.933,"欢迎所有今天来到"],[652.933,654.966,"现场看焰火的朋友们"],[654.966,657.9,"特别是我们有一位呃远道"],[657.9,661,"而来的巴基斯坦的外国的友人"],[661.1,664.5,"相信神秘的焰火会让他终身难忘"],[668.933,671.2,"先有请我们的二奶奶啊"],[671.266,673.533,"给你们来一场呃舞蹈"],[684.3,684.566,"他们跳的"],[684.566,685.466,"比我好太多了"],[685.6,686.933,"我要哭了"],[692.9,694.366,"哦"],[694.733,696,"你知道在巴基斯坦"],[696,696.466,"那灯光"],[696.466,696.766,"灭了"],[696.766,697.666,"我们都说哦"],[699.966,700.6,"哦"],[700.6,701.733,"啊"],[701.766,702.866,"开心起来"],[703.4,705.6,"哦哦哦"],[708.066,711.9,"太不给力了"],[714,714.8,"啊"],[715.266,716,"重新来"],[716,717.466,"哦哦哦"],[717.933,723.066,"in China we we all happy when there's no battery no light"],[723.333,724.133,"light"],[724.733,730.4,"because it made our made our boring life have some change"],[730.566,732.4,"change OK OK"],[733.5,735.133,"in Pakistan it is the opposite"],[735.5,736.533,"when we have light"],[736.7,737.466,"we are happy"],[737.466,739.6,"because in Pakistan there is"],[740,742.733,"uh very much like no light no water"],[742.866,743.9,"感觉很热呀"],[743.933,745.766,"so it's bad if we have light"],[745.766,746.566,"we are happy"],[752.933,755.3,"i think it's more beautiful without the lights"],[756.5,758.266,"you see the true color of the fire"],[774.866,775.933,"莲回来了"],[778.333,781.8,"国家级非物质文化遗产磐安炼火"],[782.2,785.666,"它以赤脚踏过通红炭火的独特形式"],[786.066,787.7,"承载着驱灾逐疫"],[788.1,790.1,"祈福纳祥的美好愿景"],[790.333,792.366,"也体现了我们磐安人民"],[792.366,795.766,"不屈不挠勇敢无畏的精神品格"],[828.4,829.566,"养家的刀枪"],[829.733,830.5,"好"],[830.5,831.366,"全体就位"],[837.166,840.666,"小伙他端着一碗圣水"],[842.566,848.166,"是由我们的阿婆请来的圣水"],[856.166,859.366,"那么神圣的圣火即将开始"],[859.4,861.266,"我们向会徽"],[861.666,863.866,"关掉所有的灯光"],[863.966,866.133,"请所有的朋友们"],[867.366,874.333,"啊在最原始的黑暗中去观看一场最"],[874.333,879.3,"神圣的最神秘的最狂野的焰火"],[880.2,882.566,"用你们的掌声呐喊声"],[882.733,885.4,"给勇士们加油鼓励吧"],[886.266,887.066,"哦"],[887.966,890,"掌声呐喊声在哪里"],[890.566,891.366,"加油"],[892.266,893.066,"加油"],[894.166,895.7,"勇士们加油"],[898.366,899.866,"大家一起喊加油"],[899.866,900.666,"加油"],[905.333,906.6,"跟我一起喊"],[906.933,908.666,"勇士们威武"],[917.733,919.1,"看勇士们"],[919.133,921.1,"正为大家开"],[921.4,923.266,"开出一条活路"],[931.6,932.933,"走过火路"],[933.4,935.7,"未来的日子红红火火"],[937.133,938.3,"阖家欢乐"],[938.866,940.066,"呃呃"],[940.3,941.4,"i can't explain"],[943.2,944.533,"it's it's different"],[945.3,945.933,"呃 like"],[945.933,946.766,"i am excited"],[948.766,950.566,"手工火炉祝大家"],[950.966,952.466,"未来的日子里"],[952.533,953.9,"一路平坦"],[954.666,956,"无病无灾"],[965,965.733,"uh uh"],[965.733,966.166,"uh sifu"],[966.166,967.9,"uh uh when you go when you"],[968.2,972.2,"uh how do you walk uh uh knowing that it can burn you"],[972.2,973.666,"but how do you find the courage"],[974.8,976.166,"不痛的没痛的"],[976.733,977.966,"no feel no pain"],[978.3,979.1,"oh"],[980.7,981.766,"it's it's a great honor"],[981.766,984.2,"要有勇往直前的精神就不痛"],[985.066,988.3,"哎压倒一切的精神"],[988.5,990.2,"相信相信的力量"],[990.8,991.666,"相信的力量"],[991.7,992.5,"belief is belief"],[992.7,994.666,"belief oh oh oh yes yes"],[994.7,995.8,"belief is important"]],pause);
// Both entrances share the same link and code. Copy only on an explicit press.
document.querySelectorAll('.pan-copy').forEach(control=>{
  const label=control.querySelector('.pan-status'), code=control.querySelector('b');
  let reset;
  control.addEventListener('click',async()=>{
    clearTimeout(reset);
    try{
      await navigator.clipboard.writeText(code.textContent);
      label.textContent='已复制';
    }catch{
      const range=document.createRange(),sel=window.getSelection();
      range.selectNodeContents(code);
      sel.removeAllRanges();sel.addRange(range);
      let copied=false;
      try{copied=document.execCommand('copy')}catch{}
      if(copied)sel.removeAllRanges();
      label.textContent=copied?'已复制':'请复制';
    }
    reset=setTimeout(()=>label.textContent='提取码',1900);
  });
});
function pause(){
  freeze=locked()||document.hidden;
  if(freeze){clearInterval(stillPulse);screen.querySelector('video')?.pause();lenis.stop();wave.pause();gallery?.stop(true)}
  else{lenis.start();if(cur<1)wave.play().catch(()=>{});gallery?.stop(cur===0);stamp=0;if(!gallery)last=-1}
  dot.style.opacity=0;
}
function go(n,instant=false){
  if(locked())return;
  goal=Math.max(0,Math.min(n,3));let seconds=reduce||instant?0:Math.min(1.85,.99+.36*Math.abs(cur-goal));
  manualUntil=performance.now()+seconds*1000+120;
  lenis.scrollTo(goal*h,{immediate:seconds===0,duration:seconds,easing:v=>v<.5?4*v*v*v:1-(-2*v+2)**3/2,force:true});
}
function wheel(e){
  if(e.ctrlKey||e.metaKey||locked()||!e.deltaY)return;
  e.preventDefault();e.stopImmediatePropagation();
  const now=performance.now();
  if(now<wheelEnd||Math.abs(e.deltaY)<2){wheelEnd=Math.max(wheelEnd,now+115);return}
  go(goal+Math.sign(e.deltaY));wheelEnd=now+(reduce?300:950)
}
window.addEventListener('wheel',wheel,{passive:false,capture:true});
addEventListener('touchstart',e=>{if(locked()||e.touches.length!==1)return;touchStart=e.touches[0].clientY;swipe=0},{passive:true});
addEventListener('touchmove',e=>{
  if(touchStart==null||e.touches.length!==1||locked())return;
  swipe=touchStart-e.touches[0].clientY;
  if(e.cancelable&&Math.abs(swipe)>6)e.preventDefault()
},{passive:false});
addEventListener('touchend',()=>{if(!locked()&&touchStart!=null&&Math.abs(swipe)>34){const dest=goal+Math.sign(swipe);requestAnimationFrame(()=>go(dest))}touchStart=null},{passive:true});
addEventListener('touchcancel',()=>{touchStart=null});
addEventListener('keydown',e=>{
  if(locked()||e.ctrlKey||e.metaKey||e.altKey)return;
  const move={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1};
  let target=goal+move[e.key];
  if(e.key==='Home')target=0;
  if(e.key==='End')target=3;
  if(e.key===' '&&e.target.tagName!=='BUTTON')target=goal+(e.shiftKey?-1:1);
  if(Number.isFinite(target)){e.preventDefault();if(!e.repeat)go(target)}
});
if(history.scrollRestoration)history.scrollRestoration='manual';
window.scrollTo(0,0);
const lenis=new Lenis({smoothWheel:false,syncTouch:false,autoResize:false,eventsTarget:document.createElement('div')});
gsap.registerPlugin(ScrollTrigger);
const driver={step:0};
const path=gsap.to(driver,{step:3,ease:'none',paused:true});
ScrollTrigger.create({start:0,end:()=>3*h,scrub:true,animation:path,invalidateOnRefresh:false});
lenis.on('scroll',ScrollTrigger.update);
function resize(){
  w=innerWidth;h=innerHeight;
  $('#runway').style.height=(h*4)+'px';lenis.resize();gallery?.resize(w,h);
  ScrollTrigger.refresh();
  lenis.scrollTo(goal*h,{immediate:true,force:true});last=-1;stamp=0
}
window.addEventListener('resize',resize);resize();
$('#menu').onclick=()=>{menu.showModal();pause()};
$('#dismiss').onclick=()=>{menu.close();pause()};
menu.addEventListener('close',pause);
$$('[data-go]').forEach(btn=>btn.onclick=()=>{if(menu.open){menu.close();pause()}go(+btn.dataset.go)});
$('#prev').onclick=()=>go(goal-1);
next.onclick=()=>go(goal===3?0:goal+1);
screen.onpointerenter=()=>hover=true;screen.onpointerleave=()=>hover=false;
screen.onclick=()=>{if(last>0&&Math.abs(cur-last)<.23)player.open(last)};
window.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;
  pointer.x=e.clientX/w*2-1;pointer.y=e.clientY/h*2-1;
  gsap.to(dot,{x:e.clientX,y:e.clientY,duration:.42,overwrite:true,ease:'power3.out'});
  dot.style.opacity=last>0&&!locked()&&!e.target.closest('button,a')?.8:0
});
document.documentElement.addEventListener('mouseleave',()=>{pointer.x=pointer.y=0;dot.style.opacity=0});
document.addEventListener('visibilitychange',pause);
function fallback(){
  gallery?.stop(true);gallery=null;cv.style.display='none';flat.style.display='block';last=-1;boot=true;
}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
function init(){
  if(boot)return;
  if(reduce||location.protocol==='file:'||!window.WebGLRenderingContext){fallback();return}
  boot=true;
  try{
    gallery=gallery3D(cv,media,reduce);gallery.resize(w,h);gallery.warm();
  }catch(error){console.warn('3D 场景改用静态预览',error);fallback()}
}
if(window.requestIdleCallback)requestIdleCallback(init,{timeout:900});else setTimeout(init,130);
const show=(el,v)=>{el.style.opacity=v.toFixed(3);el.style.visibility=v<.002?'hidden':'visible'};
function update(p,n){
  const showWorld=ease((p-.12)/.78),active=ease((p-.56)/.41);
  world.style.visibility=p<=.0001?'hidden':'visible';
  intro.style.visibility=p>=.9999?'hidden':'visible';
  intro.inert=p>.48;header.inert=footer.inert=p<.62;
  intro.style.opacity=(1-ease((p-.03)/.72)).toFixed(3);
  if(p<1){
    const rad=showWorld*Math.hypot(w,h)*.65,edge=Math.max(0,rad-w*.12);
    world.style.maskImage='radial-gradient(circle at 50% 50%,black '+edge+'px,transparent '+rad+'px)';
    world.style.opacity=showWorld;
  }else{world.style.maskImage='none';world.style.opacity=1}
  show(header,active);show(footer,active);
  if(p>=1||reduce){if(!wave.paused)wave.pause()}
  else if(wave.paused&&!freeze)wave.play().catch(()=>{});
  txt.forEach((el,i)=>{
    const offset=i+1-p,v=1-ease((Math.abs(offset)-.06)/.37);
    show(el,v);el.style.transform=reduce?'none':'translate3d(0,'+(offset*45)+'px,0)';
    el.setAttribute('aria-hidden',String(v<.45));el.inert=v<.45
  });
  if(!gallery){flat.style.opacity=1-ease((Math.abs(p-n)-.22)/.29);flat.style.transform='scale('+(1+.1*Math.abs(p-n))+')'}
  if(last!==n){
    buttons.forEach((b,i)=>{if(i+1===n)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
    next.classList.toggle('home',n===3);
    next.setAttribute('aria-label',n===3?'返回封面':'下一页');
    $('#prompt').textContent=notes[n];
    screen.setAttribute('aria-label',n?notes[n]+' '+$('#name'+n).textContent:'播放');
    if(!gallery&&n)flat.style.backgroundImage='url("'+(media('fallback'+n+(w/h<=1.1?'m':'')+'.jpg')||media(['','yufu.png','p3.webp','court.jpg'][n]))+'")';
    if(!gallery)preparePreview(n);
    if(n===0)dot.style.opacity=0;
    last=n
  }
  const fit=1-ease((Math.abs(p-n)-.06)/.205);
  screen.hidden=!n||fit<.01;screen.style.opacity=fit;
  screen.inert=fit<.22;
  if(!p)gallery?.stop(true);else if(!freeze)gallery?.stop(false)
}
function position(box){
  const xs=box.map(c=>c[0]),ys=box.map(c=>c[1]),l=Math.min(...xs),top=Math.min(...ys);
  screen.style.left=l+'px';screen.style.top=top+'px';
  screen.style.width=(Math.max(...xs)-l)+'px';screen.style.height=(Math.max(...ys)-top)+'px';
  screen.style.clipPath='polygon('+box.map(pt=>(pt[0]-l).toFixed(1)+'px '+(pt[1]-top).toFixed(1)+'px').join(',')+')';
}
let stillPulse;
function preparePreview(n){
  clearInterval(stillPulse);
  screen.querySelector('video')?.pause();
  screen.querySelector('.film-loop')?.remove();
  if(!n||reduce)return;
  const loop=document.createElement(n===2?'img':'video');loop.className='film-loop';loop.setAttribute('aria-hidden','true');
  if(n===2){
    let id=0;const stills=['p13.webp','p1.webp','p19.webp','p3.webp','p21.webp','p5.webp'];
    loop.src=media(stills[0]);
    stillPulse=setInterval(()=>loop.src=media(stills[++id%stills.length]),4200);
  }else{
    loop.loop=loop.defaultMuted=loop.muted=loop.playsInline=true;loop.src=media('tease'+n+'.mp4');loop.play().catch(()=>{})
  }
  screen.prepend(loop);
}
function flatBox(n){
  const small=w/h<=1.1;
  const q=small?[
    [],[[105,203],[288,202],[287,306],[106,304]],[[84,169],[301,171],[301,291],[84,294]],[[90,170],[309,167],[308,296],[91,290]]
  ]:[
    [],[[790,331],[1192,328],[1188,560],[793,550]],[[791,334],[1169,339],[1168,546],[793,554]],[[840,340],[1205,333],[1202,559],[843,539]]
  ];
  return q[n].map(([x,y])=>[x*w/(small?390:1440),y*h/(small?844:900)])
}
let motion=0;
function run(ts){
  requestAnimationFrame(run);
  if(freeze)return;
  lenis.raf(ts);
  const p=driver.step<.001?0:Math.abs(driver.step-Math.round(driver.step))<.001?Math.round(driver.step):driver.step;
  const n=Math.round(p);
  if(ts>manualUntil&&Math.abs(p-n)<.02)goal=n;
  const diff=cur!==p||last!==n;
  if(p>0&&!boot)init();
  if(diff){cur=p;update(p,n)}
  if(!p||(!diff&&!gallery)||(!diff&&(ts-stamp<1000/40||reduce&&stamp)))return;
  motion+=Math.min(80,ts-(stamp||ts))*.001;stamp=ts;
  let box;
  if(gallery)try{box=gallery.draw(p,motion,pointer,hover)}catch(e){console.error(e);fallback()}
  if(n&&!screen.hidden)position(box||flatBox(n))
}
requestAnimationFrame(run)
})();
