import * as T from 'three'
const $=id=>document.getElementById(id), S=new T.Scene(), C=new T.PerspectiveCamera(72,1,.025,85), R=new T.WebGLRenderer({antialias:true})
document.body.prepend(R.domElement);S.add(C)
function size(){C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();R.setSize(innerWidth,innerHeight);R.setPixelRatio(Math.min(1.35,devicePixelRatio))}
onresize=size;size()
const sky=0xb8c5c5;S.background=new T.Color(sky);S.fog=new T.FogExp2(sky,.062)
let seed=1916
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),j=n=>(rand()-.5)*n,V=(...a)=>new T.Vector3(...a),pi=Math.PI,sin=Math.sin,cos=Math.cos,clamp=T.MathUtils.clamp
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
const fixed=group(S),cube=new T.BoxGeometry,ball=new T.SphereGeometry(1,12,8),tube=new T.CylinderGeometry(1,1,1,12), mats=new Map
function mat(c){if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}));return mats.get(c)}
function obj(p,g,m,x,y,z,a,b,c){let o=new T.Mesh(g,mat(m));p.add(o);o.position.set(x,y,z);o.scale.set(a,b,c);return o}
const box=(p,m,...a)=>obj(p,cube,m,...a), oval=(p,m,...a)=>obj(p,ball,m,...a),cyl=(p,m,x,y,z,r,h)=>obj(p,tube,m,x,y,z,r,h,r)
function rod(p,m,a,b,r){let d=b.clone().sub(a),o=cyl(p,m,...a.clone().lerp(b,.5).toArray(),r,d.length());o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function paint(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;let t=c.getContext('2d');fn(t);let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map}
const wood=['#614838','#735747','#493b32','#81634c'].map(color=>new T.MeshLambertMaterial({map:paint(512,64,t=>{
t.fillStyle=color;t.fillRect(0,0,512,64)
for(let i=0;i<1600;i++){t.fillStyle=rand()<.6?'#130e082a':'#ecbd871c';t.fillRect(rand()*512,rand()*64,rand()*100,rand()*2)}
for(let x of [14,498])for(let y of [13,51]){t.fillStyle='#231c19';t.beginPath();t.arc(x,y,4,0,7);t.fill()}
})}))
const iron=0x323436,black=0x191916,khaki=0x686044,brass=0xc3924d,skin=0xbc7951,glow=new T.MeshBasicMaterial({color:0xffe49a})
S.add(new T.HemisphereLight(0xf3f8ff,0xffb080,1.38))
let sun=new T.DirectionalLight(0xffe3ba,2.05);sun.position.set(-4,7,-5);S.add(sun)
function sign(x,y,z,str,w,ang=0){let m=new T.MeshBasicMaterial({map:paint(512,110,t=>{t.fillStyle='#322b21';t.fillRect(0,0,512,110);t.strokeStyle='#cca974';t.lineWidth=4;t.strokeRect(7,7,498,96);t.fillStyle='#ffebbd';t.textAlign='center';t.font='bold 67px Consolas';t.fillText(str,256,77,480)})});let o=box(fixed,m,x,y,z,w,w*.215,.065);o.rotation.y=ang;o.rotation.z=j(.07)}
const halo=paint(128,128,t=>{let g=t.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff5d3');g.addColorStop(.22,'#ffad4688');g.addColorStop(1,'#ff7c1000');t.fillStyle=g;t.fillRect(0,0,128,128)})
function lamp(p,x,y,z,k=1){cyl(p,black,x,y+.145,z,.14,.065);cyl(p,glow,x,y,z,.083,.24);cyl(p,black,x,y-.14,z,.11,.05)
let a=new T.Sprite(new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,depthWrite:false}));a.position.set(x,y,z);a.scale.setScalar(1.45*k);p.add(a)}
const bag=new T.SphereGeometry(1,12,8)
let pos=bag.attributes.position
for(let i=0;i<pos.count;i++){let v=V().fromBufferAttribute(pos,i);pos.setXYZ(i,...v.toArray().map(x=>Math.sign(x)*Math.pow(Math.abs(x),.54)))}
bag.computeVertexNormals()
for(let s of [-1,1]){
box(fixed,0x372d26,s*4.45,.42,-14,4,2.05,40)
for(let i=-2;i<14;i++){
let z=-i*2.6
for(let h=0;h<6;h++)box(fixed,wood[Math.floor(rand()*4)],s*(2.39+j(.05)),h*.248+.06,z,2.59,.232,.115).rotation.y=pi/2
box(fixed,wood[2],s*2.22,.75,z+1.3,1.92,.2,.2).rotation.z=1.57+j(.09)
for(let h=0;h<2;h++)for(let n=0;n<3;n++)obj(fixed,bag,[0x77674e,0x928267,0x554e3b][Math.floor(rand()*3)],s*(2.49+j(.14)),1.53+h*.25+j(.055),z+n*.87-.87+h*.42,.38,.165,.465).rotation.y=j(.24)
if(i%2===0){rod(fixed,black,V(s*2.8,1.45,z),V(s*2.62,2.64,z),.048)
for(let n=0;n<2;n++)for(let k=0;k<12;k++){let a=q=>V(s*2.65,2.54-.29*n-.22*sin(pi*q/12),z-q*5.2/12);rod(fixed,black,a(k),a(k+1),.011);rod(fixed,black,a(k).add(V(.04,.07,.05)),a(k).add(V(-.04,-.07,-.05)),.012)}}
let a=V(s*(4+rand()*8),1,z),b=a.clone().add(V(j(2),2+rand()*6,j(1)));rod(fixed,0x352e29,a,b,.13)
for(let k=0;k<6;k++){let v=a.clone().lerp(b,rand()*.6+.35);rod(fixed,0x352e29,v,v.clone().add(V(j(3),rand()*1.8,j(2))),.045)}
}}
for(let z of [-4,-14,-24,-30]){
for(let s of [-1,1]){box(fixed,wood[1],2*s,1,z,2.7,.22,.24).rotation.z=1.57;rod(fixed,wood[2],V(2*s,1.52,z),V(1.35*s,2.19,z),.105)}
box(fixed,wood[2],0,2.27,z,4.6,.27,.32)
lamp(fixed,-1.29,1.96,z+.19);let light=new T.PointLight(0xff8c35,4,4);light.position.set(-1.28,1.67,z+.42);S.add(light)
sign(.27,2.26,z+.21,({'-4':'B COMPANY','-14':'SUPPORT','-24':'SIGNALS','-30':'H.Q.'})[z],1.7)}
for(let z of [4,-32])for(let h=0;h<10;h++)box(fixed,wood[h%4],0,.24*h,z,5,.23,.2)
const beans=new T.SphereGeometry(1,10,7),bp=beans.attributes.position
for(let i=0;i<bp.count;i++)bp.setZ(i,bp.getZ(i)+.51*bp.getX(i)**2)
beans.computeVertexNormals()
const glaze=new T.MeshPhongMaterial({shininess:29,specular:0xfabfa9})
let soup=group(S)
box(soup,new T.MeshPhongMaterial({color:0x972507,specular:0x9e6248,shininess:20}),0,-.12,-14,5,.24,36)
let palette=[0xee7324,0xe55616,0xf88330,0xcb460e,0xf9822e]
const mass=new T.InstancedMesh(beans,glaze,28000),tmp=new T.Object3D
let count=0
for(let z=-32;z<4;z+=.083)for(let x=-2.32;x<2.32;x+=.114){
let r=.061+rand()*.023
tmp.position.set(x+j(.052),j(.035)+.023*sin(x*5+z*2)+.015*cos(z*6)+.08*Math.pow(Math.abs(x)/2.32,9),z+j(.052))
tmp.rotation.set(j(1.6),j(6),j(.85));tmp.scale.set(r,r*.52,r*.63);tmp.updateMatrix();mass.setMatrixAt(count,tmp.matrix);mass.setColorAt(count++,new T.Color(palette[Math.floor(rand()*5)]))}
const clock={value:0},feet={value:V()}
glaze.onBeforeCompile=s=>{
 s.uniforms.wTime=clock;s.uniforms.boot=feet
 s.vertexShader='uniform float wTime; uniform vec3 boot; varying float shade;\n'+s.vertexShader.replace('#include <project_vertex>',`
 vec3 spot=instanceMatrix[3].xyz;
 float dist=length(spot.xz-boot.xz);
 float wave=0.011*sin(spot.z*3.+wTime*2.+spot.x)+0.038*sin(dist*11.-wTime*7.)*max(0.,1.-dist*.66);
 vec4 mvPosition = instanceMatrix * vec4(transformed,1.);
 shade=clamp(.71+(mvPosition.y-spot.y)*11.,.38,1.);
 shade*=1.-.45*smoothstep(1.66,2.36,abs(spot.x));
 mvPosition.y+=wave;
 mvPosition=modelViewMatrix*mvPosition;
 gl_Position=projectionMatrix*mvPosition;`)
 s.fragmentShader='varying float shade;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=shade;\n#include <opaque_fragment>')
}
mass.count=count;soup.add(mass)
let men=[]
for(let [x,z] of [[-1.52,-2.5],[1.55,-10],[-1.55,-17],[1.53,-26]]){
let p=group(S,x,0,z);men.push(p);p.rotation.y=-Math.sign(x)*.78
obj(p,bag,khaki,0,.24,0,.295,.4,.18)
for(let s of [-1,1]){
box(p,0x413521,.155*s,.33,.17,.066,.57,.05).rotation.z=-s*.19
box(p,0x59452d,.18*s,.24,.203,.2,.15,.076)
let a=V(s*.27,.51,0),b=V(s*.38,.28,.14),d=V(s*.19,.45+s*.055,.35)
rod(p,khaki,a,b,.098);rod(p,khaki,b,d,.089);oval(p,skin,...d.toArray(),.074,.067,.075)}
rod(p,wood[1],V(-.48,.32,.35),V(.47,.53,.35),.061);rod(p,black,V(.39,.52,.35),V(.79,.61,.35),.027)
cyl(p,0x504934,0,.61,0,.151,.095)
oval(p,skin,0,.779,0,.149,.19,.155)
oval(p,skin,0,.758,.156,.03,.042,.032)
oval(p,black,0,.697,.139,.062,.019,.012)
for(let s of [-1,1]){oval(p,black,.062*s,.801,.144,.016,.013,.012);box(p,0x422e21,.061*s,.832,.143,.068,.015,.02).rotation.z=s*.25;box(p,0x57442c,s*.114,.736,.097,.016,.205,.023).rotation.z=-s*.37}
oval(p,0x464632,0,.895,0,.235,.024,.239);oval(p,0x54513b,0,.91,0,.178,.112,.183)}
let rat=group(S,1,.07,-1.65)
cyl(rat,iron,0,0,0,.246,.083);cyl(rat,0xaba89a,0,.04,0,.25,.024)
const mouseBody=group(rat),kick=V()
let ratShot=false,rock=0
oval(mouseBody,0x483633,0,.145,0,.132,.096,.083);oval(mouseBody,0x59403b,-.122,.174,0,.084,.067,.061)
for(let s of [-1,1]){oval(mouseBody,0xb97668,-.094,.229,s*.041,.027,.036,.02);oval(mouseBody,black,-.156,.19,s*.046,.011,.011,.011)}
rod(mouseBody,0xc48478,V(.1,.12,0),V(.334,.076,.086),.01)
let shells=[]
for(let [x,z] of [[.54,-6.4],[-.96,-12.6],[1,-20],[-.53,-27.6]]){
let p=group(S,x,0,z);p.rotation.z=x*.32;shells.push(p)
cyl(p,iron,0,.345,0,.204,.88);oval(p,iron,0,.78,0,.204,.32,.204);cyl(p,brass,0,1.072,0,.066,.091)
for(let y of [.21,.73])cyl(p,0xe89b22,0,y,0,.21,.07)
cyl(p,0xb32d14,0,.51,0,.209,.19);lamp(p,0,1.2,0,.63)}
box(fixed,wood[0],0,.25,-31,.96,.79,.65)
box(fixed,0x3c4331,0,.82,-31,.65,.41,.36)
cyl(fixed,black,0,1.11,-31,.051,.64).rotation.z=1.57
for(let s of [-1,1])cyl(fixed,black,s*.26,1.064,-31,.094,.137)
sign(0,1.62,-31.74,'FIELD TELEPHONE',2.1)
function batch(p){
p.updateMatrixWorld(true);let groups=new Map
p.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;let k=o.geometry.id+'-'+o.material.id;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(o)})
for(let list of groups.values()){if(list.length<2)continue;let m=new T.InstancedMesh(list[0].geometry,list[0].material,list.length),inv=p.matrixWorld.clone().invert();list.forEach((o,i)=>{m.setMatrixAt(i,inv.clone().multiply(o.matrixWorld));o.removeFromParent()});p.add(m)}}
batch(fixed);men.forEach(batch)
const gun=group(C),steel=new T.MeshPhongMaterial({color:0x353634,specular:0x939fa2,shininess:18,fog:false})
box(gun,wood[0],0,-.042,-.43,.107,.135,.87)
cyl(gun,steel,0,.037,-.657,.028,.87).rotation.x=pi/2
box(gun,wood[1],0,.01,-.696,.086,.079,.527)
box(gun,steel,0,.041,-.238,.099,.078,.34)
for(let z of [-.94,-.68,-.44])box(gun,steel,0,.002,z,.11,.131,.038)
for(let s of [-1,1])box(gun,steel,s*.038,.105,-.378,.018,.07,.056)
box(gun,iron,0,.089,-.98,.014,.071,.026)
let bolt=group(gun);cyl(bolt,steel,0,.086,-.213,.03,.21).rotation.x=pi/2
rod(bolt,steel,V(.032,.079,-.18),V(.133,.035,-.14),.015);oval(bolt,steel,.134,.035,-.14,.033,.033,.033)
rod(gun,khaki,V(-.29,-.42,-.29),V(-.068,-.133,-.61),.097)
oval(gun,0x815231,-.037,-.098,-.618,.094,.076,.107)
for(let i=0;i<4;i++)oval(gun,0x975d38,.049,-.064,-.69+i*.045,.032,.059,.025)
let flash=oval(gun,glow,0,.045,-1.15,.1,.1,.21)
gun.traverse(o=>{if(o.isMesh){
o.material=o.material.clone()
o.material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngl_Position.z=gl_Position.z*.1-gl_Position.w*.8;')}
}})
let particles=[],pool=new T.InstancedMesh(beans,glaze,1200);pool.frustumCulled=false;S.add(pool)
function spray(x,y,z,n,v){for(let i=0;i<n;i++)particles.push({x,y,z,a:j(v),b:rand()*v+.7,c:j(v),r:.032+rand()*.059});if(particles.length>1200)particles.splice(0,particles.length-1200)}
for(let i=0;i<1200;i++)pool.setColorAt(i,new T.Color(palette[i%5]))
let wind,ac,noise,muted=false
function sound(freq,dur,vol,tone=false,end=50){
if(!ac||muted)return
let t=ac.currentTime,g=ac.createGain(),a=tone?ac.createOscillator():ac.createBufferSource(),f=ac.createBiquadFilter()
if(!tone)a.buffer=noise
let b=tone?a.frequency:f.frequency;b.setValueAtTime(freq,t);b.exponentialRampToValueAtTime(end,t+dur)
g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);a.connect(tone?g:f);if(!tone)f.connect(g);g.connect(ac.destination);a.start(t);a.stop(t+dur)}
function boom(){sound(2600,1.6,.7);sound(99,1,.29,true,23)}
function slop(){sound(1200,.42,.22);sound(146,.16,.075,true,370)}
let keys={},playing=false,won=false,yaw=0,pitch=-.22,t=0,run=0,step=0,shake=0,reload=0,ammo=5,cool=0,aim=false,zoom=0,level=0,msg=0,whistled=false,barrage=6,kills=0
const player=V(0,1.09,1.4),ray=new T.Raycaster()
function say(s,d=4){$('line').textContent=s;msg=d}
function load(){if(!reload&&ammo<5){reload=1.6;sound(3300,.32,.2)}}
function shoot(){
if(!playing||reload||cool>0)return
if(!ammo)return load()
ammo--;cool=.81;shake=.034;sound(9100,.39,.85);sound(145,1,.24,true,33)
ray.setFromCamera({x:0,y:0},C)
let d=ray.ray.direction,o=ray.ray.origin,dist=d.y<0?(level-o.y)/d.y:100
dist=Math.min(dist,d.x?(Math.sign(d.x)*2.28-o.x)/d.x:100,d.z?((d.z<0?-31.9:3.9)-o.z)/d.z:100)
let targets=shells.filter(p=>p.visible)
targets.push(rat)
let hit=ray.intersectObjects(targets,true).find(h=>h.object.isMesh)
if(hit&&hit.distance<dist){
let p=hit.object.parent
if(p===mouseBody||p===rat){
 rock=1
 if(p===mouseBody){
  ratShot=true;S.attach(mouseBody);kick.copy(d).multiplyScalar(1.75);kick.y=2.85
  sound(1850,.19,.12,true,640)
  say('SGT. BELL   /   That was our best swimmer.',2.7)
 }else sound(2300,.42,.14,true,1820)
 spray(...hit.point.toArray(),24,1.8)
 return
}
p.visible=false;kills++;level+=.055;boom();shake=.13
spray(p.position.x,.59,p.position.z,520,8.5)
say(['','SGT. BELL   /   This trench should not be full of beans!','SAPPER   /   That one was full of them too, sir.','SGT. BELL   /   Is the level going UP?','SIGNALS   /   Get on the telephone. Tell them to stop firing!'][kills])
}else{let a=ray.ray.at(dist,V());if(a.y<=level+.01)spray(a.x,level,a.z,78,3);else sound(420,.24,.14)}
}
function start(){
if(won){location.reload();return}
if(!ac){ac=new AudioContext;noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=rand()*2-1
let air=ac.createBufferSource(),filter=ac.createBiquadFilter();air.buffer=noise;air.loop=true;filter.frequency.value=360;wind=ac.createGain();air.connect(filter);filter.connect(wind);wind.connect(ac.destination);air.start()}
ac.resume();wind.gain.value=muted?0:.09;playing=true;$('intro').style.display='none';$('hud').style.display='block'
if(!run)say('SGT. BELL   /   Four duds in the trench. Shoot them clear!',4)
try{R.domElement.requestPointerLock()?.catch(()=>{})}catch{}
}
function pause(){
if(wind)wind.gain.value=0;playing=false;aim=false;keys={};$('intro').style.display='block';$('hud').style.display='none';$('action').textContent=won?'↻   PLAY AGAIN':'▶   RESUME';if(document.pointerLockElement)document.exitPointerLock()}
$('intro').onclick=start
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&playing)pause()}
onblur=()=>{if(playing)pause()}
onmousemove=e=>{if(playing&&(document.pointerLockElement||e.buttons&4)){yaw-=e.movementX*.0021*(1-zoom*.48);pitch=clamp(pitch-e.movementY*.0021*(1-zoom*.48),-1.49,1.36)}}
onmousedown=e=>{if(playing){if(e.button===0)shoot();if(e.button===2)aim=true}}
onmouseup=e=>{if(e.button===2)aim=false}
oncontextmenu=e=>e.preventDefault()
onkeyup=e=>keys[e.code]=false
onkeydown=e=>{
keys[e.code]=true;if(e.repeat)return
if(!playing){if(e.code==='Enter')start();return}
if(e.code==='Escape')pause()
if(e.code==='KeyR')load()
if(e.code==='Space')shoot()
if(e.code==='KeyM'){muted=!muted;wind.gain.value=muted?0:.09;say(muted?'Sound off':'Sound on',1)}
if(e.code==='KeyE'&&player.z<-28.7){
if(kills<4)return say('The line is down. Clear the remaining shells.')
won=true;pause();$('title').innerHTML='LINE<br>HELD';$('tag').textContent='4 SHELLS CLEARED   /   '+Math.ceil(run)+' SEC';$('help').textContent='H.Q.   /   “We can hear you perfectly, Sergeant. Why is there sauce coming out of the receiver?”';sound(830,.6,.1,true,630)
}}
let last=performance.now()
let painted=0;function frame(now){
requestAnimationFrame(frame)
if(!playing&&now-painted<42)return;painted=now;let dt=Math.min(.06,(now-last)/1000);last=now;t+=dt
let moving=0
if(playing){
run+=dt;msg-=dt;if(msg<0)$('line').textContent=''
let key=k=>+!!keys[k]
yaw+=dt*1.75*(key('ArrowLeft')-key('ArrowRight'));pitch=clamp(pitch+dt*(key('ArrowUp')-key('ArrowDown')),-1.49,1.36)
let x=key('KeyD')-key('KeyA'),z=key('KeyS')-key('KeyW'),speed=dt*(keys.ShiftLeft?3.7:2.15)/Math.max(1,Math.hypot(x,z))*(1-.55*zoom)
moving=x||z
player.x=clamp(player.x+(x*cos(yaw)+z*sin(yaw))*speed,-1.59,1.59)
player.z=clamp(player.z+(z*cos(yaw)-x*sin(yaw))*speed,-30.18,3.39)
for(let p of [...men,...shells.filter(s=>s.visible)]){
let a=player.x-p.position.x,b=player.z-p.position.z,l=Math.hypot(a,b)
if(l<.61){if(Math.abs(p.position.x)>1.4)player.x=p.position.x-Math.sign(p.position.x)*Math.sqrt(.61**2-b*b);else{player.x+=a*(.61/l-1);player.z+=b*(.61/l-1);player.x=clamp(player.x,-1.59,1.59)}}}
if(moving){let old=step;step+=speed*3.9;if(Math.floor(step/pi)>Math.floor(old/pi)){slop();spray(player.x-.45*sin(yaw),level,player.z-.45*cos(yaw),21,1.8)}}
if(reload>0){reload-=dt;if(reload<=0){ammo=5;reload=0;sound(5000,.18,.14)}}
if(cool>.51&&cool-dt<=.51)sound(4800,.17,.16)
cool=Math.max(0,cool-dt);shake*=Math.exp(-dt*6)
if(barrage<1.25&&!whistled){whistled=true;sound(1680,1.34,.055,true,330)}
if((barrage-=dt)<0){whistled=false;barrage=7+rand()*5;boom();shake=.061;spray(j(3),level,clamp(player.z-5*cos(yaw),-31,3),310,9)}
let next=shells.filter(p=>p.visible).sort((a,b)=>a.position.distanceTo(player)-b.position.distanceTo(player))[0]
let goal=next?next.position:V(0,1,-31),angle=Math.atan2(player.x-goal.x,player.z-goal.z)-yaw
$('order').textContent=(next?'CLEAR DUDS   '+kills+' / 4':'FIELD TELEPHONE')+'   '+(cos(angle)>.87?'↑':sin(angle)>0?'←':'→')+' '+Math.round(goal.distanceTo(player))+' m'
if(player.z<-28.7&&kills===4)say('[ E ]   Call headquarters',.15)
$('ammo').textContent=reload?'RELOADING':ammo?'● '.repeat(ammo)+' / 5':'R   RELOAD'
zoom+=((aim&&!reload?1:0)-zoom)*Math.min(1,dt*13)
}
soup.position.y+=(level-soup.position.y)*dt*2
men.forEach((p,i)=>{p.position.y=sin(t*2+i)*.022+soup.position.y*.6;p.position.y-=Math.min(.37,shake*5);p.rotation.z=.06*sin(t*2+i)+Math.sign(p.position.x)*shake*3})
rat.position.set(.84+.46*sin(t*.75),.089+soup.position.y+sin(t*3)*.022,-1.53+.3*cos(t));rat.rotation.z=sin(t*3)*.09+rock*.32*sin(rock*16)
if(playing){
 rock=Math.max(0,rock-dt*1.6)
 if(ratShot&&mouseBody.visible){
  kick.y-=dt*9.81;mouseBody.position.addScaledVector(kick,dt)
  mouseBody.rotation.x+=dt*9;mouseBody.rotation.z+=dt*5
  if(mouseBody.position.y<soup.position.y-.09){
   mouseBody.visible=false;slop();spray(mouseBody.position.x,soup.position.y,mouseBody.position.z,105,3.1)
  }
 }
}
C.position.copy(player);C.position.y+=sin(t*1.7)*.009+sin(step)*.034+j(shake)
C.rotation.set(pitch+j(shake*.42),yaw,cos(step*.5)*.009,'YXZ')
C.fov=72-zoom*26;C.updateProjectionMatrix()
gun.position.set(.237*(1-zoom),-.246+.098*zoom+sin(step)*.01-Math.sin(reload*pi/1.6)*.32,-.024+Math.max(0,cool-.65)*.66)
gun.rotation.set(Math.max(0,cool-.68)*.86,-.126*(1-zoom),sin(reload*pi/1.6)*.69)
bolt.position.z=.099*Math.max(0,1-Math.abs(cool-.39)*5)
flash.renderOrder=21;flash.visible=cool>.741
particles=particles.filter(p=>{p.x+=dt*p.a;p.y+=dt*p.b;p.z+=dt*p.c;p.b-=dt*10;return p.y>=soup.position.y-.05})
particles.forEach((p,i)=>{tmp.position.set(p.x,p.y,p.z);tmp.rotation.set(t*6,i,t*7);tmp.scale.set(p.r,p.r*.57,p.r*.68);tmp.updateMatrix();pool.setMatrixAt(i,tmp.matrix)})
pool.count=particles.length;pool.instanceMatrix.needsUpdate=true
clock.value=t;feet.value.copy(player);R.render(S,C)
}
requestAnimationFrame(frame)
