import * as THREE from 'three';
import { gsap } from 'gsap';

export function exhibitFallback(){return `<svg class="desk-illustration" viewBox="0 0 600 500" aria-hidden="true"><ellipse cx="310" cy="424" rx="219" ry="29" fill="#0b1937"/><path d="m99 367 315-29 122 63-314 38Z" fill="#294994"/><g transform="rotate(-7 285 255)"><rect x="128" y="155" width="299" height="231" rx="12" fill="#7694f5"/><rect x="146" y="84" width="263" height="261" rx="8" fill="#f5f6f8"/><circle cx="182" cy="124" r="14" fill="#dce6fa"/><g stroke="#a8b6ce" stroke-width="7" stroke-linecap="round"><path d="M215 119h147m-192 61h190m-190 26h165m-165 26h176"/></g><rect x="169" y="258" width="135" height="32" rx="4" fill="#c6e1e5"/><path d="m128 174 149 115 150-115v212H128Z" fill="#3e5fac"/><path d="m130 378 147-117 147 117" fill="none" stroke="#9eb8f6" stroke-width="2"/></g><g transform="rotate(-24 439 270)"><circle cx="439" cy="231" r="66" fill="#9bcee1" fill-opacity=".22" stroke="#d3e3ff" stroke-width="12"/><rect x="429" y="297" width="20" height="104" rx="9" fill="#a9bfed"/><rect x="425" y="291" width="28" height="18" rx="4" fill="#edbd63"/></g><g transform="rotate(13 449 364)"><rect x="400" y="347" width="87" height="62" rx="5" fill="#3e9ba5"/><rect x="416" y="364" width="40" height="11" rx="2" fill="#e4f3f4"/></g></svg>`;}

// A single procedural exhibit. No case evidence or answers enter this scene.
export function createObservatory(host,{reduced=false,onNavigate}={}){
 let renderer;
 try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true});}
 catch{host.dataset.scene='fallback';return()=>{};}
 const canvas=renderer.domElement;canvas.className='desk-webgl';canvas.setAttribute('aria-hidden','true');
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<740?1.25:1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.shadowMap.enabled=innerWidth>=740;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.setClearColor(0,0);host.prepend(canvas);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,70);
 camera.position.set(7,5.3,10.8);camera.lookAt(0,.65,0);
 const world=new THREE.Group();world.rotation.y=-.12;scene.add(world);
 const geometries=new Set(),materials=new Set(),textures=new Set(),animations=new Set();
 const material=(color,extra={})=>{const m=new THREE.MeshStandardMaterial({color,roughness:.62,metalness:.06,...extra});materials.add(m);return m;};
 const navy=material(0x48699d),blue=material(0x93b3e9),edge=material(0x324d72),paper=material(0xf7f8fa),teal=material(0x4f8495),gold=material(0xbd9b60,{metalness:.4,roughness:.44}),chrome=material(0xa1b3c9,{metalness:.52,roughness:.36});
 const mesh=(g,m,parent=world)=>{geometries.add(g);const o=new THREE.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;};
 function box(w,h,d,m,parent=world,x=0,y=0,z=0,r=.08){
  r=Math.min(r,w/3,h/3,d/3);const s=new THREE.Shape(),a=-w/2,b=-h/2;
  s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.quadraticCurveTo(a+w,b,a+w,b+r);s.lineTo(a+w,b+h-r);s.quadraticCurveTo(a+w,b+h,a+w-r,b+h);s.lineTo(a+r,b+h);s.quadraticCurveTo(a,b+h,a,b+h-r);s.lineTo(a,b+r);s.quadraticCurveTo(a,b,a+r,b);
  const g=new THREE.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:r,bevelThickness:r,curveSegments:5});g.translate(0,0,-(d-2*r)/2);
  const o=mesh(g,m,parent);o.position.set(x,y,z);return o;
 }
 scene.add(new THREE.HemisphereLight(0xf1f5ff,0x8192a6,2.5));
 const key=new THREE.DirectionalLight(0xfffcf6,3.4);key.position.set(-4,7,8);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6});key.shadow.normalBias=.035;scene.add(key);
 const fill=new THREE.DirectionalLight(0xd6e5fa,1.8);fill.position.set(6,3,-3);scene.add(fill);
 box(6.8,.2,4.8,edge,world,0,-1.15,0,.07);box(6.6,.05,4.6,navy,world,0,-1.02,0,.015);
 // Etched copper routes sit on the top face of the desk and follow its rotation.
 const routes = new Map();
 function trace(route, color, points) {
  const path = new THREE.CurvePath();
  const vertices = points.map(([x,z]) => new THREE.Vector3(x,-.969,z));
  for (let i=1;i<vertices.length;i++) path.add(new THREE.LineCurve3(vertices[i-1],vertices[i]));
  const g = new THREE.BufferGeometry().setFromPoints(vertices);
  const ink = new THREE.LineBasicMaterial({color});
  geometries.add(g); materials.add(ink);
  world.add(new THREE.Line(g,ink));
  routes.set(route,{path,ink,color});
 }
 trace('practice',0x429daa,[[.38,2.13],[-1.55,2.13],[-2.08,1.60],[-2.4,1.60],[-2.4,1.2]]);
 trace('experiments',0x57b1c1,[[.58,2.13],[1.05,2.13],[1.53,1.65],[2.46,1.65],[2.74,1.37],[2.74,.93],[2.05,.93]]);
 trace('report',0x808dc8,[[.78,2.24],[2.51,2.24],[3.08,1.67],[3.08,-.48],[2.51,-1.05],[1.95,-1.05]]);
 const light = new THREE.MeshBasicMaterial({color:0xb5fff2});
 materials.add(light);
 const packet = mesh(new THREE.SphereGeometry(.065,10,6),light);
 packet.visible=false;
 packet.castShadow=false;
 let pulse;
 function illuminate(key) {
  pulse?.kill();
  packet.visible=false;
  const route=routes.get(key);
  if(!route)return;
  route.ink.color.setHex(0xa5fff1);
  packet.visible=true;
  const cursor={t:0};
  route.path.getPoint(0,packet.position);
  pulse=gsap.to(cursor,{t:1,duration:.62,ease:'power1.inOut',
   onUpdate:()=>route.path.getPoint(cursor.t,packet.position),
   onComplete:()=>{packet.visible=false;}
  });
 }
 const mail=new THREE.Group();mail.position.set(-.35,.3,0);mail.rotation.set(-.1,-.08,.03);mail.userData.route='practice';world.add(mail);
 // Large layered envelope and a textured letter, all physically modeled.
 box(4.15,2.75,.2,blue,mail,0,0,0,.065);
 const letterBacking=box(3.85,3.1,.07,paper,mail,0,.72,-.14,.02);
 const textureCanvas=document.createElement('canvas');textureCanvas.width=1024;textureCanvas.height=820;const c=textureCanvas.getContext('2d');
 c.fillStyle='#f5f6f8';c.fillRect(0,0,1024,820);c.fillStyle='#dce6fa';c.beginPath();c.arc(120,100,39,0,Math.PI*2);c.fill();
 c.fillStyle='#2d4c83';c.font='600 40px sans-serif';c.fillText('Campus inbox',188,113);c.fillStyle='#6a7890';c.font='27px sans-serif';c.fillText('A message worth a second look',70,216);
 c.fillStyle='#d4ddeb';for(let i=0;i<4;i++)c.fillRect(70,267+i*58,850-i*70,15);c.fillStyle='#d7e9ea';c.fillRect(70,537,360,75);c.fillStyle='#246471';c.font='28px sans-serif';c.fillText('Explore the evidence',93,584);
 const texture=new THREE.CanvasTexture(textureCanvas);texture.colorSpace=THREE.SRGBColorSpace;textures.add(texture);const tm=new THREE.MeshBasicMaterial({map:texture});materials.add(tm);
 const letter=mesh(new THREE.PlaneGeometry(3.62,2.9),tm,mail);letter.position.set(0,.74,-.095);
 const shape=new THREE.Shape();shape.moveTo(-2.03,-1.33);shape.lineTo(2.03,-1.33);shape.lineTo(2.03,1.28);shape.lineTo(0,-.12);shape.lineTo(-2.03,1.28);shape.closePath();
 const front=mesh(new THREE.ShapeGeometry(shape),navy,mail);front.position.z=.12;
 const lineM=new THREE.LineBasicMaterial({color:0xa3b9ff});materials.add(lineM);
 for(const side of [-1,1]){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(side*2,-1.25,.13),new THREE.Vector3(0,.05,.13)]);geometries.add(g);mail.add(new THREE.Line(g,lineM));}
 const lens=new THREE.Group();lens.position.set(1.95,1.15,1.15);lens.rotation.set(-.12,-.2,-.25);lens.userData.route='experiments';world.add(lens);
 mesh(new THREE.TorusGeometry(.83,.1,12,56),chrome,lens);
 const reticle=[];
 for(let i=0;i<32;i++){
  const angle=i*Math.PI/16, outer=.726, inner=i%4===0?.62:.687;
  for(const radius of [inner,outer])reticle.push(new THREE.Vector3(Math.cos(angle)*radius,Math.sin(angle)*radius,.06));
 }
 const scaleGeometry=new THREE.BufferGeometry().setFromPoints(reticle);
 const scaleInk=new THREE.LineBasicMaterial({color:0x71fff2});
 geometries.add(scaleGeometry);materials.add(scaleInk);
 lens.add(new THREE.LineSegments(scaleGeometry,scaleInk));
 const glass=material(0xb7d6ee,{transparent:true,opacity:.13,roughness:.05,metalness:.05,depthWrite:false});mesh(new THREE.CircleGeometry(.74,48),glass,lens);
 box(.21,1.5,.25,edge,lens,0,-1.47,0,.07);box(.26,.19,.29,gold,lens,0,-.86,0,.05);
 const notebook=new THREE.Group();notebook.position.set(1.95,-.76,-1.05);notebook.rotation.set(-Math.PI/2,0,-.22);notebook.userData.route='report';world.add(notebook);
 box(1.28,1.7,.18,teal,notebook);box(.85,.26,.018,paper,notebook,0,.2,.11,.006);box(.06,1.67,.02,edge,notebook,.37,0,.11,.005);
 const identity=new THREE.Group();identity.position.set(-2.4,-.79,1.2);identity.rotation.set(-Math.PI/2,0,.18);identity.userData.route='practice';world.add(identity);box(1.35,.87,.055,paper,identity);box(.35,.46,.014,blue,identity,-.33,0,.04,.004);box(.45,.055,.016,navy,identity,.2,.12,.04,.003);box(.34,.04,.016,teal,identity,.15,-.05,.04,.003);
 const floorM=new THREE.ShadowMaterial({opacity:.16});materials.add(floorM);const floor=mesh(new THREE.CircleGeometry(5,64),floorM,scene);floor.rotation.x=-Math.PI/2;floor.position.y=-1.3;
 const orbit={x:0,y:-.12};
 for(const item of [mail,lens,notebook,identity]){
  item.userData.restY=item.position.y;
  item.userData.restZ=item.rotation.z;
 }
 let disposed=false,visible=true,dirty=true,timer,activeUntil=0,hovered=null,down=null;
 const caption=host.querySelector('.scene-caption');
 if(caption)caption.textContent=reduced?'Select an object to open its workspace.':'Drag to rotate. Select an object to open its workspace.';
 const sceneEvents=new AbortController();
 const track=t=>{animations.add(t);t.eventCallback('onComplete',()=>animations.delete(t));t.eventCallback('onInterrupt',()=>animations.delete(t));return t;};
 const draw=()=>{if(!disposed&&visible&&!document.hidden){renderer.render(scene,camera);dirty=false;}};
 function wake(ms=1000){if(disposed)return;dirty=true;activeUntil=Math.max(activeUntil,performance.now()+ms);clearTimeout(timer);renderer.setAnimationLoop(()=>{if(visible&&!document.hidden)draw();});timer=setTimeout(()=>{renderer.setAnimationLoop(null);draw();},Math.max(0,activeUntil-performance.now()));}
 function resize(){if(disposed)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;const distance=Math.max(1,Math.sqrt(1.18/camera.aspect));camera.position.set(7*distance,5.3*distance,10.8*distance);camera.lookAt(0,.65,0);camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw();}
 const ro=new ResizeObserver(resize);ro.observe(host);const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible){resize();wake(100);}else renderer.setAnimationLoop(null);},{threshold:.01});io.observe(host);
 const visibility=()=>{if(document.hidden)renderer.setAnimationLoop(null);else if(visible)wake(100);};document.addEventListener('visibilitychange',visibility);
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
 function pick(e){const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);for(const hit of ray.intersectObjects([mail,lens,notebook,identity],true)){if(!hit.object.isMesh)continue;let o=hit.object;while(o&&o!==world){if(o.userData.route)return o;o=o.parent;}}return null;}
 function restoreItem(item){
  if(!item)return;
  track(gsap.to(item.position,{y:item.userData.restY,duration:.35,overwrite:'auto'}));
  track(gsap.to(item.rotation,{z:item.userData.restZ,duration:.35,overwrite:'auto'}));
  if(item===mail){
   track(gsap.to(letter.position,{y:.74,duration:.35,overwrite:'auto'}));
   track(gsap.to(letterBacking.position,{y:.72,duration:.35,overwrite:'auto'}));
  }
 }
 function clearHover(){const route=routes.get(hovered?.userData.route);if(route)route.ink.color.setHex(route.color);illuminate(null);restoreItem(hovered);hovered=null;host.dataset.hover='';}
 function setView(){
  if(reduced){world.rotation.set(orbit.x,orbit.y,0);draw();return;}
  track(gsap.to(world.rotation,{x:orbit.x,y:orbit.y,duration:.45,ease:'power3.out',overwrite:'auto'}));wake(600);
 }
 function move(e){
  if(reduced)return;
  const r=canvas.getBoundingClientRect();
  if(down&&e.pointerId===down.id){
   const dx=e.clientX-down.x,dy=e.clientY-down.y;
   if(e.pointerType==='touch'&&!down.dragged&&Math.abs(dy)>=Math.abs(dx))return;
   if(!down.dragged&&Math.hypot(dx,dy)>6){down.dragged=true;clearHover();host.dataset.dragging='true';canvas.style.cursor='grabbing';}
   if(down.dragged){
    orbit.y=THREE.MathUtils.clamp(down.yaw+dx/r.width*2.4,-1.32,1.08);
    orbit.x=THREE.MathUtils.clamp(down.pitch+dy/r.height*1.2,-.25,.4);
    track(gsap.to(world.rotation,{y:orbit.y,x:orbit.x,duration:.12,overwrite:'auto'}));wake();return;
   }
  }
  if(matchMedia('(pointer:fine)').matches){
   track(gsap.to(world.rotation,{y:orbit.y+((e.clientX-r.left)/r.width-.5)*.16,x:orbit.x+((e.clientY-r.top)/r.height-.5)*.08,duration:.5,overwrite:'auto'}));wake();
  }
  const selected=pick(e);
  if(selected===hovered)return;
  clearHover();hovered=selected;host.dataset.hover=selected?.userData.route||'';
  canvas.style.cursor=selected?'pointer':'grab';
  if(selected){
   illuminate(selected.userData.route);
   track(gsap.to(selected.position,{y:selected.userData.restY+.24,duration:.3,ease:'power2.out',overwrite:'auto'}));
   track(gsap.to(selected.rotation,{z:selected.userData.restZ+(selected===lens ? .12 : -.035),duration:.3,overwrite:'auto'}));
   if(selected===mail){
    track(gsap.to(letter.position,{y:1.04,duration:.4,overwrite:'auto'}));
    track(gsap.to(letterBacking.position,{y:1.02,duration:.4,overwrite:'auto'}));
   }
   wake();
  }
 }
 function leave(){if(reduced||down?.dragged)return;clearHover();setView();canvas.style.cursor='grab';}
 function press(e){
  if(e.button!==0)return;
  down={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:orbit.y,pitch:orbit.x,dragged:false,object:pick(e)};
  if(e.pointerType!=='touch'&&!reduced)canvas.setPointerCapture(e.pointerId);
 }
 function release(e){
  if(!down||down.id!==e.pointerId)return;
  const clicked=!down.dragged&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<6,object=down.object;
  down=null;delete host.dataset.dragging;
  if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
  canvas.style.cursor='grab';
  if(clicked&&object)onNavigate?.(object.userData.route);
 }
 function cancel(){down=null;delete host.dataset.dragging;clearHover();setView();canvas.style.cursor='grab';}
 function lost(e){e.preventDefault();host.dataset.scene='fallback';canvas.hidden=true;renderer.setAnimationLoop(null);}
 canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('pointerdown',press);canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('lostpointercapture',()=>{if(down)cancel();},{signal:sceneEvents.signal});canvas.addEventListener('webglcontextlost',lost);
 host.dataset.scene='ready';resize();
 if(!reduced){const tl=gsap.timeline();tl.from(mail.position,{y:-.2,duration:.8,ease:'power3.out'},0).from(mail.rotation,{z:-.09,duration:.8},0).from(lens.position,{y:1.65,duration:.9,ease:'power3.out'},.1).from(world.rotation,{y:.2,duration:1,ease:'power3.out'},0);track(tl);wake(1300);}else draw();
 host._desk={open(){if(reduced)return;track(gsap.to(mail.position,{y:.6,z:.45,duration:.4}));track(gsap.to(lens.position,{x:1.15,duration:.4}));wake(600);}};
 return()=>{disposed=true;pulse?.kill();clearTimeout(timer);sceneEvents.abort();ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',visibility);animations.forEach(t=>t.kill());renderer.setAnimationLoop(null);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',leave);canvas.removeEventListener('pointerdown',press);canvas.removeEventListener('pointerup',release);canvas.removeEventListener('pointercancel',cancel);canvas.removeEventListener('webglcontextlost',lost);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.forceContextLoss();canvas.remove();delete host._desk;};
}
