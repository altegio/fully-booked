/* © 2026 Altegio. All rights reserved. Fully Booked: the 3D salon, sound, controls and screens. The rules live in game.js. */
{
const $=i=>document.getElementById(i),T=THREE,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,PI=Math.PI;
const COL={cut:'#ffc81a',colour:'#ff3d8b',nails:'#19b8ff',call:'#ff4b3a',wa:'#1fcf6b',dm:'#a45bff',door:'#ff8a1f'};
const PALE={cut:'#fff0b8',colour:'#ffc4dc',nails:'#bfeaff'},HUE={cut:'yellow',colour:'pink',nails:'blue'};
const PERK={online:'#17115a',robot:'#7a3cff',waitlist:'#ff7a1f',deposit:'#1fcf6b'};
/* the Altegio logo, 800 by 245: the square mark and the word */
const LOGO={mark:'M-10.8 122.4L-10.8 -10.8L394.6 -10.8L800 -10.8L800 122.4L800 255.7L394.6 255.7L-10.8 255.7L-10.8 122.4zM191.9 243.9C207.8 242.5 217.8 240.1 223.9 236.1C227.6 233.7 228.8 232.8 231.3 230.3C239.5 222.2 243.1 211.7 244.8 191.8C246.1 175.2 246.1 69.6 244.8 53.4C243 32.7 239.5 22.7 231 14.3C222.5 5.9 212.2 2.5 189.8 0.8C182.2 0.2 65.2 0.2 57.2 0.8C35 2.4 24.2 6 15.5 14.6C6.7 23.4 3 35.7 1.8 59.3C0.8 77 1.1 178.2 2.1 191.4C4.5 224.3 15.2 237.8 42.3 242.5C46.7 243.2 52.6 243.8 64.3 244.4C65.3 244.5 93.1 244.5 126.2 244.4C178.6 244.4 187.1 244.3 191.9 243.9zM64 230.8C24.4 229.4 16.8 221.9 15.2 182.6C14.9 172.8 14.9 72.3 15.2 62.4C16.4 32 21.3 22.2 37.4 17.4C42.1 16 46.1 15.4 58.1 14.3C63.3 13.8 168.2 13.6 180.5 14C217.2 15.3 226.4 20.9 230.1 44.1C231.9 55.8 231.9 54.7 231.9 122C231.9 185.4 231.9 186.4 230.7 196.7C227.5 223.3 218.6 229.5 181.5 230.8C172.4 231.2 73.4 231.1 64 230.8zM111 189.6C111.3 189.3 113.1 186.4 115 183.2C116.8 180 118.7 176.7 119.2 175.9C120 174.5 120.8 173.1 122.5 170.1C122.9 169.3 122.9 168.9 122.7 168.5C122.4 168 121.1 167.9 87 167.9L51.5 167.9L50.6 169.1C50.2 169.7 49.5 170.7 49.2 171.2C48.9 171.8 47 175.1 45 178.6C38.9 189.2 38.8 189.3 40.2 189.8C40.6 190 55.6 190.1 75.6 190.1C108.3 190.1 110.4 190.1 111 189.6zM206.4 189.8C206.8 189.6 207.3 189.2 207.5 188.7C208 187.8 208 187.9 202.6 178.6C200.7 175.3 197.6 169.9 195.7 166.5C193.8 163.2 191.9 159.9 191.4 159.3C191 158.6 190.7 158 190.7 158C190.7 157.9 189.8 156.3 188.7 154.4C187.6 152.6 185.2 148.3 183.3 145C179.9 139.1 175.4 131.3 166.4 115.8C163.9 111.5 160.9 106.2 159.7 104.2C154.4 95 150.5 88.2 149.8 87.1C149.4 86.4 149.1 85.9 149.1 85.8C149.1 85.7 148.2 84.1 147.1 82.3C144.5 77.8 138.8 67.9 137.8 66.1C137.4 65.4 135.3 61.8 133.2 58.2C131.1 54.6 128.5 50 127.4 48.1C126.2 46 125.1 44.4 124.7 44.2C123.7 43.8 122.7 44.1 122.2 44.9C121.5 46.1 114.4 58.3 112.9 60.9C111.8 62.9 107.3 70.6 103 78.1C102.3 79.2 101.3 81 100.6 82.2C100 83.3 98.5 85.9 97.3 88C90.6 99.4 87.9 104.3 87.9 104.9C87.9 105.6 89.3 108.1 97.3 121.8C108.9 141.9 111.1 145.7 113.6 150.1C118.4 158.5 121.9 164.6 125.4 170.6C127.3 173.9 130.4 179.2 132.3 182.5C136.6 189.9 136.2 189.4 136.9 189.8C137.8 190.2 205.3 190.2 206.4 189.8z',word:'M-10.8 122.4L-10.8 -10.8L394.6 -10.8L800 -10.8L800 122.4L800 255.7L394.6 255.7L-10.8 255.7L-10.8 122.4zM639.7 194.6C657.5 192.2 667.9 183.3 671.6 167.3C672.3 164.5 672.3 164.5 672.4 124.4L672.5 84.4L664.3 84.5L656.2 84.6L656.1 88.8L656 93.1L654.1 91.4C644.6 82.6 629.9 80.3 616.6 85.6C602.7 91.2 594.4 104.1 593.8 121C593.1 143 606 159.3 626.4 161.8C637 163.2 647.2 160 654.2 153.3L656.1 151.4L655.9 157.5C655.8 163 655.7 163.8 655 166C652.5 173.8 646.3 178.3 637 179.3C625.6 180.6 615.4 176.6 611.7 169.5L611.4 168.8L602.7 168.8L594 168.8L594.1 170.1C595.1 175.8 601.1 184 607.7 188.3C612.4 191.5 620.2 194.1 626.5 194.7C629.3 194.9 637.6 194.9 639.7 194.6zM367 161.5C373.4 160.2 378.3 157.8 382.3 153.9C383.6 152.8 384.7 151.8 384.8 151.8C384.9 151.8 385 153.7 385 156L385 160.2L393.3 160.2L401.5 160.2L401.4 122.4L401.3 84.6L393.3 84.6L385.2 84.6L385.1 88.7C385 90.9 384.9 92.8 384.8 92.8C384.7 92.8 383.8 92 382.7 91C368.4 77.9 343.6 80.8 331.6 97.1C323.7 107.8 321.6 123.2 326.2 137.4C327.1 140.1 329.5 144.9 330.7 146.6C331.2 147.2 331.8 148.1 332.1 148.5C333.7 151 339.1 155.5 343.2 157.7C349.8 161.3 360 162.9 367 161.5zM553 161.5C560.9 160.2 567.4 157.4 572.8 152.8C577 149.2 580.8 143.6 581.9 139.3C582.7 136.2 583.4 136.5 574.4 136.5L566.5 136.5L565.6 138C561.8 143.9 552.6 147.3 543 146.4C532.4 145.3 524.8 137.8 522.9 126.6L522.7 125.4L552.9 125.4L583 125.4L582.8 121.2C582 103.3 571.7 89 556.4 84.6C533.9 78 512.4 90.1 507.2 112.3C502.5 132.7 512.7 152.7 531.3 159.5C537.7 161.8 546.2 162.6 553 161.5zM765.4 161.5C779.8 159 790.6 150.4 795.8 137.1C799.9 126.8 799.4 114.4 794.4 104.5C787.6 90.8 774.5 82.9 758.7 82.8C731.9 82.8 713.8 106.9 720.7 133.6C723.6 145 733.1 155.4 744.3 159.4C751.1 161.8 759 162.6 765.4 161.5zM434.7 106.4L434.7 52.7L426.5 52.7L418.3 52.7L418.3 106.4L418.3 160.2L426.5 160.2L434.7 160.2L434.7 106.4zM497 152.6L497 144.9L485.3 144.8C472 144.7 471.6 144.6 469.6 142.5C467.8 140.5 467.9 140.9 467.7 119.4L467.6 99.7L482.2 99.6L496.9 99.5L496.9 92L496.9 84.6L482.3 84.5L467.7 84.4L467.7 68.7C467.7 60 467.6 53 467.5 53C467.3 53 465.5 54 457.2 59.2L451.4 62.8L451.3 99.3C451.2 143.7 451.2 144.9 454.2 151.1C456.8 156.4 461.9 159.1 470.4 159.8C472.1 160 478.8 160.1 485.3 160.1L497 160.2L497 152.6zM706 122.3L706 84.4L697.9 84.4L689.8 84.4L689.8 122.3L689.8 160.2L697.9 160.2L706 160.2L706 122.3zM360.3 146.4C348.7 145 340.7 135.4 340.7 122.5C340.7 110.7 347.1 101.6 357.2 98.9C359.6 98.2 366.2 98.1 368.6 98.7C379.5 101.4 386.3 112.5 385 125.4C383.6 139.2 373.4 147.8 360.3 146.4zM629.2 146.4C622.3 145.1 616.5 140.8 613.4 134.6C609.8 127.4 609.7 118.2 613 110.9C615.6 105.2 621 100.7 627 99C630.3 98.1 636.7 98.1 640 99C649.8 101.8 656.3 111.1 656.3 122.3C656.3 125.4 655.6 129.2 654.6 132C652.3 138.6 646.3 144.2 640 145.9C637.9 146.5 631.3 146.8 629.2 146.4zM756 146.4C745.9 145.4 738.3 137.9 736.4 127C734 113.5 742.1 100.8 754.3 98.6C766.9 96.5 777.4 103.1 780.9 115.4C781.9 119 781.9 126 780.8 129.7C777.2 141.4 768.1 147.6 756 146.4zM524.4 110.5C525.5 106.3 531 100.6 535.8 98.8C544.5 95.5 554.1 97.5 560 103.8C561.7 105.7 564.4 110.1 564.4 111C564.4 111.3 558.7 111.4 544.3 111.4L524.2 111.4L524.4 110.5zM702.5 74.6C707.8 72 709.9 66 707.4 60.6C703.7 52.6 692.3 52.6 688.3 60.6C687.3 62.7 687.3 67.4 688.2 69.5C690.7 74.9 697.2 77.2 702.5 74.6z'},YEL='#ffcb00',INK='#15161c';
const logo=(c='#fff')=>`<svg class="logo" viewBox="0 0 800 245" role="img" aria-label="Altegio"><path fill="${c}" fill-rule="evenodd" d="${LOGO.mark}${LOGO.word}"/></svg>`;
function brandTex(fill,board,rim){return canvasTex(1200,400,x=>{if(board){x.fillStyle=rim;x.beginPath();x.roundRect(2,2,1196,396,86);x.fill();x.fillStyle=board;x.beginPath();x.roundRect(18,18,1164,364,72);x.fill()}x.translate(board?118:70,board?52:38);x.scale(board?1.205:1.325,board?1.205:1.325);x.fillStyle=fill;x.fill(new Path2D(LOGO.mark+LOGO.word),'evenodd')})}
const usd=v=>'$'+Math.round(v).toLocaleString('en-US');
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>1-(1-t)**3;

/* ---------- renderer, light ---------- */
const stage=$('stage'),R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});
const small=Math.min(innerWidth,innerHeight)<600;let dpr=Math.min(devicePixelRatio||1,small?1.75:2);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,1,120),SKY=new T.Color('#2b38ff');
sc.background=SKY.clone();sc.fog=new T.Fog(SKY.clone(),24,48);
{const e=new T.Scene(),b=(c,k,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);e.add(m)};
 b('#6f86ff',.8,0,0,0,40,40,40);b('#ffffff',7,0,12,2,9,.2,6);b('#ff8ac0',3,-14,4,0,.2,8,12);b('#fff0c0',4,14,6,4,.2,6,8);b('#ff9ecb',.9,0,-12,0,40,.2,40);
 const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(e,.03).texture;pm.dispose()}
const hemi=new T.HemisphereLight('#dfe4ff','#ff9cc8',.95),sun=new T.DirectionalLight('#fff1dc',2.05);
sun.position.set(-5,11,6);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);sun.shadow.normalBias=.03;sun.shadow.bias=-.0004;sun.shadow.radius=5;
Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});sc.add(hemi,sun);

/* ---------- building blocks ---------- */
const mats={};
const mat=(c,o={})=>mats[c+JSON.stringify(o)]??=new T.MeshStandardMaterial({color:c,roughness:.42,metalness:0,envMapIntensity:.55,...o});
const glow=c=>mats['g'+c]??=new T.MeshBasicMaterial({color:c});
const geos={},G3=(k,f)=>geos[k]??=f();
const sph=(r,s=24)=>G3('s'+r+s,()=>new T.SphereGeometry(r,s,s*.7|0));
const cyl=(a,b,h,s=28)=>G3('c'+[a,b,h,s],()=>new T.CylinderGeometry(a,b,h,s));
const cone=(r,h,s=20)=>G3('k'+[r,h,s],()=>new T.ConeGeometry(r,h,s));
const capg=(r,h)=>G3('p'+[r,h],()=>new T.CapsuleGeometry(r,h,8,18));
const tor=(r,t,a=PI*2)=>G3('t'+[r,t,a],()=>new T.TorusGeometry(r,t,12,40,a));
const lathe=(k,p)=>G3('l'+k,()=>new T.LatheGeometry((p[0][1]>p[p.length-1][1]?p.slice().reverse():p).map(a=>new T.Vector2(a[0],a[1])),32));
const rbox=(w,h,d,r=.08)=>G3('b'+[w,h,d,r],()=>{r=Math.min(r,w/2.01,h/2.01,d/2.01);const s=new T.Shape(),x=w/2-r,y=h/2-r,q=Math.max(.001,r*.9);
 s.absarc(x,y,q,0,PI/2);s.absarc(-x,y,q,PI/2,PI);s.absarc(-x,-y,q,PI,PI*1.5);s.absarc(x,-y,q,PI*1.5,PI*2);
 const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r-q+.0001,bevelThickness:r,bevelSegments:4,curveSegments:6,steps:1});g.translate(0,0,-(d-2*r)/2);return g});
function M(g,m,x=0,y=0,z=0,o={}){const e=new T.Mesh(g,typeof m==='string'?mat(m):m);e.position.set(x,y,z);if(o.s)Array.isArray(o.s)?e.scale.set(...o.s):e.scale.setScalar(o.s);if(o.r)e.rotation.set(...o.r);e.castShadow=o.c!==false;e.receiveShadow=o.v!==false;return e}
const grp=(...a)=>{const g=new T.Group();if(a.length)g.add(...a);return g};
/* join everything that never moves, one mesh per material */
function weld(root){root.updateMatrixWorld(true);const by=new Map();
 root.traverse(o=>{if(o.isMesh&&!o.userData.live){const k=o.material.uuid+o.castShadow;(by.get(k)??by.set(k,{m:o.material,c:o.castShadow,l:[]}).get(k)).l.push(o)}});
 const out=grp();for(const{m,c,l}of by.values()){const P=[],N=[];for(const o of l){const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);P.push(g.attributes.position.array);N.push(g.attributes.normal.array)}
  const n=P.reduce((s,a)=>s+a.length,0),p=new Float32Array(n),q=new Float32Array(n);let i=0;P.forEach((a,j)=>{p.set(a,i);q.set(N[j],i);i+=a.length});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(q,3));const e=new T.Mesh(g,m);e.castShadow=c;e.receiveShadow=true;out.add(e)}
 return out}
/* the same for something that moves as one piece; textured parts stay as they are */
function pack(g){const keep=g.children.filter(o=>o.userData.live||o.material&&o.material.map),rest=grp();g.children.filter(o=>!keep.includes(o)).slice().forEach(o=>rest.add(o));const w=weld(rest);w.children.slice().forEach(o=>{o.userData.own=true;g.add(o)});return g}
const scrap=g=>g&&g.traverse(o=>{if(o.isMesh&&o.userData.own)o.geometry.dispose()});
function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}

/* icons: the same drawings on the floor, in the bubbles and on the buttons */
const IC={
colour:'<path d="M14 2l8 8-2.500 2.500-8-8zM10.500 6l7.500 7.500-3 1.500c-2 1-2.500 2-3 4-.8 3-6 4-9 2 3-1 1.500-5 3-7.500 1-1.500 2.500-1.500 3.500-3.500z" fill="currentColor"/>',
cut:'<path d="M8.300 8.600L21 19M8.300 15.400L21 5" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" fill="none"/><circle cx="6" cy="6.500" r="3" stroke="currentColor" stroke-width="2.600" fill="none"/><circle cx="6" cy="17.500" r="3" stroke="currentColor" stroke-width="2.600" fill="none"/>',
nails:'<path d="M7 22V9.500C7 .5 17 .5 17 9.500V22z" fill="currentColor"/><path d="M9.500 11c0-6.500 5-6.500 5 0z" fill="#fff" fill-opacity=".85"/>',
call:'<path d="M5 2.500l4.500 0 1.700 5.500-2.700 2c1.300 2.700 2.700 4.100 5.500 5.500l2-2.700 5.500 1.700v4.500c-8.500 3.500-20-8-16.500-16.500z" fill="currentColor"/>',
wa:'<path d="M12 2.500a9.500 9 0 0 1 0 18c-1.500 0-3-.3-4.300-1L2.500 21.500l1.700-4.700A9 9 0 0 1 12 2.500z" fill="currentColor"/><path d="M8 9.500h8M8 13.500h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
dm:'<path d="M2 11.500L22 2.500l-6.500 19-4.500-7.500z" fill="currentColor"/>',
door:'<circle cx="12" cy="5" r="3.700" fill="currentColor"/><path d="M5 22c0-15 14-15 14 0z" fill="currentColor"/>',
online:'<rect x="2.500" y="4" width="19" height="17" rx="3" stroke="currentColor" stroke-width="2.500" fill="none"/><path d="M7 1.500v4M17 1.500v4" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/><path d="M7.500 13l3.300 3.300L17 10" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
drop:'<path d="M12 3v11M6.500 9.500L12 15l5.500-5.500M4 20.500h16" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
grab:'<path d="M5 11V7.500a1.700 1.700 0 0 1 3.400 0V4.200a1.700 1.700 0 0 1 3.400 0v-.7a1.700 1.700 0 0 1 3.400 0v2a1.700 1.700 0 0 1 3.400 0V15c0 4-2.500 7-6.500 7S7 20 5.500 16.500z" fill="currentColor"/>',
throw:'<path d="M2 8h9M4 12.500h6M2 17h9" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><path d="M13 4l9 8.500-9 8.500z" fill="currentColor"/>',
dash:'<path d="M13.500 1.500L4 14h6.500L9 22.500 20 9.500h-7z" fill="currentColor"/>',
robot:'<rect x="3" y="8" width="18" height="13" rx="4" fill="currentColor"/><path d="M12 8V3.500" stroke="currentColor" stroke-width="2.500"/><circle cx="12" cy="3" r="2" fill="currentColor"/><circle cx="8.500" cy="14" r="1.900" fill="#17115a"/><circle cx="15.500" cy="14" r="1.900" fill="#17115a"/>',
mark:'<path d="M9 .7h6c6.400 0 8.300 1.900 8.300 8.300v6c0 6.400-1.900 8.300-8.300 8.300H9C2.600 23.300.7 21.400.7 15V9C.7 2.600 2.600.7 9 .7z" fill="none" stroke="currentColor" stroke-width="1.360"/><path d="M12 4.450l8.100 14.030h-6.770L8.660 10.280zM5 16.560h6.850l-1.100 1.920H3.880z" fill="currentColor" stroke="currentColor" stroke-width=".3" stroke-linejoin="round"/>',
deposit:'<rect x="2" y="5" width="20" height="14" rx="3" fill="currentColor"/><path d="M2 10h20" stroke="#fff" stroke-width="3"/>',
waitlist:'<path d="M9 5.500h12M9 12h12M9 18.500h12" stroke="currentColor" stroke-width="3.200" stroke-linecap="round"/><circle cx="4" cy="5.500" r="2" fill="currentColor"/><circle cx="4" cy="12" r="2" fill="currentColor"/><circle cx="4" cy="18.500" r="2" fill="currentColor"/>',
star:'<path d="M12 1.500l3.200 6.800 7.300.9-5.400 5.100 1.400 7.400L12 18l-6.500 3.700 1.400-7.400L1.500 9.200l7.300-.9z" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/>',
fire:'<path d="M12 1.500c1 4 6.500 6.500 6.500 13a6.500 6.500 0 0 1-13 0c0-3 1.500-4.500 2.500-6 .5 2 1.500 2.500 2 2.500 1-3-.5-6 2-9.500z" fill="currentColor"/>',
pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/>',play:'<path d="M6 3l15 9-15 9z" fill="currentColor"/>',
snd:'<path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="M16.500 8.500c2 2 2 5 0 7M19 5.500c4 4 4 9 0 13" stroke="currentColor" stroke-width="2.200" fill="none" stroke-linecap="round"/>',
mute:'<path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>',
share:'<path d="M12 15V3M7.500 7L12 2.500 16.500 7M5 12v9h14v-9" stroke="currentColor" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',ic(e.dataset.i)));
const iconImg={};
async function loadIcons(){await Promise.all(['colour','cut','nails','call','wa','dm','door','robot','mark','deposit','waitlist','online'].map(k=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>r(iconImg[k]=i);i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 24 24" color="#fff">${IC[k]}</svg>`)})))}

/* ---------- people ---------- */
function hairdo(style,color,o={}){
 const g=grp(),m=mat(color,{roughness:o.wet?.12:.5}),a=(geo,x,y,z,s,r)=>g.add(M(geo,m,x,y,z,{s,r})),cap=G3('cap',()=>new T.SphereGeometry(.455,28,18,0,PI*2,0,PI*.52));
 let q=o.seed||7;const rr=()=>(q=(q*16807)%2147483647)/2147483647;
 if(style==='mess'){a(cap,0,.02,-.03,1.02,[-.25,0,0]);for(let i=0;i<20;i++){const t=rr()*PI*2,u=.1+rr()*1.15,x=Math.sin(u)*Math.cos(t),y=Math.cos(u),z=Math.sin(u)*Math.sin(t);if(z>.62&&y<.75)continue;const e=M(cone(.13,.44,7),m,x*.5,y*.5+.02,z*.5-.03);e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(x+(rr()-.5)*.9,y+(rr()-.5)*.6,z+(rr()-.5)*.9).normalize());g.add(e)}}
 else if(style==='flat'){a(cap,0,-.01,-.02,[1.03,.98,1.05],[-.2,0,0]);for(let i=0;i<9;i++){const t=PI*.05+i/8*PI*.9+PI;a(capg(.075,.3),Math.cos(t)*.4,-.1-rr()*.06,Math.sin(t)*.36-.02)}a(capg(.05,.2),-.17,.2,.4,1,[.2,0,.3])}
 else if(style==='bob'){a(cap,0,.02,-.03,1.06,[-.15,0,0]);for(const s of[-1,1])a(capg(.16,.26),s*.4,-.1,-.02,1,[0,0,s*.12]);a(capg(.2,.3),0,-.08,-.34,[1.7,1,.7]);a(capg(.09,.42),0,.25,.36,1,[0,0,PI/2])}
 else if(style==='buns'){a(cap,0,.02,-.03,1.03,[-.2,0,0]);for(const s of[-1,1]){a(sph(.21),s*.33,.46,-.05);a(capg(.05,.34),s*.43,-.12,.12)}a(capg(.07,.24),.1,.28,.37,1,[0,0,PI/2.3])}
 else if(style==='mohawk'){g.add(M(cap,mat(o.root||'#3a2a2a'),0,.01,-.03,{s:1.01,r:[-.25,0,0]}));for(let i=0;i<7;i++){const t=-.75+i*.36;a(cone(.12,.5-Math.abs(i-2.5)*.03,8),0,Math.cos(t)*.62,-Math.sin(t)*.62,[.8,1,1.25],[-t,0,0])}}
 else if(style==='afro'){a(sph(.6,20),0,.24,-.12,[1.08,.95,.95]);for(let i=0;i<16;i++){const t=i*2.4,u=.25+i/16*1.35;a(sph(.2,12),Math.sin(u)*Math.cos(t)*.56,.26+Math.cos(u)*.5,Math.min(.2,Math.sin(u)*Math.sin(t)*.52)-.1)}}
 else if(style==='pony'){a(cap,0,.02,-.03,1.03,[-.25,0,0]);a(sph(.14),0,.46,-.26);a(capg(.17,.34),0,.36,-.55,1,[-.75,0,0]);a(capg(.13,.3),0,.02,-.74,1,[-.12,0,0]);a(capg(.06,.26),-.26,.17,.32,1,[.2,0,-.5])}
 else if(style==='quiff'){a(cap,0,.02,-.05,1.02,[-.3,0,0]);for(let i=-2;i<3;i++)a(capg(.12,.24),i*.14,.46-Math.abs(i)*.04,.2,1,[.75,0,-i*.16])}
 else{a(cap,0,.02,-.03,1.02,[-.2,0,0]);for(let i=0;i<22;i++){const t=i*2.4,u=.3+i/22*1.25,x=Math.sin(u)*Math.cos(t),z=Math.sin(u)*Math.sin(t);if(z>.55&&u>.95)continue;a(tor(.1,.062),x*.47,Math.cos(u)*.47+.02,z*.47-.03,1,[t,u,i])}}
 if(o.burnt){for(let i=0;i<7;i++)g.add(M(cone(.07,.3,6),mat('#1c1b22'),Math.sin(i)*.3,.42+.05*(i%3),Math.cos(i*2)*.25,{r:[Math.cos(i)*.6,0,-Math.sin(i)*.6]}))}
 return pack(g)}
function headOf(l){
 const s=mat(l.skin,{roughness:.55}),ink=mat('#17115a',{roughness:.2}),g=grp(M(sph(.42,26),s,0,0,0,{s:[1,.94,.95]}));
 for(const d of[-1,1])g.add(M(sph(.09,14),s,d*.41,-.03,0));
 g.add(M(sph(.055,12),s,0,-.045,.405));
 const eyes=grp();for(const d of[-1,1]){eyes.add(M(sph(.066,16),ink,d*.155,.035,.365,{s:[.85,1.25,.5],c:false}));eyes.add(M(sph(.02,8),glow('#ffffff'),d*.155+.02,.075,.395,{c:false}))}
 const brows=grp();for(const d of[-1,1])brows.add(M(rbox(.15,.045,.05,.02),mat(l.hair),d*.16,.19,.36,{c:false}));
 for(const d of[-1,1])g.add(M(sph(.075,12),mat('#ff7f8f',{roughness:.8}),d*.26,-.1,.3,{s:[1,.65,.4],c:false}));
 const smile=M(tor(.085,.022,PI),ink,0,-.12,.375,{r:[.15,0,PI],c:false}),frown=M(tor(.07,.022,PI),ink,0,-.2,.365,{c:false}),oh=M(sph(.06,14),ink,0,-.17,.375,{s:[.9,1.2,.4],c:false});frown.visible=oh.visible=false;
 if(l.beard){const b=mat(l.hair);g.add(M(sph(.32,20),b,0,-.2,.12,{s:[1.08,.75,.92]}));smile.position.set(0,-.13,.42);oh.position.z=.43;frown.position.z=.43}
 if(l.acc==='specs'||l.acc==='shades'){const k=l.acc==='shades'?mat('#0f0b33',{roughness:.05}):mat('#ff3d8b');for(const d of[-1,1])g.add(l.acc==='shades'?M(rbox(.25,.17,.05,.05),k,d*.155,.05,.4):M(tor(.115,.022),k,d*.155,.04,.4));g.add(M(rbox(.12,.03,.03,.01),k,0,.07,.42))}
 if(l.acc==='phones'){const k=mat('#d8ff3e');g.add(M(tor(.5,.04,PI),k,0,.05,-.02));for(const d of[-1,1])g.add(M(cyl(.13,.13,.1),k,d*.47,-.02,0,{r:[0,0,PI/2]}))}
 pack(g);pack(eyes);g.add(eyes,brows,smile,frown,oh);return{g,eyes,brows,smile,frown,oh}}
function mood(h,v){h.smile.visible=v===0;h.frown.visible=v===2;h.oh.visible=v===1;h.brows.children.forEach((b,i)=>{b.rotation.z=(i?1:-1)*(v===2?.5:v===1?-.12:-.08);b.position.y=v===2?.155:.19})}

const markTex={};const markMat=c=>markTex[c]??=new T.MeshBasicMaterial({map:canvasTex(128,128,(x,w)=>{x.drawImage(iconImg.mark,4,4,120,120);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,w,w)}),transparent:true,depthWrite:false});
const LOOKS=[
 {skin:'#f0b083',hair:'#ff3d8b',cut:'buns',top:'#d8ff3e',apron:'#17115a',shoe:'#ffffff',acc:''},
 {skin:'#8f5636',hair:'#2fd6ff',cut:'mohawk',top:'#ff7a1f',apron:'#ffffff',shoe:'#d8ff3e',acc:'',beard:true},
 {skin:'#ffd3b0',hair:'#d8ff3e',cut:'bob',top:'#a45bff',apron:'#ffffff',shoe:'#ff3d8b',acc:'specs'},
 {skin:'#5d3726',hair:'#ffffff',cut:'afro',top:'#ff3d8b',apron:'#ffe14d',shoe:'#ffffff',acc:'phones'},
 {skin:'#ffe0c8',hair:'#ff7a1f',cut:'quiff',top:'#22c7b8',apron:'#17115a',shoe:'#ffffff',acc:'shades'},
 {skin:'#c98352',hair:'#a45bff',cut:'pony',top:'#ffffff',apron:'#ff3d8b',shoe:'#d8ff3e',acc:''}];
function stylist(i,plain){
 const l=typeof i==='number'?LOOKS[i%LOOKS.length]:i,h=headOf(l),g=grp(),body=grp(),top=mat(l.top,{roughness:.6}),skin=mat(l.skin);
 body.add(M(capg(.29,.2),top,0,.53,0,{s:[1.05,1,.9]}),M(tor(.2,.075),top,0,.79,-.02,{r:[PI/2,0,0]}),...(plain?[]:[M(rbox(.42,.44,.1,.05),mat(l.apron),0,.5,.23),M(rbox(.2,.12,.05,.025),mat(l.top),0,.43,.29),M(new T.PlaneGeometry(.15,.15),markMat(/ff/i.test(l.apron)&&!/ff3d8b/.test(l.apron)?'#17115a':'#ffffff'),-.1,.615,.284,{c:false,v:false}),M(rbox(.035,.16,.03,.01),mat('#dfe5ff',{metalness:.8,roughness:.2}),.04,.51,.3,{r:[0,0,.1]})]));
 pack(body);h.g.position.y=1.16;const hair=plain?null:hairdo(l.cut,l.hair);if(hair)h.g.add(hair);
 const hand=()=>M(sph(.115,14),skin),foot=()=>pack(grp(M(rbox(.21,.15,.34,.07),mat(l.shoe),0,.075,.03),M(rbox(.22,.05,.36,.024),mat('#17115a'),0,.026,.03)));
 const hl=hand(),hr=hand(),fl=foot(),fr=foot();
 const tool=grp();for(const s of[-1,1])tool.add(M(rbox(.035,.34,.02,.01),mat('#eef1ff',{metalness:.9,roughness:.15}),s*.03,.2,0,{r:[0,0,s*.18]}),M(tor(.05,.018),mat('#ff3d8b'),s*.06,.0,0));tool.visible=false;hr.add(tool);
 const ring=M(new T.RingGeometry(.42,.58,40),new T.MeshBasicMaterial({color:'#d8ff3e',transparent:true,opacity:1,depthWrite:false}),0,.14,0,{r:[-PI/2,0,0],c:false,v:false});
 ring.visible=!plain;g.add(body,h.g,hl,hr,fl,fr,ring);g.scale.setScalar(1.3);return{g,body,h,hair,hl,hr,fl,fr,tool,ring,look:i}}
/* the AI receptionist: same joints as a person, so it can use the same walk */
function robotMesh(){
 const g=grp(),body=grp(),head=grp(),W=mat('#f4f5ff',{roughness:.22}),V=mat('#7a3cff',{roughness:.3}),ink=mat('#17115a',{roughness:.12}),L=glow('#d8ff3e');
 head.add(M(cyl(.02,.02,.32,8),V,.44,-.2,.24,{r:[1.1,0,.3]}),M(sph(.055,12),'#ffcb00',.38,-.27,.4));
 body.add(M(rbox(.62,.52,.46,.16),W,0,.52,0),M(rbox(.4,.12,.5,.05),V,0,.76,0),M(new T.PlaneGeometry(.2,.2),markMat('#17115a'),.12,.6,.234,{c:false,v:false}),M(sph(.04,10),L,-.16,.62,.225,{c:false}));
 head.add(M(rbox(.92,.66,.64,.2),W),M(rbox(.76,.46,.08,.12),ink,0,-.01,.3),M(cyl(.12,.12,1.04,24),V,0,0,0,{r:[0,0,PI/2]}));
 const eyes=grp();for(const d of[-1,1])eyes.add(M(rbox(.11,.17,.02,.05),L,d*.17,.03,.346,{c:false}));
 const brows=grp(M(rbox(.01,.01,.01,.004),ink),M(rbox(.01,.01,.01,.004),ink)),smile=M(tor(.08,.018,PI),L,0,-.09,.345,{r:[0,0,PI],c:false}),frown=M(tor(.07,.018,PI),L,0,-.17,.345,{c:false}),oh=M(sph(.045,12),L,0,-.13,.345,{s:[1,1,.3],c:false});frown.visible=oh.visible=false;
 head.add(M(new T.PlaneGeometry(.36,.36),markMat('#b9b2dd'),0,.334,.02,{r:[-PI/2,0,0],c:false,v:false}));const shut=grp(...[-1,1].map(d=>M(rbox(.15,.03,.02,.01),glow('#8f86d8'),d*.17,.02,.346,{c:false})));shut.visible=false;pack(head);pack(body);head.add(eyes,shut,brows,smile,frown,oh);
 const hand=()=>M(sph(.12,18),V),foot=()=>grp(M(rbox(.23,.17,.34,.07),V,0,.085,.02),M(rbox(.24,.05,.36,.024),ink,0,.026,.02)),hl=hand(),hr=hand(),fl=foot(),fr=foot(),ring=M(new T.RingGeometry(.42,.54,40),new T.MeshBasicMaterial({color:'#2fd6ff',transparent:true,depthWrite:false}),0,.14,0,{r:[-PI/2,0,0],c:false,v:false});
 g.add(body,head,hl,hr,fl,fr,ring);g.scale.setScalar(1.08);return{g,body,shut,h:{g:head,eyes,brows,smile,frown,oh},hl,hr,fl,fr,ring,look:'bot'}}
function chairMesh(vip){
 const g=grp(),c=mat(vip?'#ffd22e':'#ffffff',{roughness:.25}),m=mat('#cfd6ff',{metalness:.85,roughness:.2}),d=mat(vip?'#ff3d8b':'#17115a',{roughness:.35});
 for(let i=0;i<5;i++){const a=i/5*PI*2;g.add(M(rbox(.07,.05,.36,.02),m,Math.sin(a)*.18,.1,Math.cos(a)*.18,{r:[0,a,0]}),M(sph(.055,10),d,Math.sin(a)*.36,.055,Math.cos(a)*.36))}
 g.add(M(cyl(.05,.05,.3),m,0,.24,0),M(rbox(.72,.15,.66,.07),d,0,.42,0),M(rbox(.7,.62,.14,.07),c,0,.78,-.34,{r:[-.12,0,0]}),M(rbox(.1,.09,.5,.04),c,.4,.64,-.03),M(rbox(.1,.09,.5,.04),c,-.4,.64,-.03));return pack(g)}
const capeG=lathe('cape',[[.13,.52],[.2,.5],[.33,.36],[.43,.12],[.47,-.1],[.45,-.13],[.4,-.12],[0,-.1]]);
/* a client: walks, rides the lane, then sits down under a cape */
function clientMesh(b){
 const m=stylist({...b.look,apron:'#fff'},true),l=b.look,seat=grp(M(capeG,mat(b.vip?'#ffd22e':l.top,{roughness:.5}),0,.62,.02),M(tor(.15,.05),mat('#ffffff'),0,1.13,.02,{r:[PI/2,0,0]}));
 for(const s of[-1,1])seat.add(M(rbox(.17,.13,.28,.06),mat(l.shoe),s*.13,.2,.4));pack(seat);seat.visible=false;m.g.add(seat);m.seat=seat;m.g.scale.setScalar(.86);
 if(b.vip)m.body.add(M(tor(.24,.035),mat('#ffd22e',{metalness:.6,roughness:.2}),0,.74,.08,{r:[1.2,0,0]}));
 m.key='';m.sq=0;m.px=b.x;m.pz=b.z;m.st=0;m.a=b.a||0;return m}
/* the hair tells you how far a client has got */
function hairFor(b){const q=b.state==='out'?1:b.state==='sit'?(S.tau-b.s)/b.n:0,l=b.look,dye=b.k==='colour'&&q>.4,done=q>(b.k==='colour'?.8:.5);
 return{key:''+dye+done,make:()=>hairdo(done?l.cut:'mess',dye?l.dye:l.hair,{seed:l.seed,root:l.hair,wet:dye&&!done})}}

/* ---------- the salon ---------- */
let room=null,tiles,ani={},decals=[];
function round(k,c){return canvasTex(512,512,(x,w)=>{x.translate(w/2,w/2);x.fillStyle=c;x.beginPath();x.arc(0,0,236,0,7);x.fill();x.lineWidth=22;x.strokeStyle='#fff';x.beginPath();x.arc(0,0,205,0,7);x.stroke();if(iconImg[k])x.drawImage(iconImg[k],-118,-118,236,236)})}
const iconTex={};const iconMat=(k,o=1)=>iconTex[k+o]??=new T.MeshBasicMaterial({map:canvasTex(256,256,x=>x.drawImage(iconImg[k],16,16,224,224)),transparent:true,depthWrite:false,opacity:o});
const keep=o=>{o.traverse(e=>e.userData.live=true);return o};
/* the wordmark and the mark, painted on a flat canvas */
const logoPath=new Path2D(LOGO.mark+LOGO.word),paintLogo=(x,X,Y,W,c)=>{x.save();x.translate(X,Y);x.scale(W/800,W/800);x.fillStyle=c;x.fill(logoPath,'evenodd');x.restore()};
const markCans={},markCan=c=>{if(markCans[c])return markCans[c];const e=document.createElement('canvas');e.width=e.height=128;const x=e.getContext('2d');x.drawImage(iconImg.mark,0,0,128,128);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,128,128);return markCans[c]=e};
const pill=(x,X,Y,W,H,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(X,Y,W,H,r);x.fill()};
/* the computer on the desk shows today's real book: the same clients that ride on the floor */
const DAY={w:640,h:420,top:62,head:58,left:74,rows:5};
function paintDay(x){
 const{w,h,top,head,left,rows}=DAY,L=lev(),cw=(w-left)/4,y0=top+head,rh=(h-y0)/rows,t0=S.tau-.45,Y=s=>y0+(s-t0)*rh;
 x.fillStyle='#fff';x.fillRect(0,0,w,h);x.save();x.beginPath();x.rect(0,y0,w,h-y0);x.clip();
 x.textAlign='right';x.textBaseline='middle';x.font='700 24px Gabarito,sans-serif';
 for(let s=Math.floor(t0);s<=t0+rows+1;s++){x.fillStyle=s%2?'#eeecf7':'#d9d5ec';x.fillRect(left,Y(s)-1,w-left,s%2?2:3);if(s%2===0&&s>=0&&s<=SLOTS){x.fillStyle='#8d88ad';x.fillText(hm(s),left-8,Y(s)+13)}}
 x.fillStyle='#e6e3f3';for(let l=0;l<4;l++)x.fillRect(left+l*cw-1,y0,2,h);
 for(const b of S.book){if(!live(b)||b.s+b.n<t0||b.s>t0+rows)continue;const X=left+b.lane*cw+6,q=Y(b.s)+4,H=b.n*rh-8,fresh=b.at!==undefined&&S.t-b.at<1.4;
  if(fresh)pill(x,X-5,q-5,cw-2,H+10,16,'#15161c');pill(x,X,q,cw-12,H,12,COL[b.k]);const ink=b.k==='cut'?'rgba(21,22,28,.62)':'rgba(255,255,255,.9)';pill(x,X+13,q+11,(cw-12)*(.38+(b.id%4)*.09),9,5,ink);if(b.n>1)pill(x,X+13,q+30,(cw-12)*.3,8,4,ink)}
 x.fillStyle='#ff3b30';x.fillRect(left-4,Y(S.tau)-2,w,4);x.beginPath();x.arc(left-4,Y(S.tau),8,0,7);x.fill();x.restore();
 x.fillStyle='#f6f5fb';x.fillRect(0,top,w,head);x.fillStyle='#d9d5ec';x.fillRect(0,y0-2,w,2);
 L.skills.forEach((k,l)=>{const X=left+(l+.5)*cw,q=top+head/2-1;x.fillStyle=COL[k];x.beginPath();x.arc(X,q,23,0,7);x.fill();x.drawImage(iconImg[k],X-15,q-15,30,30)});
 x.fillStyle='#15161c';x.fillRect(0,0,w,top);paintLogo(x,20,14,111,'#fff');pill(x,w-126,14,108,34,10,'#ffcb00');x.fillStyle='#15161c';x.textAlign='center';x.font='700 24px Gabarito,sans-serif';x.fillText('Today',w-72,32)}
/* the two chats: clients write in the colour of the channel, Altegio answers in yellow */
const CHAT={wa:{name:'WhatsApp',bg:'#e3f9eb',own:['#12a852','#1fcf6b'],ask:'Any slots?'},dm:{name:'Instagram',bg:'#f5e9ff',own:['#8b3dff','#ff3d8b','#ff8a1f'],ask:'Tonight?'}};
function paintChat(x,w,h,k,auto){
 const C=CHAT[k],say=(t,y)=>{x.font='700 58px Gabarito,sans-serif';const W=x.measureText(t).width+56;pill(x,22,y,W,96,34,COL[k]);x.fillStyle='#fff';x.fillText(t,50,y+50)},
  reply=(t,y)=>{x.font='700 58px Gabarito,sans-serif';const W=x.measureText(t).width+134;pill(x,w-22-W,y,W,104,34,'#ffcb00');x.drawImage(markCan('#15161c'),w-22-W+20,y+20,64,64);x.fillStyle='#15161c';x.fillText(t,w-22-W+100,y+54)};
 x.fillStyle=C.bg;x.fillRect(0,0,w,h);x.textAlign='left';x.textBaseline='middle';
 const g=x.createLinearGradient(0,0,w,0);C.own.forEach((c,i)=>g.addColorStop(i/(C.own.length-1),c));x.fillStyle=g;x.fillRect(0,0,w,132);
 let f=92;do{x.font=`700 ${f}px Gabarito,sans-serif`}while(x.measureText(C.name).width>w-52&&f-->40);x.fillStyle='#fff';x.textAlign='center';x.fillText(C.name,w/2,70);x.textAlign='left';
 say(C.ask,154);reply('Booked',260);
 if(auto){say('Can I come?',386);reply('Booked',492);say('Me too!',618);reply('Booked',724)}}
/* small helpers behind the two chats: they doze and come up when something runs by itself */
function miniBot(on,x,z,low,high,size,rail){
 const g=grp(),W=mat('#f4f5ff',{roughness:.22}),V=mat('#7a3cff',{roughness:.3}),ink=mat('#17115a',{roughness:.12}),L=glow('#d8ff3e');
 const body=pack(grp(M(rbox(.52,.4,.38,.13),W),M(rbox(.43,.26,.06,.08),ink,0,-.03,.17),M(cyl(.08,.08,.6,20),V,0,-.01,0,{r:[0,0,PI/2]}),M(cyl(.013,.013,.2,6),V,.24,-.13,.15,{r:[1.1,0,.3]}),M(sph(.034,10),'#ffcb00',.2,-.17,.24),M(rbox(.34,.55,.26,.1),W,0,-.42,0),M(new T.PlaneGeometry(.23,.23),markMat('#b9b2dd'),0,.203,.015,{r:[-PI/2,0,0],c:false,v:false})));
 const eyes=grp(...[-1,1].map(d=>M(rbox(.065,.1,.02,.03),L,d*.095,-.02,.2,{c:false}))),shut=grp(...[-1,1].map(d=>M(rbox(.09,.018,.02,.008),glow('#8f86d8'),d*.095,-.03,.2,{c:false}))),hands=grp();
 if(rail)hands.add(...[-1,1].map(d=>M(sph(.065,14),V,x+d*.2*size,rail,z+.24)));g.add(body,eyes,shut);g.position.set(x,low,z);g.scale.setScalar(size);keep(g);keep(hands);on.add(g,hands);
 (ani.minis??=[]).push({g,eyes,shut,hands,low,high,v:0})}
function chanStation(d,i){
 const L=lev(),tall=S.layout==='tall',g=grp(),st=grp(),fix=grp(),W='#ffffff',c=COL[d.k],ink='#17115a',size=!tall?1:d.k==='call'?.95:.8,turn=-d.r*(tall?.62:.3),R0=d.r+turn,dz=tall?{wa:-.4,dm:.18}[d.k]||0:0; /* dz: on a phone the two stands move apart, the circles stay */
 g.position.set(d.x,0,d.z);g.rotation.y=d.r;for(const e of[fix,st]){e.position.set(-dz*Math.sin(d.r),0,dz*Math.cos(d.r)-1.25);e.rotation.y=turn;e.scale.setScalar(size);g.add(e)}st.userData.live=true;
 const at=(lx,y)=>({x:d.x-Math.sin(d.r)*1.25+lx*size*Math.cos(R0),y:y*size,z:d.z-Math.cos(d.r)*1.25+dz-lx*size*Math.sin(R0)});
 if(d.k==='call'){
  fix.add(M(rbox(2,.86,.7,.14),W,0,.43,0),M(rbox(2.1,.12,.8,.055),c,0,.9,0),M(rbox(1.6,.4,.05,.025),'#ffd0e4',0,.45,.35));
  const p=grp(M(lathe('phone',[[0,.42],[.3,.42],[.4,.3],[.62,.06],[.64,0],[0,0]]),mat(c,{roughness:.2}),0,0,0,{s:[1.05,1,.85]}),M(cyl(.27,.27,.05,32),W,0,.28,.3,{r:[1,0,0]}),M(cyl(.1,.1,.06,20),ink,0,.3,.33,{r:[1,0,0]}));
  for(let k=0;k<8;k++){const a=k/8*PI*2;p.add(M(sph(.032,8),ink,Math.cos(a)*.18,.29+Math.sin(a)*.1,.31+-Math.sin(a)*.15,{c:false}))}
  const h=grp(M(capg(.1,.62),mat(c,{roughness:.2}),0,0,0,{r:[0,0,PI/2]}),M(cyl(.17,.2,.2,24),mat(c,{roughness:.2}),-.44,-.08,0),M(cyl(.17,.2,.2,24),mat(c,{roughness:.2}),.44,-.08,0));h.position.y=.56;p.add(h);p.position.set(.68,.96,.04);p.scale.setScalar(.62);keep(p);st.add(p);ani.phone=p;ani.handset=h;{const m=robotMesh(),q=at(.62,0),z=.72*size;m.ring.visible=false;ani.host={m,x:q.x-Math.sin(R0)*z,z:q.z-Math.cos(R0)*z,a:R0,gx:d.x,gz:d.z,v:0,back:null};keep(m.g)}
  const e=document.createElement('canvas');e.width=DAY.w;e.height=DAY.h;const tx=new T.CanvasTexture(e);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;ani.day={x:e.getContext('2d'),tx,t:-9};
  const pc=grp(M(cyl(.24,.27,.04,32),'#e6e3f3',0,.02,-.04),M(rbox(.14,.3,.06,.025),'#cfcbe4',0,.15,-.08)),face=grp(M(rbox(1.32,.92,.07,.034),'#15161c',0,.46,0),keep(M(new T.PlaneGeometry(1.22,.8),new T.MeshBasicMaterial({map:tx}),0,.47,.038,{c:false,v:false})));
  face.position.set(0,.14,0);face.rotation.x=-.3;pc.add(face,M(rbox(.66,.035,.2,.016),W,-.02,.03,.27),M(rbox(.1,.04,.15,.018),W,.42,.03,.27));pc.position.set(-.36,.96,-.02);fix.add(pc);
  const mug=grp(M(cyl(.075,.068,.15,24),'#ffcb00',0,.075,0),M(tor(.045,.014),'#ffcb00',.085,.08,0),M(new T.PlaneGeometry(.07,.07),markMat('#15161c'),0,.08,.078,{c:false,v:false}));mug.position.set(-.9,.96,.26);keep(mug);st.add(mug);(ani.at??={}).call=at(.68,2)}
 else{
  /* a phone taller than you are */
  const s=grp(M(rbox(1.36,2.35,.24,.12),ink,0,1.28,0),M(rbox(.34,.06,.03,.015),W,0,.31,.12));s.rotation.x=-.1;
  fix.add(s,M(rbox(1.62,.2,.8,.08),c,0,.1,.06));
  const tex=[0,1].map(q=>canvasTex(480,900,(x,w,h)=>paintChat(x,w,h,d.k,q))),scr=M(new T.PlaneGeometry(1.2,2.2),new T.MeshBasicMaterial({map:tex[0]}),0,1.3,.125,{c:false,v:false}),hold=grp(scr);hold.rotation.x=-.1;const msgs=[];
  for(let k=0;k<4;k++){const q=grp(M(rbox(.84,.24,.12,.09),c,0,0,0),M(rbox(.5,.055,.03,.015),W,-.08,0,.065));q.position.set(-.1+(k%2)*.1,.72+k*.27,.2);q.visible=false;hold.add(q);msgs.push(q)}
  miniBot(hold,-.3,-.23,2.36,2.68,1.1,2.47);keep(hold);st.add(hold);(ani.msgs??={})[d.k]=msgs;(ani.chat??={})[d.k]={m:scr.material,tex};(ani.at??={})[d.k]=at(0,tall?3.05:2.85)}
 /* what never moves is merged into the room, pictures and moving parts stay on their own */
 g.updateMatrixWorld(true);const own=[];fix.traverse(o=>{if(o.isMesh&&o.userData.live)own.push(o)});own.forEach(o=>st.attach(o));
 const q=M(new T.PlaneGeometry(d.R*2.17,d.R*2.17),new T.MeshBasicMaterial({map:round(d.k,c),transparent:true,depthWrite:false}),0,.022,0,{r:[-PI/2,0,-d.r],c:false,v:false});q.userData.live=true;g.add(q);decals[i]=q;return g}
/* one stylist's place at the end of a lane */
function workplace(x,k,l){
 const g=grp(),L=lev(),c=COL[k],W='#ffffff',z=-L.d+.42;
 g.add(M(rbox(L.pitch-.12,.72,.42,.09),W,x,.36,z),M(rbox(L.pitch-.06,.1,.5,.045),c,x,.76,z));
 g.add(M(rbox(1.02,1.24,.08,.04),c,x,1.5,z-.12),M(rbox(.84,1.06,.09,.04),mat('#dff4ff',{metalness:.35,roughness:.08,envMapIntensity:1.1}),x,1.5,z-.1));
 for(let i=0;i<5;i++)for(const s of[-1,1])g.add(M(sph(.045,8),glow('#fffbe0'),x+s*.465,1.06+i*.22,z-.06,{c:false}));
 for(const[o,h,q]of[[-.5,.24,'#ff3d8b'],[-.36,.16,c],[.42,.28,'#d8ff3e'],[.55,.18,'#ff7a1f']])g.add(M(cyl(.055,.06,h),q,x+o,.81+h/2,z+.05));
 const ch=chairMesh(false);ch.position.set(x,0,L.z0);ch.scale.setScalar(1.0);keep(ch);room.add(ch);ani.chairs.push(ch);
 const b=grp(M(cyl(.36,.36,.1,36),c,0,0,0,{r:[PI/2,0,0]}),M(tor(.36,.045),W,0,0,.03),M(new T.PlaneGeometry(.46,.46),iconMat(k),0,0,.062,{c:false,v:false}));b.position.set(x,2.5,-L.d+.1);b.rotation.x=-.2;keep(b);room.add(b);
 return g}
function wordTex(fill,edge){return canvasTex(2048,300,(x,w,h)=>{x.font='215px "Bagel Fat One","Arial Black",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.letterSpacing='10px';x.strokeStyle=edge;x.lineWidth=38;x.strokeText('FULLY BOOKED',w/2+5,h/2+8);x.fillStyle=fill;x.fillText('FULLY BOOKED',w/2+5,h/2+8)})}
const plusMat=new T.MeshBasicMaterial({map:canvasTex(256,256,x=>{x.strokeStyle='#17115a';x.globalAlpha=.32;x.lineWidth=12;x.setLineDash([30,20]);x.beginPath();x.roundRect(20,20,216,216,44);x.stroke();x.setLineDash([]);x.lineWidth=22;x.lineCap='round';x.beginPath();x.moveTo(128,92);x.lineTo(128,164);x.moveTo(92,128);x.lineTo(164,128);x.stroke()}),transparent:true,depthWrite:false});
function build(layout){
 if(room){sc.remove(room);room.traverse(o=>{if(!o.isMesh)return;if(o.userData.own)o.geometry.dispose();if(o.isInstancedMesh){o.material.dispose();o.dispose()}})}
 room=grp();ani={chairs:[],plates:[],times:[]};decals=[];const L=LEVELS[layout],fix=grp(),pink='#ff3d8b',pw=L.pitch;
 fix.add(M(rbox(L.w*2+.7,.7,L.d*2+.7,.24),pink,0,-.47,0),M(rbox(L.w*2+.3,.9,L.d*2+.3,.3),'#c41d63',0,-1.15,0),M(rbox(L.w*1.3,3,L.d*1.2,.4),'#2a2fd6',0,-3,0));
 for(let i=0;i<Math.round(L.w*2.4);i++)fix.add(M(sph(.07,8),glow(['#d8ff3e','#ffffff','#2fd6ff'][i%3]),-L.w+.1+i*(L.w*2-.2)/(Math.round(L.w*2.4)-1),-.46,L.d+.36,{c:false}));
 fix.add(M(rbox(L.w*2+.3,2.3,.3,.12),'#ff8fc0',0,1.05,-L.d-.12),M(rbox(L.w*2+.44,.16,.44,.07),'#ffffff',0,2.24,-L.d-.12));
 for(let x=-L.w+.5;x<L.w;x+=1)fix.add(M(rbox(.46,1.9,.06,.03),mat('#ffa9d0'),x,1.12,-L.d+.05,{c:false}));
 for(const s of[-1,1])for(let z=-L.d+1.2;z<L.d;z+=1.35){if(s<0&&Math.abs(z-L.door[1])<1)continue;if(L.chans.some(c=>Math.abs(c.x-s*L.w)<2&&c.r&&Math.abs(c.z-z)<1))continue;fix.add(M(cyl(.07,.09,.42),'#ffffff',s*(L.w+.2),.18,z),M(sph(.1,12),glow('#fff3c4'),s*(L.w+.2),.46,z,{c:false}))}
 const sw=Math.min(9.4,L.w*1.95),sh=sw*300/2048,sy=2.75+sh/2;for(const x of[-.4,-.14,.14,.4])fix.add(M(cyl(.05,.05,.9),mat('#d6dcff',{metalness:.8,roughness:.2}),x*sw,2.6,-L.d-.2));
 const side=wordTex('#ff3d8b','#ff3d8b'),front=wordTex('#d8ff3e','#17115a');const layers=(w,k,a,b)=>{const g=grp();for(let i=0;i<9;i++){const e=new T.Mesh(new T.PlaneGeometry(w,k),new T.MeshBasicMaterial({map:i===8?b:a,transparent:true,alphaTest:.5}));e.position.z=-.14+i*.035;g.add(e)}g.position.set(0,sy,-L.d-.24);keep(g);room.add(g);return g};
 ani.signA=layers(sw,sh,side,front);ani.signB=layers(sw*.68,sw*.68/3,brandTex('#b98400','#b98400','#b98400'),brandTex(YEL,INK,YEL));ani.signB.position.set(layout==='tall'&&!touch?.95:0,sy+(layout==='tall'&&touch?-.98:.12),-L.d+(layout==='tall'&&touch?.5:-.24));ani.signB.visible=false;ani.flip=0;
 /* tree */
 const[tx,tz]=L.tree,ts=.72,tree=grp();tree.add(M(cyl(.43,.34,.42,32),'#ffffff',0,.21,0),M(tor(.42,.05),pink,0,.42,0,{r:[PI/2,0,0]}));
 for(const[r,y,h]of[[.72,.92,.95],[.57,1.42,.85],[.4,1.88,.75]])tree.add(M(lathe('tree'+r,[[0,h],[r*.32,h*.55],[r*.75,h*.16],[r,0],[r*.94,-.07],[r*.5,-.04],[0,0]]),mat('#12a867',{roughness:.6}),0,y-.34,0));
 for(let i=0;i<17;i++){const a=i*2.4,q=i/17,r=lerp(.66,.2,q);tree.add(M(sph(.075,12),mat(['#ff3d8b','#ffd22e','#ffffff','#2fd6ff'][i%4],{roughness:.12}),Math.cos(a)*r,.66+q*1.35,Math.sin(a)*r))}
 tree.position.set(tx,0,tz);tree.scale.setScalar(ts);fix.add(tree);
 const st=new T.Shape();for(let i=0;i<10;i++){const a=i/10*PI*2+PI/2,r=i%2?.08:.18;st[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
 const star=M(new T.ExtrudeGeometry(st,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),mat('#d8ff3e',{emissive:'#d8ff3e',emissiveIntensity:.5}),tx,2.42*ts,tz);star.userData.live=true;room.add(star);ani.star=star;
 /* lift */
 const[dx,dz]=L.door,lift=grp(),lc=COL.door;lift.add(M(rbox(1.1,1.9,.24,.1),lc,0,.85,-.98),M(rbox(1.1,1.9,.24,.1),lc,0,.85,.98),M(rbox(.2,1.9,2,.08),'#d9640a',-.45,.85,0),M(rbox(1.3,.3,2.3,.13),lc,0,1.9,0),M(rbox(1.2,.3,2,.1),pink,0,-.22,0));lift.position.set(dx-.05,0,dz);fix.add(lift);
 ani.doors=[-1,1].map(s=>{const e=M(rbox(.1,1.62,.84,.04),mat('#ffffff',{roughness:.3}),dx+.42,.83,dz+s*.43);e.userData.live=true;room.add(e);return{e,s,z:dz}});ani.open=0;
 {const e=M(new T.PlaneGeometry(1.1,1.1),iconMat('door'),dx-.05,2.065,dz,{r:[-PI/2,0,PI/2],c:false});e.userData.live=true;room.add(e)}
 const wt=canvasTex(256,256,x=>{x.strokeStyle=lc;x.lineWidth=16;x.setLineDash([44,24]);x.beginPath();x.roundRect(22,22,212,212,60);x.stroke()});
 for(const[x,z]of L.spots){const e=M(new T.PlaneGeometry(1.05,1.05),new T.MeshBasicMaterial({map:wt,transparent:true,depthWrite:false}),x,.02,z,{r:[-PI/2,0,0],c:false,v:false});e.userData.live=true;room.add(e)}
 L.chans.forEach((d,i)=>room.add(chanStation(d,i)));room.add(ani.host.m.g);
 /* lanes: a page of the appointment book per stylist */
 const zb=L.z0-.45,zl=L.z1-zb;
 L.lanes.forEach((x,l)=>{const k=L.skills[l];fix.add(workplace(x,k,l),M(rbox(pw-.06,.1,zl+.16,.045),'#17115a',x,.0,zb+zl/2),M(rbox(pw-.06,.24,.16,.07),COL[k],x,.06,L.z1+.12));
  const a=[];for(let i=0;i<7;i++){const p=grp(M(rbox(pw-.24,.05,LEN-.1,.024),new T.MeshStandardMaterial({color:PALE[k],roughness:.5,envMapIntensity:.4}),0,.07,0,{c:false}),M(new T.PlaneGeometry(.8,.8),plusMat,0,.1,0,{r:[-PI/2,0,0],c:false,v:false}));keep(p);room.add(p);a.push(p)}ani.plates.push(a)});
 /* marquee bulbs between the lanes */
 const bp=[];for(let i=0;i<=4;i++)for(let z=zb+.1,k=0;z<=L.z1+.12;z+=.4,k++)bp.push([L.lanes[0]-pw/2+i*pw,z,k,i]);
 ani.bulbs=new T.InstancedMesh(sph(.062,10),new T.MeshBasicMaterial(),bp.length);ani.bulbs.userData={live:true,bp};{const q=new T.Matrix4(),c=new T.Color('#fff3b0');bp.forEach(([x,z],i)=>{ani.bulbs.setMatrixAt(i,q.makeTranslation(x,.09,z));ani.bulbs.setColorAt(i,c)})}room.add(ani.bulbs);
 /* the time of day rides along the first lane */
 for(let i=0;i<7;i++){const t=canvasTex(256,96,()=>{}),e=M(new T.PlaneGeometry(.92,.345),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),L.lanes[0]-pw/2-.5,.03,0,{r:[-PI/2,0,0],c:false,v:false});e.userData.live=true;e.txt='';room.add(e);ani.times.push(e)}
 /* the people who do the hair */
 const crew=[3,1,5,2,0,4].filter(i=>!S.players.some(p=>p.look===i));for(let i=0;crew.length<4;i++)crew.push(i);
 ani.crew=L.lanes.map((x,l)=>{const m=stylist({...LOOKS[crew[l]],apron:COL[L.skills[l]]});m.ring.visible=false;m.g.position.set(x+pw*.46,0,L.z0-.2);m.g.rotation.y=-PI/2+.35;m.g.scale.setScalar(.98);sc.add(m.g);room.add(m.g);keep(m.g);return m});
 /* floor */
 const nx=L.w*2,nz=Math.round(L.d*2),tl=L.d*2/nz;tiles=new T.InstancedMesh(rbox(.975,.12,tl*.975,.035),new T.MeshStandardMaterial({roughness:.28,envMapIntensity:.5}),nx*nz);tiles.receiveShadow=true;tiles.userData={live:true,nx,nz};
 const m4=new T.Matrix4(),q=new T.Color();for(let i=0;i<nx*nz;i++){const a=i%nx,b=i/nx|0;m4.makeTranslation(-L.w+(a+.5),-.06,-L.d+(b+.5)*tl);tiles.setMatrixAt(i,m4);tiles.setColorAt(i,q.set((a+b)%2?'#fff3f6':'#ffbcd9'))}room.add(tiles);
 room.updateMatrixWorld(true);room.children.filter(g=>g.isGroup&&!g.userData.live).forEach(g=>{const f=g.children.find(k=>k.isGroup&&!k.userData.live);if(f){const w=f.matrixWorld.clone();g.remove(f);const h=grp(...f.children.slice());h.applyMatrix4(w);fix.add(h)}});
 const wm=weld(fix);wm.children.forEach(o=>o.userData.own=true);room.add(wm);sc.add(room);fit()}

/* a lime ring says: you are close enough, press the button */
const inside=new T.Mesh(new T.RingGeometry(1,1.13,56),new T.MeshBasicMaterial({color:'#d8ff3e',transparent:true,depthWrite:false}));inside.rotation.x=-PI/2;inside.visible=false;sc.add(inside);
/* pay line and coins */
const beam=new T.Mesh(new T.BoxGeometry(1,.1,.34),new T.MeshBasicMaterial({color:'#fff27a',transparent:true,depthWrite:false}));beam.visible=false;sc.add(beam);let beamT=9;
const coinM=new T.InstancedMesh(new T.CylinderGeometry(.23,.23,.07,24),new T.MeshStandardMaterial({color:'#ffd84a',metalness:.35,roughness:.22,emissive:'#ffc21a',emissiveIntensity:.55}),80);coinM.count=0;coinM.frustumCulled=false;coinM.castShadow=true;sc.add(coinM);
/* city far below */
let roofMark;const roofs=[];
{const win=canvasTex(128,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=0;i<8;i++)if((i*7+j*13+i*j)%7<2){x.fillStyle=['#ffe14d','#ff8fc0','#ffffff'][(i+j*3)%3];x.fillRect(i*16+4,j*16+4,8,8)}});
 const P=[];for(let x=-34;x<=34;x+=4.2)for(let z=-34;z<=16;z+=4.2){const n=Math.abs(Math.sin(x*12.9+z*78.2)*43758)%1;P.push([x+n-.5,z+n*1.4-.7,5+n*9+Math.max(0,Math.hypot(x,z)-16)*.16,n])}
 const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:'#3440f0',emissive:'#ffffff',emissiveMap:win,emissiveIntensity:.42,roughness:.7}),P.length),r=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:'#4e5bff',roughness:.9}),P.length),a=new T.Matrix4(),q=new T.Quaternion();
 P.forEach(([x,z,h,n],i)=>{const w=2.2+n*.9;roofs.push([x,-22+h+.27,z]);a.compose(new T.Vector3(x,-22+h/2,z),q,new T.Vector3(w,h,w));m.setMatrixAt(i,a);a.compose(new T.Vector3(x,-22+h+.12,z),q,new T.Vector3(w+.16,.26,w+.16));r.setMatrixAt(i,a);m.setColorAt(i,new T.Color().setHSL(.64+n*.03,.95,.5+n*.12))});sc.add(m,r)}
/* one roof down there has something painted on it */
{const e=new T.Mesh(new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({map:canvasTex(256,256,x=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 24 24" color="#fff">${IC.mark}</svg>`);i.onload=()=>{x.drawImage(i,8,8);e.material.map.needsUpdate=true}}),transparent:true,opacity:.2,depthWrite:false}));e.rotation.x=-PI/2;roofMark=e;sc.add(e)}
/* snow */
const snowN=small?160:320,snow=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({size:.13,map:canvasTex(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,28,0,7);x.fill()}),transparent:true,depthWrite:false,opacity:.95}));
{const p=new Float32Array(snowN*3);for(let i=0;i<snowN;i++){p[i*3]=rnd(-16,16);p[i*3+1]=rnd(-9,8);p[i*3+2]=rnd(-13,10)}snow.geometry.setAttribute('position',new T.BufferAttribute(p,3));sc.add(snow)}
/* party lamps and mirror ball */
const spots=['#ff3d8b','#2fd6ff','#d8ff3e'].map(c=>{const l=new T.SpotLight(c,0,16,.42,.6,.6);l.position.set(0,7,0);sc.add(l,l.target);return l});
const ball=M(new T.IcosahedronGeometry(.62,3),new T.MeshStandardMaterial({color:'#ffffff',metalness:1,roughness:.12,flatShading:true,envMapIntensity:2}),0,9,0);sc.add(ball);

/* ---------- particles ---------- */
const NP=420,parts=[],pm=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:.4}),NP),fm=new T.InstancedMesh(new T.BoxGeometry(1,.12,.6),new T.MeshStandardMaterial({roughness:.4,side:T.DoubleSide}),NP);
for(const m of[pm,fm]){m.frustumCulled=false;m.count=0;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.setColorAt(0,new T.Color());sc.add(m)}
function puff(n,o){for(let i=0;i<(calm?n/3:n)&&parts.length<NP;i++){const a=rnd(0,PI*2),s=rnd(.3,1)*(o.v??3);parts.push({f:!!o.f,x:o.x+rnd(-.5,.5)*(o.w??.4),y:(o.y??1.4)+rnd(-.2,.2),z:o.z+rnd(-.5,.5)*(o.w??.4),vx:Math.cos(a)*s+(o.vx||0),vy:rnd(.4,1)*(o.up??4),vz:Math.sin(a)*s+(o.vz||0),g:o.g??9,s:rnd(.6,1.2)*(o.s??.08),l:0,m:rnd(.7,1.2)*(o.life??.8),c:new T.Color(Array.isArray(o.c)?pick(o.c):o.c),r:rnd(0,6),k:o.grow||0,fl:o.floor!==false})}}
const PAPER=['#ff3d8b','#2fd6ff','#d8ff3e','#ffffff','#ff7a1f','#ffd22e'];
const tmp=new T.Object3D();
function stepParts(dt){let a=0,b=0;for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l+=dt;if(p.l>p.m){parts.splice(i,1);continue}p.vy-=p.g*dt;if(p.f){p.vx*=.97;p.vz*=.97;p.vy=Math.max(p.vy,-2)}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.fl&&p.y<.05&&p.y>-.4){p.y=.05;p.vy*=-.25;p.vx*=.8;p.vz*=.8}
  const q=p.l/p.m,s=p.s*(1+p.k*q)*(q>.7?(1-q)/.3:1);tmp.position.set(p.x,p.y,p.z);tmp.rotation.set(p.r+p.l*7,p.r*2+p.l*5,p.f?p.l*4:0);tmp.scale.setScalar(Math.max(.001,s));tmp.updateMatrix();const m=p.f?fm:pm,k=p.f?b++:a++;m.setMatrixAt(k,tmp.matrix);m.setColorAt(k,p.c)}
 pm.count=a;fm.count=b;for(const m of[pm,fm]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}

/* ---------- camera ---------- */
let W=1,H=1,shake=0,camBase=new T.Vector3(),look0=new T.Vector3(),off=[0,0];
function area(){const land=W>H;if(state==='idle')return W/H>1.05?{l:W*.485,r:W-16,t:30,b:H-26}:{l:10,r:W-10,t:H*.2,b:H*.69};
 /* phones: the salon sits high, the space under it (or beside it) belongs to the thumbs */
 if(touch)return land?{l:134,r:W-134,t:54,b:H-12}:{l:5,r:W-5,t:70,b:H-clamp(H*.3,190,250),top:1};
 return land?{l:24,r:W-24,t:58,b:H-26}:{l:8,r:W-8,t:134,b:H-40}}
function fit(){if(!S||!W)return;const L=lev(),tilt=S.layout==='tall'?.98:.84,dir=new T.Vector3(0,Math.sin(tilt),Math.cos(tilt)),A=area(),pts=[];
 for(const x of[-L.w-(S.layout==='wide'?.9:touch?.85:.5),L.w+.5])for(const z of[-L.d,L.d+.35])for(const y of z<0?[0,S.layout==='wide'?4.15:3.85]:[-.6,1.2])pts.push(new T.Vector3(x,y,z));
 look0.set(0,0,0);let d=20;cam.clearViewOffset();cam.aspect=W/H;let bx;
 for(let i=0;i<9;i++){cam.position.copy(dir).multiplyScalar(d);cam.lookAt(look0);cam.updateProjectionMatrix();cam.updateMatrixWorld();bx=[1e9,-1e9,1e9,-1e9];for(const p of pts){const v=p.clone().project(cam),x=(v.x+1)/2*W,y=(1-v.y)/2*H;bx=[Math.min(bx[0],x),Math.max(bx[1],x),Math.min(bx[2],y),Math.max(bx[3],y)]}d*=Math.max((bx[1]-bx[0])/(A.r-A.l),(bx[3]-bx[2])/(A.b-A.t))}
 cam.setViewOffset(W,H,(bx[0]+bx[1])/2-(A.l+A.r)/2,(bx[2]+bx[3])/2-(A.top?A.t+(bx[3]-bx[2])/2:(A.t+A.b)/2),W,H);camBase.copy(cam.position);
 {const fb=A.top?A.t+bx[3]-bx[2]:H-190,z=H-fb,q=$('game').style;q.setProperty('--fb',fb+'px');q.setProperty('--zone',z+'px');q.setProperty('--cy',(A.top?clamp((z-40)*.55,84,170):104)+'px')}
 /* put it on a roof that can be seen, off to the side of the salon */
 {let b=null,bs=1e9;for(const p of roofs){const v=new T.Vector3(...p).project(cam),x=(v.x+1)/2,y=(1-v.y)/2,d=Math.hypot((x-(W>H?.9:.16))*1.6,y-(W>H?.72:.86));if(d<bs){bs=d;b=p}}roofMark.position.set(...b)}sc.fog.near=d+1;sc.fog.far=d+27}
function size(){W=stage.clientWidth;H=stage.clientHeight;R.setPixelRatio(dpr);R.setSize(W,H,false);if(S){const want=W>H*1.05?'wide':'tall';if(S.demo&&S.layout!==want)demo();else fit()}}
const v3=new T.Vector3();
const screen=(x,y,z)=>{v3.set(x,y,z).project(cam);return[(v3.x+1)/2*W,(1-v3.y)/2*H]};

/* ---------- keep the 3D in step with the rules ---------- */
let envK=.55,envL=.55,who=[],folk=new Map(),blocks=new Map(),things=new Map(),bub=new Map(),flights=[],clock=0;
const v3c=new T.Color(),RED=new T.Color('#ff2f4f');
/* booked slots: a raised tile in the colour of the service */
function blockMesh(b){const L=lev(),w=L.pitch-.22,d=b.n*LEN-.1,m=new T.MeshStandardMaterial({color:COL[b.k],roughness:.35,envMapIntensity:.5,transparent:true}),g=grp(M(rbox(w,.16,d,.07),m,0,.12,0));
 if(b.vip)g.add(M(rbox(w+.08,.1,d+.08,.045),mat('#ffd22e',{metalness:.4,roughness:.2}),0,.08,0));
 const i=M(new T.PlaneGeometry(.62,.62),iconMat(b.k),0,.215,d/2-.42,{r:[-PI/2,0,0],c:false,v:false});g.add(i);g.m=m;g.d=d;g.i=i;return g}
/* the card you carry: as many segments as the client needs slots */
function cardMesh(h){const g=grp();for(let i=0;i<h.n;i++){const x=(i-(h.n-1)/2)*.5;g.add(M(rbox(.47,.56,.13,.06),COL[h.k],x,0,0))}g.add(M(rbox(h.n*.5+.08,.64,.08,.04),h.vip?'#ffd22e':'#ffffff',0,0,-.03),M(new T.PlaneGeometry(.42,.42),iconMat(h.k),0,0,.075,{c:false,v:false}));return g}
const ghost=grp(M(rbox(1,1,1,.04),new T.MeshBasicMaterial({color:'#d8ff3e',transparent:true,opacity:.62,depthWrite:false}),0,0,0,{c:false,v:false}));sc.add(ghost);
const arrow=grp(M(cone(.26,.42,24),mat('#d8ff3e',{emissive:'#d8ff3e',emissiveIntensity:.45}),0,0,0,{r:[PI,0,0]}),M(cyl(.09,.09,.3),mat('#d8ff3e',{emissive:'#d8ff3e',emissiveIntensity:.45}),0,.3,0));sc.add(arrow);
function clearAll(){for(const p of who){sc.remove(p.g);if(p.card)sc.remove(p.card)}for(const f of folk.values()){sc.remove(f.g);scrap(f.g)}for(const b of blocks.values())sc.remove(b);for(const t of things.values())sc.remove(t);for(const b of bub.values())b.remove();flights.forEach(f=>sc.remove(f.m));flights=[];who=[];folk.clear();blocks.clear();things.clear();bub.clear();parts.length=0;$('pops').textContent=''}
/* shared walk cycle */
function walk(m,v,step,o={}){const run=Math.min(1,v/4),t=step*3.1,bob=Math.abs(Math.sin(t))*.1*run+Math.sin(clock*3+(o.i||0))*.012;m.body.position.y=bob;m.h.g.position.y=1.16+bob*1.25;m.body.rotation.x=run*.16+(o.lean||0);m.h.g.rotation.z=Math.sin(t)*.07*run;
 m.fl.position.set(-.14,Math.max(0,Math.sin(t))*.2*run,Math.cos(t)*.26*run);m.fr.position.set(.14,Math.max(0,-Math.sin(t))*.2*run,-Math.cos(t)*.26*run);m.hl.position.set(-.4,.55+bob,Math.sin(t)*.27*run);m.hr.position.set(.4,.55+bob,-Math.sin(t)*.27*run);blink(m,o.i||0);return bob}
function blink(m,i){const q=(clock+i*1.7)%3.4<.12?.1:1;m.h.eyes.scale.y=q;m.h.eyes.position.y=(1-q)*.035}
/* over the desk: q 0 is behind it, 1 is on the floor in front */
const LEAP=.6;
function leap(m,q,x,z){const o=ani.host,e=clamp(q,0,1);m.g.position.set(lerp(o.x,x,e),lerp(.45,0,e)+Math.sin(e*PI)*1.15,lerp(o.z,z,e));m.hl.position.set(-.5,1.25,.1);m.hr.position.set(.5,1.25,.1);m.fl.position.set(-.16,.12,-.12);m.fr.position.set(.16,.12,.14)}
/* the receptionist at home: dozes behind the desk, sits up when bookings come in by themselves, leaves when you take the box, runs back when the time is up */
function hostess(dt){const o=ani.host,m=o.m,out=S.players.some(p=>p.bot);m.g.visible=!out;if(out){o.back=null;o.v=1;return}
 if(o.back){const b=o.back,dx=o.gx-b.x,dz=o.gz-b.z,d=Math.hypot(dx,dz);m.shut.visible=false;m.h.eyes.visible=true;
  if(!b.q&&d>.3){const v=Math.min(d,dt*8.5);b.x+=dx/d*v;b.z+=dz/d*v;b.step+=v;walk(m,6,b.step,{i:3});m.g.position.set(b.x,0,b.z);m.g.rotation.y=Math.atan2(dx,dz);return}
  b.q=(b.q||0)+dt/LEAP;walk(m,0,b.step,{i:3});leap(m,1-b.q,b.x,b.z);m.g.rotation.y=PI+o.a;if(b.q>=1)o.back=null;return}
 o.v+=((S.online||S.auto?1:0)-o.v)*Math.min(1,dt*6);walk(m,0,0,{i:3});const up=o.v>.45,open=up&&(clock*.6)%1>.06;m.g.position.set(o.x,lerp(.02,.45,o.v)+Math.sin(clock*(up?5:1.6))*.025,o.z);m.g.rotation.y=o.a+Math.sin(clock*1.7)*.25*o.v;m.h.eyes.visible=open;m.shut.visible=!open;m.h.g.rotation.set(up?-.1:.12,0,up?0:.1)}
function sync(dt){
 clock+=dt;const L=lev(),seen=new Set();
 /* players */
 S.players.forEach((p,i)=>{let m=who[i];if(!m||m.look!==p.look){if(m){sc.remove(m.g);if(m.card)sc.remove(m.card)}m=who[i]=p.bot?robotMesh():stylist(p.look);m.cid=0;m.t0=clock;sc.add(m.g);
   if(!p.bot){const f=M(cyl(.13,.13,.1),'#17115a',0,0,0,{r:[0,0,PI/2]});m.h.g.add(f);f.position.set(-.45,-.02,.02);m.h.g.add(M(capg(.025,.2),'#17115a',-.38,-.13,.26,{r:[1.2,.5,0]}),M(sph(.05),'#ff3d8b',-.27,-.17,.37))}}
  const bob=walk(m,Math.hypot(p.vx,p.vz),p.step,{i,lean:p.dash>0?.35:0});m.g.position.set(p.x,0,p.z);m.g.rotation.y=p.a;m.h.g.rotation.x=-.2;mood(m.h,0);if(p.bot){const air=clock-m.t0<LEAP;m.ring.visible=!air;if(air)leap(m,(clock-m.t0)/LEAP,p.x,p.z)}
  if(p.hold){m.hl.position.set(-.34,1.72+bob,.16);m.hr.position.set(.34,1.72+bob,.16)}else if(p.work>=0){const q=clock*17;m.hl.position.set(-.24,1+Math.sin(q)*.09,.5);m.hr.position.set(.24,1-Math.sin(q)*.09,.5);if(lev().chans[p.work].k==='call'){m.hr.position.set(.44,1.35,.1);mood(m.h,Math.sin(clock*15)>0?1:0)}}
  const id=p.hold?p.hold.id:0;if(m.cid!==id){if(m.card){sc.remove(m.card);scrap(m.card)}m.card=null;m.cid=id;if(p.hold){if(p.hold.ch==='door'){m.card=clientMesh({look:p.hold.look,vip:p.hold.vip,k:p.hold.k,x:0,z:0});m.card.g.add;const c=m.card;c.h.g.add(hairdo('mess',p.hold.look.hair,{seed:p.hold.look.seed}));m.card=c.g;m.card.p=c}else m.card=cardMesh(p.hold);sc.add(m.card)}}
  if(m.card){if(m.card.p){const c=m.card.p;m.card.position.set(p.x+Math.sin(p.a)*.1,2.3+bob,p.z+Math.cos(p.a)*.1);m.card.rotation.set(0,p.a+PI/2,0);m.card.rotateX(-PI/2+.12);m.card.scale.setScalar(.86);const q=clock*13;c.fl.position.set(-.14,0,Math.sin(q)*.16);c.fr.position.set(.14,0,-Math.sin(q)*.16);c.hl.position.set(-.44,.75,Math.cos(q)*.2);c.hr.position.set(.44,.75,-Math.cos(q)*.2);mood(c.h,1);m.card.position.x-=Math.cos(p.a+PI/2-PI/2)*.0}
   else{m.card.position.set(p.x+Math.sin(p.a)*.12,2.62+bob+Math.sin(clock*5)*.04,p.z+Math.cos(p.a)*.12);m.card.rotation.set(-.55,0,Math.sin(clock*4)*.05)}}});
 while(who.length>S.players.length){const m=who.pop();sc.remove(m.g);scrap(m.g);if(m.card)sc.remove(m.card)}
 const crowd=S.players.filter(p=>!p.bot);
 /* where it would land */
 const aims=S.demo||S.auto?[]:crowd.map(aim),a0=aims.find(a=>a&&a.q);ghost.visible=!!a0;if(a0){const h=crowd[aims.indexOf(a0)].hold;ghost.position.set(L.lanes[a0.q.lane],.32,zAt(a0.q.s+h.n/2));ghost.scale.set(L.pitch-.2,.3+Math.sin(clock*9)*.05,h.n*LEN-.08);ghost.children[0].material.opacity=a0.k==='throw'?.45:.68}
 {const p=crowd.find((p,i)=>p.work>=0||(aims[i]&&aims[i].k==='talk')),c=p&&!S.demo&&L.chans[p.work>=0?p.work:aims[crowd.indexOf(p)].i];inside.visible=!!c;if(c){inside.position.set(c.x,.05,c.z);inside.scale.setScalar(c.R*(1.01+(p.work>=0?Math.sin(clock*16)*.03:0)));inside.material.color.set(p.work>=0?'#ffffff':'#d8ff3e')}}
 const h0=crowd.map(p=>p.hold).find(Boolean);let to=null;if(h0&&!a0)to=places(h0)[0];else if(!h0&&!S.demo&&S.made<2){const r=S.req[0];if(r){const c=r.ch==='door'?r:L.chans.find(c=>c.k===r.ch);to={x:c.x,z:c.z,up:r.ch==='door'?1.2:0}}}
 if(!to&&!S.demo&&S.items[0]&&S.took<2){to=S.items[0];to.gift=1}arrow.visible=!!to&&!S.demo&&!S.auto&&!S.spin;if(to){arrow.position.set(to.x,(h0?1.5:2.9)+(to.up?.7:0)+Math.sin(clock*7)*.16,to.z);arrow.rotation.y=clock*3}
 /* free slots */
 const first=Math.floor(S.tau-.05);for(let l=0;l<4;l++)ani.plates[l].forEach((p,i)=>{const s=first+i,za=Math.max(L.z0-.45,zAt(s)),zb=Math.min(L.z1,zAt(s+1)),len=zb-za;p.visible=s<SLOTS&&s>=0&&len>.12&&!taken(l,s);if(!p.visible)return;p.position.set(L.lanes[l],0,(za+zb)/2);p.scale.z=Math.min(1,len/LEN);const near=clamp(1-(s-S.tau)/1.5,0,1),c=p.children[0].material.color.set(PALE[L.skills[l]]);if(near>0)c.lerp(RED,near*(.45+.4*Math.sin(clock*12)));p.position.y=near>0?Math.max(0,Math.sin(clock*12))*.03:0});
 ani.times.forEach((e,i)=>{const s=first+i,z=zAt(s);e.visible=s>=0&&s<=SLOTS&&z>L.z0-.5&&z<L.z1+.1;if(!e.visible)return;e.position.z=z;const t=hm(s);if(e.txt!==t){e.txt=t;const c=e.material.map.image,x=c.getContext('2d');x.clearRect(0,0,256,96);x.fillStyle='#17115a';x.font='700 74px Gabarito,sans-serif';x.textAlign='right';x.textBaseline='middle';x.fillText(t,244,52);e.material.map.needsUpdate=true}});
 /* booked slots and the people in them */
 for(const b of S.book){
  if(b.state!=='out'&&b.state!=='leave'&&b.s<S.tau+sight()&&b.s+b.n>S.tau-.02){seen.add('b'+b.id);let g=blocks.get(b.id);if(!g){g=blockMesh(b);g.born=clock+(b.at&&b.ch!=='list'&&b.state!=='ride'?.34:0);blocks.set(b.id,g);sc.add(g)}
   const za=Math.max(L.z0-.45,zAt(b.s)),zb=Math.min(L.z1,zAt(b.s+b.n)),len=Math.max(.05,zb-za),q=clamp((clock-g.born)*5,0,1);g.visible=clock>=g.born;g.position.set(L.lanes[b.lane],q<1?(1-q)*.5:0,(za+zb)/2);g.scale.set(1,1,len/(b.n*LEN));const wait=b.state==='card'||b.state==='come';g.m.opacity=wait?.62+Math.sin(clock*6)*.1:1;g.i.scale.y=Math.min(3,1/g.scale.z);g.i.visible=len>.75}
  if(b.state==='card'||(b.state==='ride'&&b.s>S.tau+sight()-b.n*.5+.1)||b.state==='leave'&&b.t>=99)continue;
  seen.add('p'+b.id);person(b,dt)}
 for(const r of S.req)if(r.ch==='door'){seen.add('p'+r.id);person(r,dt)}
 for(const[id,g]of blocks)if(!seen.has('b'+id)){sc.remove(g);g.m.dispose();blocks.delete(id)}
 for(const[id,m]of folk)if(!seen.has('p'+id)){sc.remove(m.g);scrap(m.g);folk.delete(id)}
 /* loose cards, presents */
 const loose=[...S.cards.map(c=>({o:c,key:'c'+c.id,mk:()=>cardMesh(c),card:1})),...S.items.map(o=>({o,key:'i'+o.id,mk:()=>giftMesh(o)}))],ok=new Set();
 for(const q of loose){ok.add(q.key);let m=things.get(q.key);if(!m){m=q.mk();things.set(q.key,m);sc.add(m)}const o=q.o;m.position.set(o.x,(q.card?.6:.78)+Math.sin(clock*4)*.1,o.z);if(q.card)m.rotation.set(-.6,Math.sin(clock*2)*.4,0);else{m.b.rotation.y=clock*1.6;m.position.y=.82;m.b.position.y=Math.sin(clock*4)*.1;perkName(o)}const l=q.card?o.left:o.t;m.scale.setScalar((l<3?.85+Math.sin(clock*18)*.15:1)*(q.card?1:Math.min(1,(15-l)*4)))}
 for(const[k,m]of things)if(!ok.has(k)){sc.remove(m);things.delete(k)}
 flights=flights.filter(f=>{f.t+=dt/.36;if(f.t>=1){sc.remove(f.m);return false}f.m.position.set(lerp(f.x,f.tx,f.t),2.2+Math.sin(f.t*PI)*1.5-f.t*1.9,lerp(f.z,f.tz,f.t));f.m.rotation.set(-1-f.t*.5,f.t*12,0);return true});
 /* stylists do their own thing */
 ani.crew.forEach((m,l)=>{const b=S.book.find(b=>b.state==='sit'&&b.lane===l),k=L.skills[l];blink(m,l+2);const bob=Math.sin(clock*3+l)*.014;m.body.position.y=bob;m.h.g.position.y=1.16+bob;m.fl.position.set(-.14,0,0);m.fr.position.set(.14,0,0);m.tool.visible=!!b&&k==='cut';
  if(b){const q=clock*15+l;m.g.rotation.y=-PI/2+.35;m.h.g.rotation.set(0,0,0);m.hl.position.set(-.2,1.14+Math.sin(q)*.1,.52+Math.cos(q)*.06);m.hr.position.set(.24,1.2-Math.sin(q)*.1,.5+Math.sin(q)*.07);if(m.tool.visible){m.tool.rotation.x=.5;m.tool.children[0].rotation.z=-.1-Math.abs(Math.sin(clock*14))*.3;m.tool.children[2].rotation.z=.1+Math.abs(Math.sin(clock*14))*.3}mood(m.h,0);if(S.auto){m.g.position.y=Math.abs(Math.sin(clock*9+l))*.16}else m.g.position.y=0;
   if(Math.random()<dt*9){const h=b.k==='colour'?b.look.dye:b.look.hair;b.k==='nails'?puff(2,{x:b.x,z:b.z+.2,y:1.2,c:[COL.nails,'#ffffff','#ff3d8b'],s:.05,v:1.2,up:2,g:3,life:.6}):puff(2,{x:b.x,z:b.z,y:1.8,c:h,s:.055,v:1.4,up:2.2,f:b.k==='cut',life:.9})}}
  else{m.g.rotation.y=.15;m.h.g.rotation.set(-.12,Math.sin(clock*1.3+l)*.4,0);m.hl.position.set(-.33,.62,.12);m.hr.position.set(.33,.62,.12);m.fr.position.y=Math.max(0,Math.sin(clock*11))*.07;mood(m.h,2)}
  const c=ani.chairs[l];c.rotation.y=b?0:c.rotation.y+dt*1.5});
 /* channels */
 const call=S.req.find(r=>r.ch==='call'),ring=call&&!call.by;ani.phone.rotation.z=ring?Math.sin(clock*42)*.05:0;ani.handset.position.y=.56+(ring?Math.abs(Math.sin(clock*21))*.14:0);ani.handset.rotation.z=ring?Math.sin(clock*42)*.09:0;ani.handset.visible=!(call&&call.by);
 if(Math.abs(clock-ani.day.t)>.2){ani.day.t=clock;paintDay(ani.day.x);ani.day.tx.needsUpdate=true}
 {const up=S.online||S.auto||S.players.some(p=>p.bot);hostess(dt);ani.minis.forEach((m,i)=>{m.v+=((up?1:0)-m.v)*Math.min(1,dt*7);m.g.position.y=lerp(m.low,m.high,m.v)+Math.sin(clock*5+i*2)*.025*m.v;m.g.rotation.y=Math.sin(clock*1.7+i*2.1)*.3*m.v;m.g.rotation.z=Math.sin(clock*5+i)*.05*m.v;const awake=m.v>.45&&(clock*.6+i*.37)%1>.06;m.eyes.visible=awake;m.shut.visible=!awake;m.hands.visible=m.v>.3})}
 for(const k of['wa','dm']){const n=S.req.filter(r=>r.ch===k).length;ani.chat[k].m.map=ani.chat[k].tex[S.online||S.auto?1:0];ani.msgs[k].forEach((q,i)=>{q.visible=i<n;q.scale.setScalar(1+Math.max(0,Math.sin(clock*7-i))*.07)})}
 L.chans.forEach((c,i)=>{const r=S.req.filter(r=>r.ch===c.k),hot=r.some(r=>r.left/r.max<.35),q=decals[i];q.scale.setScalar(r.length?1+Math.sin(clock*(hot?16:8))*.04:1);q.material.opacity=r.length?1:.55;const at=ani.at[c.k];chanBubble('c'+c.k,at.x,at.y,at.z,r,ok2)});
 for(const r of S.req)if(r.ch==='door'&&r.in>.0)chanBubble('d'+r.id,r.x,1.95,r.z,[r],ok2);
 S.players.forEach((p,i)=>{if(p.hold&&!S.demo)chanBubble('p'+i,p.x,3.15,p.z,[{...p.hold,held:1}],ok2)});
 for(const[k,b]of bub)if(!ok2.has(k)){b.remove();bub.delete(k)}ok2.clear();
 /* room life */
 const opening=S.req.some(r=>r.ch==='door'&&r.in<1&&Math.hypot(L.door[0]-r.x,L.door[1]-r.z)<1.7)||S.book.some(b=>(b.state==='come'||b.state==='leave')&&Math.hypot(L.door[0]-b.x,L.door[1]-b.z)<2);ani.open+=((opening?1:0)-ani.open)*Math.min(1,dt*9);ani.doors.forEach(d=>d.e.position.z=d.z+d.s*(.43+ani.open*.72));
 ani.star.rotation.y=clock*1.4;{ani.flip=clamp(ani.flip+(S.auto?dt:-dt)*2.6,0,1);const on=state!=='idle'||S.layout==='wide',f=ani.flip*ani.flip*(3-2*ani.flip);ani.signA.visible=on&&f<.5;ani.signB.visible=on&&f>=.5;ani.signA.rotation.x=-.12+f*PI;ani.signB.rotation.x=-.12+(f-1)*PI}
 const au=S.auto>0||S.spin>0,rush=S.rush>0&&!au,kD=au?.86:S.party?.62:rush?.8:1;hemi.intensity=lerp(hemi.intensity,.95*kD,dt*7);sun.intensity=lerp(sun.intensity,2.05*(S.party?.5:rush?.7:1),dt*7);sc.background.lerp(v3c.set(au?(Math.sin(clock*3)>0?'#ff2f8e':'#8a1ee6'):rush?(Math.sin(clock*7)>0?'#ff2f6e':'#5a1ee6'):S.party?'#3a1ee6':'#2b38ff'),dt*6);sc.fog.color.copy(sc.background);
 envK=lerp(envK,S.party?.4:.55,dt*7);if(Math.abs(envK-envL)>.01){envL=envK;for(const k in mats)if(mats[k].envMapIntensity!==undefined&&mats[k].metalness<.3)mats[k].envMapIntensity=envK}
 const pq=S.party||au?1:0;ball.position.y=lerp(ball.position.y,pq&&S.layout==='wide'?3.05:11,dt*2.4);ball.position.x=-L.w+1.9;ball.position.z=-L.d-.1;ball.rotation.y=clock*1.2;ball.visible=S.layout==='wide'&&ball.position.y<10.5;
 spots.forEach((l,i)=>{l.intensity=lerp(l.intensity,pq?30:0,dt*3);const a=clock*1.1+i*2.1;l.target.position.set(Math.cos(a)*L.w*.65,0,Math.sin(a*1.3)*L.d*.65)});
 const beat=Math.floor(clock*(au?7:4.2)),md=au?2:S.party?1:0,{nx,nz}=tiles.userData;if(md!==tiles.userData.p||(md&&beat!==tiles.userData.b)){tiles.userData.b=beat;tiles.userData.p=md;for(let i=0;i<nx*nz;i++){const a=i%nx,b=i/nx|0;v3c.set(md===2?['#ffd22e','#ff3d8b','#fff3b0','#ff8a1f'][((a+b-beat)%4+4)%4]:md?PAPER[(a*3+b*5+beat*(a%2?1:2)+((a*b)%3))%PAPER.length]:(a+b)%2?'#fff3f6':'#ffbcd9');tiles.setColorAt(i,v3c)}tiles.instanceColor.needsUpdate=true}
 lights(dt,au);
 const p=snow.geometry.attributes.position;for(let i=0;i<snowN;i++){let y=p.getY(i)-dt*(.7+i%5*.16);p.setX(i,p.getX(i)+Math.sin(clock+i)*dt*.3);if(y<-9)y=8;p.setY(i,y)}p.needsUpdate=true;
 stepParts(dt);
 shake=Math.max(0,shake-dt*2.6);cam.position.copy(camBase);if(!calm&&shake)cam.position.add(v3.set(rnd(-1,1),rnd(-1,1),0).multiplyScalar(shake*shake*.28));if(state==='idle'&&!calm)cam.position.x+=Math.sin(clock*.35)*1.6;cam.lookAt(look0)}
const ok2=new Set(),hm=s=>{const m=OPENS+s*30;return(m/60|0)+':'+String(m%60).padStart(2,'0')};
function giftMesh(o){const m=grp(),b=grp(M(rbox(.72,.72,.72,.19),mat(PERK[o.k],{roughness:.18})));for(let i=0;i<4;i++)b.add(M(new T.PlaneGeometry(.46,.46),iconMat(o.k),Math.sin(i*PI/2)*.365,-.06,Math.cos(i*PI/2)*.365,{r:[0,i*PI/2,0],c:false,v:false}));b.add(M(rbox(.8,.2,.8,.08),YEL,0,.33,0),M(new T.PlaneGeometry(.52,.52),markMat(INK),0,.436,0,{r:[-PI/2,0,0],c:false,v:false}));
 const ray=M(G3('ray',()=>new T.CylinderGeometry(.62,.5,3.2,32,1,true)),mats.ray??=new T.MeshBasicMaterial({color:'#d8ff3e',transparent:true,opacity:.24,side:T.DoubleSide,depthWrite:false}),0,.9,0,{c:false,v:false}),rg=M(G3('rg',()=>new T.RingGeometry(.5,.66,40)),glow('#d8ff3e'),0,-.68,0,{r:[-PI/2,0,0],c:false,v:false});m.add(b,ray,rg);m.b=b;return m}
/* bulbs chase, the pay line sweeps, coins spin */
let bulbT=-1,flash=0;
function lights(dt,au){const L=lev(),{bp}=ani.bulbs.userData;flash=Math.max(0,flash-dt);const k=Math.floor(clock*(au?13:3)),key=k+(flash>0?.5:0)+(au?1e6:0);
 if(key!==bulbT){bulbT=key;bp.forEach(([,,z,i],n)=>{const q=((z+i-k)%3+3)%3;v3c.set(flash>0?'#ffffff':au?(q?'#ff3d8b':'#ffe14d'):q?'#8f88d8':'#fff3b0');ani.bulbs.setColorAt(n,v3c)});ani.bulbs.instanceColor.needsUpdate=true}
 beamT+=dt;beam.visible=beamT<.7;if(beam.visible){const w=L.pitch*4,q=ease(Math.min(1,beamT/.28));beam.scale.set(w*q,1+Math.sin(beamT*30)*.2,1);beam.position.set(L.lanes[0]-L.pitch/2+w*q/2,1.05,L.z0+.55);beam.material.opacity=beamT<.4?1:(.7-beamT)/.3}
 coinM.count=S.coins.length;S.coins.forEach((c,i)=>{const f=c.t<.55,y=f?1.3+Math.sin(c.t/.55*PI)*1.7-c.t/.55*.95:.35+Math.abs(Math.sin(clock*5+c.id))*.12;tmp.position.set(c.x,y,c.z);tmp.rotation.set(PI/2,0,clock*6+c.id);tmp.scale.setScalar(c.t>7.5?Math.max(.01,(9-c.t)/1.5):1);tmp.updateMatrix();coinM.setMatrixAt(i,tmp.matrix)});coinM.instanceMatrix.needsUpdate=true;
 const z=au?1+Math.sin(clock*12)*.035:1;for(const g of[ani.signA,ani.signB]){g.scale.set(z,z,1);g.rotation.z=au?Math.sin(clock*6)*.02:0}
 if(au&&Math.random()<dt*16)puff(1,{x:rnd(-L.w,L.w),z:rnd(-L.d,L.d),y:6,c:['#ffd22e','#ffe98a'],s:.13,v:.4,up:.2,g:5,life:1.6,f:Math.random()<.5})}
function perkName(o){const key='n'+o.id;ok2.add(key);let b=bub.get(key);if(!b){b=document.createElement('div');b.className='name';b.textContent=PERKS[o.k].name;$('bubs').append(b);bub.set(key,b)}const[x,y]=screen(o.x,1.85,o.z);b.style.transform=`translate(${clamp(x,60,W-60).toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`}
/* one client, wherever they are: at the lift, on the way, riding a slot, in the chair, floating off */
function person(b,dt){
 let m=folk.get(b.id);if(!m){m=clientMesh(b);folk.set(b.id,m);sc.add(m.g)}
 const h=b.ch==='door'&&!b.state?{key:'mess',make:()=>hairdo('mess',b.look.hair,{seed:b.look.seed})}:hairFor(b);if(h.key!==m.key){if(m.hairG){scrap(m.hairG);m.h.g.remove(m.hairG)}m.hairG=h.make();m.h.g.add(m.hairG);if(m.key){m.sq=.45;puff(12,{x:b.x,z:b.z,y:1.9,c:[COL[b.k],'#ffffff'],s:.07,v:3,up:3.2,life:.6})}m.key=h.key}
 const riding=b.state==='ride',v=riding||b.state==='sit'||b.state==='out'?0:Math.hypot(b.x-m.px,b.z-m.pz)/Math.max(dt,.001);m.st+=Math.min(v,9)*dt;m.px=b.x;m.pz=b.z;
 const sit=b.state==='sit'||b.state==='out';if(sit!==m.seat.visible){m.seat.visible=sit;for(const e of[m.body,m.fl,m.fr,m.hl,m.hr])e.visible=!sit;m.sq=.4}
 let d=(b.a||0)-m.a;d=Math.atan2(Math.sin(d),Math.cos(d));m.a+=d*Math.min(1,dt*12);m.g.rotation.y=m.a;
 let y=riding?.2:b.state==='fly'?.4+Math.sin(Math.min(1,b.t/.42)*PI)*1.7:0;
 if(b.state==='out'){if(!m.fly){m.fly=grp();[[-.34,2.9,0,'#ff3d8b'],[.36,3.05,.1,'#d8ff3e'],[0,3.45,-.12,'#2fd6ff'],[.05,2.75,.3,YEL]].forEach(([x,y,z,q])=>m.fly.add(M(sph(.34,24),mat(q,{roughness:.12}),x,y,z,{s:[1,1.18,1]}),M(cone(.06,.1,8),q,x,y-.43,z),M(cyl(.012,.012,1.3,5),'#ffffff',x*.6,y-1.05,z*.6,{r:[0,0,-x*.3]})));for(const q of[0,PI])m.fly.add(M(new T.PlaneGeometry(.36,.36),markMat(INK),.05+Math.sin(q)*.35,2.78,.3+Math.cos(q)*.35,{r:[0,q,0],c:false,v:false}));pack(m.fly);m.g.add(m.fly);m.sq=.4}y=(b.t+.15)**2*3.1;m.g.rotation.y=b.t*1.4}
 m.g.position.set(b.x,y,b.z+(b.state==='out'?.1:0));m.g.rotation.x=b.state==='fly'?b.t*15:0;
 if(sit){m.h.g.position.y=1.5+Math.sin(clock*2.4+b.id)*.012;m.h.g.rotation.z=Math.sin(clock*3+b.id)*.04;blink(m,b.id)}else walk(m,v,m.st,{i:b.id});
 m.h.g.rotation.x=-.2;m.sq=Math.max(0,m.sq-dt);const sq=Math.sin(m.sq*22)*m.sq*.5;const z=sit?.95:.86;m.g.scale.set(z*(1-sq*.5),z*(1+sq),z*(1-sq*.5));
 const late=!b.state&&b.left/b.max<.35;mood(m.h,b.mad||late?2:b.state==='fly'||(b.state==='leave'&&!b.mad)?1:0);if(late){m.g.rotation.z=Math.sin(clock*34)*.035;if(Math.random()<dt*5)puff(1,{x:b.x,z:b.z,y:2,c:'#ffffff',s:.1,v:.4,up:1.6,g:-1,grow:1,life:.5,floor:false})}else m.g.rotation.z=riding?Math.sin(clock*2+b.id)*.03:0;
 if(b.vip&&Math.random()<dt*4)puff(1,{x:b.x,z:b.z,y:1.6,c:'#ffd22e',s:.05,v:.5,up:1.2,g:0,life:.8})}
/* bubble with the requests waiting here: colour is the service, dots are slots, the ring is patience */
function chanBubble(key,x,y,z,list,ok){if(!list.length)return;ok.add(key);let b=bub.get(key);if(!b){b=document.createElement('div');b.className='bub';$('bubs').append(b);bub.set(key,b);b.sig=''}
 const sig=list.map(r=>r.id).join();if(b.sig!==sig){b.sig=sig;b.innerHTML=list.map(r=>`<i class="${r.vip?'vip':''}" style="--c:${COL[r.k]}">${ic(r.k)}<u>${'<s></s>'.repeat(r.n)}</u></i>`).join('')}
 const[a,c]=screen(x,y,z);b.style.transform=`translate(${clamp(a,34,W-34).toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-100%)`;
 let mad=false;list.forEach((r,i)=>{const e=b.children[i],q=r.held?1:Math.max(0,r.left/r.max);e.style.setProperty('--p',q*360+'deg');e.style.setProperty('--r',q>.5?'#1fd67c':q>.3?'#ffb300':'#ff2f4f');if(q<.3)mad=true});b.classList.toggle('mad',mad)}
function pop(x,y,z,t,cls=''){const e=document.createElement('b');e.className='pop '+cls;e.innerHTML=t;const[a,b]=screen(x,y,z);e.style.left=clamp(a,50,W-50)+'px';e.style.top=b+'px';$('pops').append(e);setTimeout(()=>e.remove(),1200)}
function shout(t,cls='',sub=''){const e=$('shout');e.textContent=t;if(sub){const q=document.createElement('small');q.textContent=sub;e.append(q)}e.className='';void e.offsetWidth;e.className='go '+cls}

/* ---------- sound ---------- */
/* inside a page of the site the game sits in a frame without an address of its own */
const HOME=/^http/.test(location.protocol)?location.origin+location.pathname:'https://alteg.io/fullybooked/';
let ac,out,noise,mute=false,nextBeat=0,step16=0;try{mute=localStorage.getItem('fullybooked.mute')==='1'}catch{}
/* an iPhone in silent mode mutes game sound. Asking for "playback" lifts that; inside a frame of another site the phone ignores the request,
   there a silent looping track does the same */
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;let quiet=null,quietBlob=true;
function silence(){const n=22050,b=new DataView(new ArrayBuffer(44+n*2)),w=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');b.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,44100,true);b.setUint32(28,88200,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,n*2,true);return b.buffer}
function loud(on){try{if(navigator.audioSession)navigator.audioSession.type=on?'playback':'auto'}catch{}
 if(!ios)return;if(!on){quiet?.pause();return}if(navigator.audioSession?.type==='playback')return;
 if(!quiet){const w=silence();quiet=new Audio();quiet.loop=true;quiet.disableRemotePlayback=true;quiet.src=quietBlob?URL.createObjectURL(new Blob([w],{type:'audio/wav'})):'data:audio/wav;base64,'+btoa(Array.from(new Uint8Array(w),c=>String.fromCharCode(c)).join(''))}
 if(quiet.paused)quiet.play().catch(e=>{if(e.name==='NotSupportedError'){quiet=null;quietBlob=!quietBlob}})}
function wake(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();const c=ac.createDynamicsCompressor();out.connect(c).connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}loud(!mute);if(ac.state!=='running')ac.resume().catch(()=>{});out.gain.value=mute?0:.7}catch{}}
/* a phone call, a locked screen or another app stops the sound; the next tap brings it back */
for(const k of['touchend','click','keydown'])addEventListener(k,()=>{if(ac&&!document.hidden&&(ac.state!=='running'||!mute&&quiet?.paused))wake()},true);
const still=()=>!ac||mute||ac.state!=='running';
function note(f,d,o={}){if(still())return;const t=(o.at??ac.currentTime),s=ac.createOscillator(),g=ac.createGain();s.type=o.w||'square';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(o.v??.08,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);if(o.lp){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp;s.connect(l).connect(g)}else s.connect(g);g.connect(out);s.start(t);s.stop(t+d+.02)}
function hiss(d,o={}){if(still())return;const t=(o.at??ac.currentTime),s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=noise;f.type=o.t||'highpass';f.frequency.setValueAtTime(o.f||6000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(o.v??.1,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f).connect(g).connect(out);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
const run=(a,gap=.07,o={})=>a.forEach((f,i)=>note(f,.12,{at:ac?ac.currentTime+i*gap:0,v:.07,...o}));
const BASS=[45,0,45,57,0,45,0,48,41,0,41,53,0,43,0,55],CH=[[57,60,64,67],[53,57,60,64]],hz=n=>440*2**((n-69)/12);
function music(){if(still()||state!=='play'||paused||!S.on||S.spin){nextBeat=0;return}const bpm=S.auto?148:S.party?132:118,q=60/bpm/4;if(!nextBeat||nextBeat<ac.currentTime-.2)nextBeat=ac.currentTime+.05;
 while(nextBeat<ac.currentTime+.14){const i=step16%16,t=nextBeat,bar=(step16/16|0)%2;
  if(i%4===0)note(150,.2,{at:t,to:42,w:'sine',v:.42});if(i%4===2)hiss(.05,{at:t,v:.07});if(S.party&&i%2)hiss(.025,{at:t,v:.035,f:9000});if(i%8===4)hiss(.14,{at:t,t:'bandpass',f:1800,v:.17});
  const b=BASS[(i+bar*8)%16];if(b)note(hz(b-12),.16,{at:t,w:'sawtooth',v:.12,lp:520});
  if((i===3||i===6||i===11||(S.party&&i===14)))CH[bar].forEach(n=>note(hz(n+(S.party?12:0)),.17,{at:t,w:'sawtooth',v:.022,lp:2300}));
  if(S.auto)note(hz(84+[0,4,7,12,16,12,7,4][i%8]+(bar?-4:0)),.11,{at:t,w:'triangle',v:.055});nextBeat+=q;step16++}}
const snd={grab:()=>note(420,.08,{to:640,w:'triangle',v:.16}),pick:()=>note(700,.06,{w:'triangle',v:.13}),got:()=>run([784,1175],.05,{w:'triangle',v:.15}),drop:()=>note(260,.08,{to:180,v:.06}),dash:()=>hiss(.16,{t:'bandpass',f:1400,to:500,v:.2}),
 book:e=>{if(e.far)hiss(.3,{t:'bandpass',f:500,to:3200,v:.25});run([659,988],.07,{w:'triangle',v:.16})},hop:()=>note(240,.09,{to:420,w:'sine',v:.2}),sit:()=>note(170,.1,{to:90,w:'sine',v:.3}),cash:()=>{run([1319,1568,2093],.06,{w:'triangle',v:.13});hiss(.12,{v:.06,f:8000})},
 empty:()=>run([233,175],.12,{w:'sawtooth',v:.07}),lost:()=>run([392,311],.1,{v:.055}),noshow:()=>run([330,262,196],.1,{w:'sawtooth',v:.07}),cancel:()=>run([330,262],.1,{w:'sawtooth',v:.07}),take:()=>{for(let i=0;i<9;i++)note(700+i%2*180,.03,{at:ac?ac.currentTime+i*.055:0,v:.05});run([0,0,0,0,0,0,0,880,1175,1568],.07,{w:'triangle',v:.16})},
 jackpot:e=>{const t=ac?ac.currentTime:0;for(let i=0;i<33;i++)note(520+i%4*90+i*6,.03,{at:t+i*.05,v:.045});[.7,1.2,1.7].forEach((d,i)=>{note(150,.16,{at:t+d,to:60,w:'sine',v:.5});note([1047,1319,1568][i],.3,{at:t+d,w:'triangle',v:.2})});[[1047,1319],[1047,1319,1568,2093],[1047,1319,1568,2093,2637,2093,2637,3136]][e.m-1].forEach((f,i)=>note(f,.16,{at:t+2.1+i*.08,w:'triangle',v:.2}))},
 auto:()=>{const t=ac?ac.currentTime:0;for(let i=0;i<30;i++)note(i%2?2093:1661,.09,{at:t+i*.055,w:'triangle',v:.1});run([523,659,784,1047,1319,1568,2093],.06,{w:'sawtooth',v:.08})},
 line:e=>{const k=2**(Math.min(12,(e.n-1)*2)/12);run([784*k,988*k,1175*k,1568*k],.055,{w:'triangle',v:.17});if(S.auto){const t=ac?ac.currentTime:0;for(let i=0;i<8;i++)note(i%2?2637:2093,.06,{at:t+.24+i*.045,w:'sine',v:.08})}},
 coin:()=>{note(1976,.06,{w:'square',v:.045});note(2637,.16,{at:ac?ac.currentTime+.05:0,w:'square',v:.04})},manual:()=>run([1047,784,523],.09,{w:'triangle',v:.13}),bye:()=>run([1175,880,587],.06,{v:.05}),drop1:e=>note(500+e.l*120,.04,{w:'triangle',v:.05}),
 ask:e=>e.ch==='wa'?run([1175,1568],.06,{w:'sine',v:.1}):e.ch==='dm'?note(1760,.08,{w:'sine',v:.09}):e.ch==='door'?run([1047,1319],.09,{w:'sine',v:.1}):0,rush:()=>run([880,660,880,660,880,660],.11,{v:.07}),party:()=>run([523,659,784,1047,1319],.07,{w:'sawtooth',v:.09}),count:()=>note(880,.12,{v:.08}),end:()=>run([523,659,784,1047,0,784,1047,1319],.11,{w:'triangle',v:.17})};
/* the phone rings until you answer it */
let ringAt=0;function ringing(){if(still()||state!=='play'||paused||!S.on||S.auto||S.spin)return;const c=S.req.find(r=>r.ch==='call'&&!r.by);if(c&&ac.currentTime>ringAt){ringAt=ac.currentTime+1.05;for(let i=0;i<8;i++)note(i%2?1480:1245,.05,{at:ac.currentTime+i*.05,w:'square',v:.045})}}

/* ---------- reels ---------- */
const strip=(k,n)=>{const all=Object.keys(PERKS);return Array.from({length:n},(_,i)=>`<i>${ic(all[(i*3+k.length)%4])}</i>`).join('')};
/* the icon flies from the box into its window, so it is clear what filled it */
function reel(i,k,x,z){const w=$('wins').children[i];if(!w)return;const a=w.getBoundingClientRect(),g=$('game').getBoundingClientRect(),[fx,fy]=screen(x,1.4,z),f=document.createElement('i');f.className='flyer';f.innerHTML=ic(k);f.style.cssText=`--c:${PERK[k]};left:${a.left-g.left+a.width/2}px;top:${a.top-g.top+a.height/2}px;--x:${fx-(a.left-g.left+a.width/2)}px;--y:${fy-(a.top-g.top+a.height/2)}px`;$('game').append(f);
 setTimeout(()=>{f.remove();if(S.reel[i]!==k)return;w.innerHTML=ic(k);w.style.setProperty('--c',PERK[k]);w.className='on';caption()},620)}
function caption(){const n=S.reel.length;setTxt('cap',S.auto?`Autopilot ×${S.x}`:`Autopilot ${n}/3`)}
function clearReels(){[...$('wins').children].forEach(w=>{w.className='';w.innerHTML=''})}
/* the big reels stop on the three boxes you took, then the matching line of the pay table lights up */
function spinUp(m){const j=$('jack');j.hidden=false;j.innerHTML=`${logo(YEL)}<h3>${S.reel.length} of 3 automations!</h3><div class="big3">${S.reel.map((k,i)=>`<div><span><b style="--d:${.7+i*.5}s">${strip('ab'+'c'.repeat(i),13+i*7)}<i class="end3" style="--c:${PERK[k]}">${ic(k)}</i></b></span><em style="--d:${.7+i*.5}s">${PERKS[k].name}</em></div>`).join('')}</div><ul>${[1,2,3].map(n=>`<li class="${n===m?'win':''}">${PAYS[n].name}<b>×${PAYS[n].x}</b></li>`).join('')}</ul>`}

/* ---------- things that happen ---------- */
function events(){const L=lev();for(const e of S.ev){
  if(!S.demo&&e.e!=='count')snd[e.e]?.(e);
  if(e.e==='dash')puff(7,{x:e.x,z:e.z,y:.15,c:['#ffffff','#ffd0e4'],s:.12,v:1.6,up:1,g:1,life:.45});
  if(e.e==='book'&&e.ch!=='door'){const m=cardMesh({k:e.k,n:e.n});sc.add(m);flights.push({m,t:e.far?0:.45,x:e.x,z:e.z,tx:e.tx,tz:e.tz})}
  if(e.e==='hop')puff(9,{x:e.x,z:e.z,y:.3,c:'#ffffff',s:.1,v:2,up:1.4,g:2,life:.4});
  if(e.e==='empty'){puff(16,{x:e.x,z:e.z,y:.8,c:['#ff2f4f','#ff7a1f','#5b5a70'],s:.12,v:1.6,up:3,g:1,grow:1,life:.8});if(!S.demo){pop(e.x,2.2,e.z,'Empty!','red');shake=Math.max(shake,.35)}}
  if(e.e==='noshow'||e.e==='cancel'){puff(14,{x:e.x,z:e.z,y:.5,c:['#ffffff','#8c8ba3'],s:.12,v:2.4,up:2,life:.6});if(!S.demo)pop(e.x,1.5,e.z,e.e==='noshow'?'No-show!':'Cancelled!','red')}
  if(e.e==='cash'){puff(24,{x:e.x,z:e.z,y:1.6,c:PAPER,f:1,s:.13,v:3.4,up:5,life:1.2});if(!S.demo){pop(e.x,2.7,e.z,`+${usd(e.p)}${e.tip?`<small>+${usd(e.tip)} tip</small>`:''}`,'cash');bumpMoney()}}
  if(e.e==='take'&&!S.demo){puff(26,{x:e.x,z:e.z,y:.8,c:PAPER,s:.09,v:4,up:5,life:.8});reel(e.i,e.k,e.x,e.z);const n=S.reel.length,pair=n===2&&S.reel[0]===S.reel[1];if(n<3)shout({deposit:'Deposits! No no-shows',waitlist:`Waiting list fills ${e.n} ${e.n===1?'slot':'slots'}!`,online:'Online booking is on!',robot:'AI receptionist is on!'}[e.k],'lime',n===1?'1 of 3 for autopilot':pair?'A pair! One more box starts autopilot':'2 of 3. One more box starts autopilot')}
  if(e.e==='line'){beamT=0;flash=.35;for(let i=0;i<4;i++)puff(5,{x:L.lanes[i],z:L.z0+.5,y:1.1,c:['#ffd22e','#ffffff'],s:.1,v:2.6,up:4,life:.6});if(!S.demo){pop(0,3.35,L.z0+.3,`Line${e.n>1?' ×'+e.n:''}!<small>+$${e.w}</small>`,'line');bumpMoney();shake=Math.max(shake,S.auto?.32:.15)}}
  if(e.e==='drop1')puff(5,{x:e.x,z:e.z,y:.4,c:[COL[e.k],'#ffffff'],s:.09,v:2,up:2.4,life:.4});
  if(e.e==='coin')puff(4,{x:e.x,z:e.z,y:.6,c:'#ffe98a',s:.06,v:1.6,up:3,life:.4});
  if(e.e==='bye'){if(!S.players.some(p=>p.bot))ani.host.back={x:e.x,z:e.z,step:0,q:0};else puff(18,{x:e.x,z:e.z,y:.9,c:['#d8ff3e','#7a3cff','#ffffff'],s:.09,v:3,up:3,life:.6})}
  if(e.e==='jackpot'&&!S.demo){$('shout').className='';spinUp(e.m)}
  if(e.e==='auto'){puff(60,{x:0,z:0,y:2,w:9,c:PAPER,f:1,s:.15,v:4,up:6,life:1.5});if(!S.demo){$('jack').hidden=true;$('game').classList.add('auto');shout(`Autopilot ×${S.x}!`,'gold','Altegio fills every slot');shake=.8}}
  if(e.e==='manual'&&!S.demo){$('game').classList.remove('auto');clearReels();shout('Back to you!','',`Altegio earned you ${usd(e.w)}`)}
  if(S.demo)continue;
  if(e.e==='lost'){const c=L.chans.find(c=>c.k===e.ch);pop(e.x??c.x,2.1,e.z??c.z,CHAN[e.ch].lost,'red')}
  if(e.e==='rush')shout('Everyone calls at once!');if(e.e==='party')shout('Last hours! Bigger tips','lime');
  if(e.e==='count'){shout(String(e.n),'num');snd.count()}
  if(e.e==='end')finale()}
 S.ev.length=0}
function bumpMoney(){const e=$('cash');e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit')}

/* ---------- screens ---------- */
let state='idle',paused=false,touch=matchMedia('(pointer:coarse)').matches,acc=0,last=0,mine=0,theirs=1,shown={},R0=null;
try{mine=+localStorage.getItem('fullybooked.look')||0}catch{}
document.documentElement.classList.toggle('touch',touch);try{document.documentElement.classList.toggle('lefty',localStorage.getItem('fullybooked.lefty')==='1')}catch{}
const layoutNow=()=>W>H*1.05?'wide':'tall';
function demo(){clearAll();newGame(layoutNow(),2,[mine,(mine+1)%LOOKS.length],true);build(S.layout);for(const k in brain)delete brain[k];for(let i=0;i<1500;i++){S.players.forEach(p=>p.bot||bot(p,.12));update(1/60)}S.ev.length=0}
function begin(n){if(framed)parent.postMessage({fbk:'play'},'*');wake();state='play';paused=false;clearAll();const looks=[mine,theirs=(mine+1+(Math.random()*4|0))%LOOKS.length];newGame(layoutNow(),n,looks);build(S.layout);$('game').dataset.s='play';$('menu').hidden=$('sheet').hidden=true;$('p2').hidden=n<2;shown={};cashShown=0;clearReels();$('jack').hidden=true;$('game').classList.remove('auto');nextBeat=0;step16=0;Object.keys(keys).forEach(k=>delete keys[k]);hud();document.activeElement?.blur();shout('Open for business!','lime');last=0;fit()}
function setPause(v){if(state!=='play'||!S.on||paused===v)return;paused=v;$('pause').innerHTML=ic(v?'play':'pause');$('pause').setAttribute('aria-label',v?'Resume':'Pause');$('sheet').hidden=!v;
 if(v){$('sheet').innerHTML=`<div class="card"><h2>Coffee break</h2><p>For once, nobody is calling.</p>${help()}<div class="row"><button class="big" id="res">Back to work</button><button class="alt" id="re">Restart</button><button class="alt" id="quit">Main menu</button>${touch?'<button class="alt" id="snd2"></button><button class="alt" id="side">Swap thumbs</button>':''}</div></div>`;if(touch){const q=()=>$('snd2').textContent=mute?'Sound on':'Sound off';q();$('snd2').onclick=()=>{$('sound').click();q()};$('side').onclick=()=>{const v=document.documentElement.classList.toggle('lefty');try{localStorage.setItem('fullybooked.lefty',v?'1':'0')}catch{}}}$('res').onclick=()=>setPause(false);$('re').onclick=()=>begin(S.n);$('quit').onclick=menu;$('res').focus()}else{last=0;$('pause').blur()}}
function menu(){state='idle';paused=false;$('game').dataset.s='idle';$('sheet').hidden=true;$('menu').hidden=false;$('pause').innerHTML=ic('pause');demo();$('bar').hidden=false}
const help=()=>touch?`<dl class="keys"><dt>Drag anywhere</dt><dd>Move</dd><dt>Circles</dt><dd>Step in to answer</dd><dt>Big button</dt><dd>Pick up, book, throw</dd><dt>Bolt</dt><dd>Dash</dd></dl>`:`<dl class="keys"><dt><kbd>WASD</kbd></dt><dd>Move</dd><dt><kbd>Space</kbd></dt><dd>Answer, pick up, book, throw</dd><dt><kbd>Left Shift</kbd></dt><dd>Dash</dd><dt>Player 2</dt><dd><kbd>Arrows</kbd> <kbd>Enter</kbd> <kbd>Right Shift</kbd></dd></dl>`;
$('help').innerHTML=help();
const setTxt=(id,v)=>{if(shown[id]!==v){shown[id]=v;$(id).textContent=v}};
let cashShown=0;
function hud(){const s=STARS[S.n],max=s[2]*1.12;const gapM=S.money-cashShown;cashShown=Math.abs(gapM)<6?S.money:cashShown+gapM*.16;setTxt('money',usd(Math.round(cashShown/5)*5));setTxt('time',hm(Math.floor(Math.min(SLOTS,S.tau)*6)/6));
 const q=mult(),k=q+'';if(shown.k!==k){shown.k=k;$('mult').textContent='×'+q+' tips';$('mult').hidden=q<2}
 $('fill').style.width=Math.min(100,S.money/max*100)+'%';const n=s.filter(v=>S.money>=v).length;if(shown.n!==n){shown.n=n;[...$('stars').children].forEach((e,i)=>{e.style.left=s[i]/max*100+'%';e.classList.toggle('on',i<n)})}
 $('left').style.width=(1-S.tau/SLOTS)*100+'%';$('clock').classList.toggle('late',S.party);setTxt('full',Math.round(fullness()*100)+'% full');
 const b=[['online',S.online],['robot',Math.max(0,...S.players.filter(p=>p.bot).map(p=>p.till-S.t))],['deposit',S.deposit]].filter(a=>a[1]>0&&!S.auto).map(a=>`<span>${ic(a[0])}${Math.ceil(a[1])}</span>`).join('');if(shown.b!==b){shown.b=b;$('buffs').innerHTML=b}
 $('game').classList.toggle('auto',S.auto>0);if(!S.spin)$('jack').hidden=true;caption();$('gas').style.width=S.auto/AUTO*100+'%';
 const p=S.players[0],a=aim(p),kind=!a?'grab':a.k==='talk'?a.r.ch:a.k==='pick'?'grab':a.k==='park'?p.hold.k:a.k;if(shown.a!==kind){shown.a=kind;$('act').innerHTML=ic(kind);$('act').style.setProperty('--c',COL[kind]||'#d8ff3e')}$('act').classList.toggle('dim',!a);
 /* coaching for the first clients */
 let t='';if(S.made<3&&S.tau<7){const btn=touch?'the big button':'Space',r=S.req.find(r=>r.ch==='call')||S.req[0];
  if(p.hold){const c=HUE[p.hold.k],m=p.hold.n>1?` It needs ${p.hold.n} slots in a row`:'';t=a&&a.q?`${touch?'Tap':'Press'} ${btn} to book this ${c} slot`:`Run to a free ${c} slot.${m}`}
  else if(p.work>=0)t='Stay with them for a second';
  else if(r)t={call:`The red phone is ringing! Answer with ${btn}`,wa:`WhatsApp! Run to the green phone and press ${btn}`,dm:`Instagram! Run to the purple phone and press ${btn}`,door:`Someone walked in. Pick them up with ${btn}`}[r.ch];
  if(touch&&r&&!p.hold&&p.work<0)t={call:'The red phone is ringing! Step into its circle',wa:'WhatsApp! Step into the green circle',dm:'Instagram! Step into the purple circle',door:'Someone walked in. Pick them up with the big button'}[r.ch]}
 if(S.auto)t=touch?`Autopilot ×${S.x}. Grab the coins!`:`Autopilot pays ×${S.x} and fills every slot. Grab the coins!`;
 else if(S.items.length&&S.jackpots<1)t=S.took?'Take one. Matching boxes pay more on autopilot':'Take one of the boxes. Three of them start autopilot';
 setTxt('coach',t);$('coach').hidden=!t}
function finale(){let n=0;for(let i=0;i<14;i++)setTimeout(()=>{const L=lev();puff(40,{x:rnd(-L.w,L.w),z:rnd(-L.d,L.d*.6),y:rnd(2,4.5),c:pick(PAPER),f:i%3===0,s:.12,v:7,up:6,g:5,life:1.5});if(ac){note(rnd(60,90),.4,{w:'sine',v:.4,to:30});hiss(.5,{t:'lowpass',f:2600,to:300,v:.25})}shake=.5},i*230);
 shout('Happy New Year!','lime');setTimeout(results,3000)}
const TITLES=['Lost in the diary','Front desk hero','Master of the diary','Fully booked!'];
function results(){if(state!=='play')return;state='end';$('game').classList.remove('auto');$('jack').hidden=true;$('game').dataset.s='end';const s=STARS[S.n].filter(v=>S.money>=v).length,pc=Math.round(fullness()*100),L=S.lost,sum=L.call+L.wa+L.dm+L.door;R0={money:S.money,s,pc,served:S.served,n:S.n,title:TITLES[s]};
 let top=0;const key='fullybooked.best'+S.n;try{top=+localStorage.getItem(key)||0;if(S.money>top)localStorage.setItem(key,S.money)}catch{}
 const worst=Object.keys(L).sort((a,b)=>L[b]-L[a])[0],tip=S.noshow>=4?`${S.noshow} people never showed up. A deposit makes them turn up or pay.`:L[worst]>=3?{call:`${L.call} calls rang out while your hands were full. Online booking picks up when you can’t.`,wa:`${L.wa} WhatsApp chats went cold. A booking link in the chat answers in a second.`,dm:`${L.dm} Instagram chats booked elsewhere. Put a booking link in your profile.`,door:`${L.door} people walked in and out again. A waiting list calls them back when a slot opens.`}[worst]:S.empty>8?`${S.empty} slots rode past empty. Fill the ones closest to the chair first.`:'Barely a gap all day. Your stylists need a holiday.';
 $('sheet').hidden=false;$('sheet').innerHTML=`<div class="card end"><div class="three">${[0,1,2].map(i=>`<i class="${i<s?'on':''}" style="--d:${.15+i*.22}s">${ic('star')}</i>`).join('')}</div><div class="body"><h2>${R0.title}</h2><p class="sum">${usd(S.money)}</p><p class="best">${top&&S.money>top?'New personal best':top?`Your best is ${usd(top)}`:'First day at the desk'}</p>
 <ul><li><b>${pc}%</b>of slots full</li><li><b>${S.served}</b>served</li><li><b>${S.lines}</b>lines</li><li><b>${usd(S.byAuto)}</b>by automation</li></ul>
 <div class="miss"><p>${sum?`Clients lost: ${sum}`:'Not a single client lost'}</p>${sum?['call','wa','dm','door'].map(k=>`<span style="--c:${COL[k]}"><i>${ic(k)}</i><em>${CHAN[k].name}</em><b>${L[k]}</b></span>`).join(''):''}</div><p class="tip">${tip}</p><a class="real" href="https://alteg.io/en/" target="_blank" rel="noopener"><span>Automate yours with</span>${logo(INK)}</a></div>
 <div class="row"><button class="big" id="re">Play again</button><button class="alt" id="copy">${touch?'Share result':'Copy result'}</button><button class="alt" id="pic">Save picture</button><button class="alt" id="quit">Main menu</button></div></div>`;
 $('re').onclick=()=>begin(S.n);$('quit').onclick=menu;$('re').focus({preventScroll:true});
 $('copy').onclick=async()=>{const w=await pass(`Fully Booked: ${R0.pc}% of slots full, ${usd(R0.money)}, ${R0.s} of 3 stars. Beat my front desk.`);if(w)$('copy').textContent=w};
 $('pic').onclick=async()=>{const b=$('pic');b.textContent='Drawing…';try{const c=await poster(R0),f=await new Promise(r=>c.toBlob(r,'image/png'));b.textContent={closed:'Save picture',failed:'Not saved. Try again'}[await keepPic(f)]||'Saved'}catch{b.textContent='Not saved. Try again'}}}
/* Inside a page of the site the game sits in a closed frame, and phones refuse sharing and saving from there.
   So it asks the page around it, and only those two things are possible. */
const framed=!/^http/.test(location.protocol);
const ask=(kind,data)=>new Promise(ok=>{const id=Math.random(),t=setTimeout(()=>done({}),60000),done=v=>{clearTimeout(t);removeEventListener('message',on);ok(v)},on=e=>{if(e.source===parent&&e.data?.fbk===id)done(e.data)};addEventListener('message',on);parent.postMessage({fbk:kind,id,...data},'*')});
const page={share:async d=>{try{await navigator.share(d);return'shared'}catch(e){return e.name==='AbortError'?'closed':'failed'}}};
function copy(text){const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;top:0;opacity:0;font-size:16px;user-select:text;-webkit-user-select:text';document.body.append(a);a.focus({preventScroll:true});a.setSelectionRange(0,text.length);let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}
/* a phone opens its own share sheet, a computer gets the text in the clipboard. Returns what to write on the button */
async function pass(text){const url=HOME;if(touch){const w=framed?(await ask('share',{text,url})).how:navigator.share?await page.share({text,url}):'failed';if(w==='shared'||w==='closed')return''}
 const line=(text?text+' ':'')+url;let ok=copy(line);if(!ok)try{await navigator.clipboard.writeText(line);ok=true}catch{}return ok?'Copied':url.replace(/^https?:..|\/$/g,'')}
async function keepPic(f){if(framed)return(await ask('save',{picture:f,touch})).how||'failed';const file=new File([f],'fully-booked.png',{type:'image/png'});if(touch&&navigator.canShare?.({files:[file]}))return page.share({files:[file]});
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='fully-booked.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);return'saved'}
$('share').onclick=async()=>{const w=await pass('');if(w)shout(w==='Copied'?'Link copied':w,'lime')};

/* a 1080 x 1920 picture for stories, shot in the real salon */
async function poster(r){
 const p=S.players[0],m=who[0]||stylist(p.look),c2=new T.PerspectiveCamera(30,1080/1250,.1,120),g=grp();sc.add(g);
 const keep=[arrow.visible,sc.fog.near,sc.fog.far];arrow.visible=false;ani.signA.visible=ani.signB.visible=false;
 const me=stylist(p.look),x=-.6,z=lev().z1-.4;me.g.position.set(x,0,z);me.g.rotation.y=.25;me.hl.position.set(-.5,1.5,.15);me.hr.position.set(.5,1.55,.15);me.fl.position.x=-.16;me.fr.position.x=.16;me.ring.visible=false;g.add(me.g);
 const cl=clientMesh({vip:true,x:0,z:0,look:{skin:'#c98352',hair:'#2b2030',dye:'#2fd6ff',cut:'quiff',top:'#ff3d8b',shoe:'#ffffff',acc:'shades',seed:9}});cl.g.position.set(x+1.35,0,z-.2);cl.g.rotation.y=-.35;cl.h.g.add(hairdo('quiff','#2fd6ff'));cl.hl.position.set(-.5,1.5,.15);cl.hr.position.set(.5,1.55,.15);cl.fl.position.x=-.16;cl.fr.position.x=.16;g.add(cl.g);
 const vis=[...who.flatMap(w=>w.card?[w.g,w.card]:[w.g]),...[...folk.values()].map(f=>f.g),...things.values(),ghost];const vv=vis.map(v=>v.visible);vis.forEach(v=>v.visible=false);parts.length=0;const h0=hemi.intensity,s0=sun.intensity;hemi.intensity=.95;sun.intensity=2.05;
 puff(130,{x:x+.6,z:z-.4,y:2.2,w:7,c:PAPER,f:1,s:.12,v:.6,up:1,life:5});stepParts(.3);
 c2.position.set(x+.6,2.5,z+6.4);c2.lookAt(x+.6,1.25,z);const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(1080,1250,false);R.render(sc,c2);
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const q=c.getContext('2d');q.fillStyle='#2b38ff';q.fillRect(0,0,1080,1920);q.drawImage(R.domElement,0,240);
 R.setPixelRatio(pr);R.setSize(W,H,false);sc.remove(g);vis.forEach((v,i)=>v.visible=vv[i]);arrow.visible=keep[0];hemi.intensity=h0;sun.intensity=s0;parts.length=0;
 q.fillStyle='#ff3d8b';q.beginPath();q.moveTo(0,0);q.lineTo(1080,0);q.lineTo(1080,235);q.lineTo(0,300);q.fill();q.fillStyle='#d8ff3e';q.beginPath();q.moveTo(0,1500);q.lineTo(1080,1425);q.lineTo(1080,1920);q.lineTo(0,1920);q.fill();
 q.textAlign='center';q.lineJoin='round';q.save();q.translate(540,205);q.rotate(-.05);q.font='165px "Bagel Fat One"';q.strokeStyle='#17115a';q.lineWidth=34;q.strokeText('Fully Booked',0,-14);q.fillStyle='#fff';q.fillText('Fully Booked',0,-22);q.restore();
 q.fillStyle='#17115a';q.font='250px "Bagel Fat One"';q.fillText(r.pc+'% full',540,1700,980);q.font='700 56px Gabarito';q.fillText(`${usd(r.money)} on the last working day of the year`,540,1778,1000);q.save();q.translate(428,1822);q.scale(.28,.28);q.fillStyle=INK;q.fill(new Path2D(LOGO.mark+LOGO.word),'evenodd');q.restore();
 for(let i=0;i<3;i++){q.save();q.translate(330+i*210,1460-i*14);q.scale(7,7);q.translate(-12,-12);const s=new Path2D('M12 1.500l3.200 6.800 7.300.9-5.400 5.100 1.400 7.400L12 18l-6.500 3.700 1.400-7.400L1.500 9.200l7.300-.9z');q.lineWidth=2.4;q.strokeStyle='#17115a';q.stroke(s);q.fillStyle=i<r.s?'#ffd22e':'#ffffff';q.fill(s);q.restore()}
 return c}
window.gamePoster=poster;

/* ---------- controls: physical keys, so any keyboard language works ---------- */
const keys={};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(state!=='play')return;const k=e.code;
 if(k==='Escape'||k==='KeyP'){setPause(!paused);e.preventDefault();return}if(paused)return;
 if(/^(Key[WASDEF]|Arrow|Space|Enter|Shift|Numpad0|Slash)/.test(k)){e.preventDefault();if(e.repeat)return;keys[k]=1;const a=S.players[0],b=S.n>1?S.players[1]:null;
  if(k==='Space'||k==='KeyE')a.act=true;if(k==='ShiftLeft'||k==='KeyF')a.dsh=true;if(k==='Enter'||k==='Numpad0')(b||a).act=true;if(k==='ShiftRight'||k==='Slash')(b||a).dsh=true}});
addEventListener('keyup',e=>{delete keys[e.code]});addEventListener('blur',()=>{Object.keys(keys).forEach(k=>delete keys[k]);if(state==='play')setPause(true)});
addEventListener('visibilitychange',()=>{if(document.hidden){setPause(true);quiet?.pause()}});
const joy={id:null,x:0,y:0,dx:0,dy:0};
const base=()=>{const q=$('stick').style,g=stage.getBoundingClientRect();q.left=joy.x-g.left+'px';q.top=joy.y-g.top+'px'};
stage.addEventListener('pointerdown',e=>{if(state!=='play'||paused||e.pointerType==='mouse')return;if(!touch){touch=true;document.documentElement.classList.add('touch');fit()}if(joy.id!==null)return;joy.id=e.pointerId;joy.x=e.clientX;joy.y=e.clientY;joy.dx=joy.dy=0;stage.setPointerCapture(e.pointerId);base();$('stick').classList.add('on')});
stage.addEventListener('pointermove',e=>{if(e.pointerId!==joy.id)return;let x=e.clientX-joy.x,y=e.clientY-joy.y;const l=Math.hypot(x,y),R=44;if(l>R){const k=(l-R)/l;joy.x+=x*k;joy.y+=y*k;x-=x*k;y-=y*k;base()}joy.dx=x/R;joy.dy=y/R;$('nub').style.transform=`translate(${x*.8}px,${y*.8}px)`});
const lift=e=>{if(e.pointerId===joy.id){joy.id=null;joy.dx=joy.dy=0;const q=$('stick');q.classList.remove('on');q.style.left=q.style.top='';$('nub').style.transform=''}};stage.addEventListener('pointerup',lift);stage.addEventListener('pointercancel',lift);
$('act').addEventListener('pointerdown',e=>{e.preventDefault();if(state==='play'&&!paused)S.players[0].act=true});$('dash').addEventListener('pointerdown',e=>{e.preventDefault();if(state==='play'&&!paused)S.players[0].dsh=true});
function control(){const K=k=>keys[k]?1:0,a=S.players[0],b=S.n>1?S.players[1]:null;let x=K('KeyD')-K('KeyA'),y=K('KeyS')-K('KeyW'),u=K('ArrowRight')-K('ArrowLeft'),v=K('ArrowDown')-K('ArrowUp');if(b){b.mx=u;b.mz=v}else{x=clamp(x+u,-1,1);y=clamp(y+v,-1,1)}if(joy.id!==null){x=joy.dx;y=joy.dy}a.mx=x;a.mz=y;
 if(touch&&!a.hold&&a.work<0&&!a.act){const q=aim(a);if(q&&q.k==='talk'){const c=lev().chans[q.i];if(Math.hypot(c.x-a.x,c.z-a.z)<c.R)a.act=true}}}
$('solo').onclick=()=>begin(1);$('duo').onclick=()=>begin(2);$('pause').onclick=()=>setPause(!paused);
$('swap').onclick=()=>{mine=(mine+1)%LOOKS.length;try{localStorage.setItem('fullybooked.look',mine)}catch{}S.players[0].look=mine;if(S.players[1].look===mine)S.players[1].look=(mine+1)%LOOKS.length;const p=S.players[0];puff(24,{x:p.x,z:p.z,y:1,c:PAPER,s:.09,v:4,up:4,life:.7})};
$('brand').insertAdjacentHTML('afterbegin',logo());
const sIcon=()=>{$('sound').innerHTML=ic(mute?'mute':'snd');$('sound').setAttribute('aria-pressed',String(!mute))};sIcon();$('sound').onclick=()=>{mute=!mute;sIcon();if(ac)wake();try{localStorage.setItem('fullybooked.mute',mute?'1':'0')}catch{}};

/* ---------- loop ---------- */
let slow=0,frames=0;
function frame(now){requestAnimationFrame(frame);if(document.hidden||gameTest.hold)return;const raw=last?(now-last)/1000:0,dt=Math.min(.05,raw);last=now;
 if(!paused&&dt){acc+=dt;while(acc>=1/60){acc-=1/60;if(S.on){if(state==='idle'){S.players.forEach(p=>p.bot||bot(p,.12))}else control();update(1/60)}}
  events();if(state==='idle'&&(!S.on||S.tau>17)){demo()}sync(dt);if(state==='play'&&S.on)hud();
  if(state==='play'&&raw<.2){frames++;if(raw>.028)slow++;if(frames>90){if(slow>50&&dpr>.8){dpr=Math.max(.8,dpr*.8);size()}frames=slow=0}}}
 music();ringing();R.render(sc,cam)}
window.gameTest={ani:()=>ani,hold:false,info:()=>[R.info.render.calls,R.info.render.triangles,parts.length,folk.size],frame:(dt,dry)=>{events();sync(dt);if(state==='play')hud();if(!dry)R.render(sc,cam)},get state(){return state}};
async function boot(d){
 await Promise.all([loadIcons(),Promise.race([Promise.all([document.fonts.load('200px "Bagel Fat One"','FULLY BOOKED'),document.fonts.load('700 60px Gabarito','WhatsApp Instagram')]),new Promise(r=>setTimeout(r,2500))])]);
 W=stage.clientWidth;H=stage.clientHeight;
 if(d?.S&&d.S.on&&!d.S.demo){newGame(d.S.layout,d.S.n,null);Object.assign(S,d.S);state='play';build(S.layout);$('game').dataset.s='play';$('menu').hidden=true;size();hud();sync(.016);setPause(true)}else{demo();size()}
 $('load').remove();const ro=new ResizeObserver(size);ro.observe(stage);requestAnimationFrame(frame)}
const go=d=>boot(d).catch(e=>{console.error(e);$('load').textContent='This browser can’t show 3D. Try another one.'});
go();
}
