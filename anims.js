/* Proyector de pins — animaciones. La app revisa version.txt y recarga este archivo sin parar la proyección. */
window.PP_VERSION='1796410534';
window.PP_DEFINE=function(h){const{PI,clamp,ease,eOut,hash,circ,rr,rgba,hx,mixc,grain}=h;const mh=(a,b,q)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*q).toString(16).padStart(2,'0')).join('')};
const BEAT=()=>window.PP_BEAT||{p:0,n:0,on:false};
const stp=(t,b,r)=>b.on?{n:b.n,k:ease(clamp((1-b.p)*1.4))}:{n:Math.floor(t*r),k:ease(clamp((t*r%1)*3))};
const pg=(c,pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const GY=.82,SKY=['#b0ae8c','#c2c4a4','#a9c6d8','#3d7fd8','#4a86d6','#7fa6d8','#e6b8a2','#de7f74','#6e5a86','#2b2e52'],GND=['#d4b598','#d4b598','#c9a98c','#a88270','#a88270','#b08a76','#9c6f60','#7a4f4a','#4a3a4a','#2a2234'];
const SP={pink:'#f6d9d0',terra:'#b06c52',coral:'#e07873',yel:'#e4c33f',green:'#3f6e45',blue:'#2e4b9c',grey:'#8f8585',dark:'#3b2427',white:'#fbfaf6'};
const spal=(i,cs)=>({bg:SKY[i],ink:GND[i],c:cs});
const sky=(c,W,H,p)=>{const g=c.createLinearGradient(0,0,0,H*GY);g.addColorStop(0,mh(p.bg,'#ffffff',.14));g.addColorStop(1,p.bg);c.fillStyle=g;c.fillRect(0,0,W,H)};
const gnd=(c,W,H,p,y)=>{c.fillStyle=p.ink;c.fillRect(0,(y||GY)*H,W,H)};
return[
{id:'bauhaus',name:'Bauhaus 1923',desc:'Del cartel Bauhaus Ausstellung: círculo azul, semicírculo blanco que gira sobre el bloque negro, cuadrados que flotan y líneas que se estiran.',
 pal:{bg:'#efe6d6',ink:'#151515',c:['#d8432c','#eeb522','#1f3f8f','#9b948c']},txt:{},
 draw(c,W,H,t,p){const u=H/10*p.scale,cx=W*.56,C=p.c,X=v=>cx+v*u,Y=v=>H/2+(v-5)*u;
  c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  c.fillStyle=C[1];c.fillRect(X(-2.4),Y(3.2+Math.sin(t*.7)*.8),u*1.4,u*2);
  c.fillStyle=C[2];circ(c,X(1.7+Math.sin(t*.5)*.5),Y(2.4),u*1.5);
  c.fillStyle=p.ink;c.fillRect(X(-1),Y(3.8),u*2,u*4.6);
  c.fillStyle=p.bg;c.beginPath();c.arc(X(.6),Y(5.6),u*1.3,t*.6,t*.6+PI);c.closePath();c.fill();
  c.fillStyle=C[0];c.fillRect(X(1.2),Y(5.4+Math.sin(t*.9+1)*.5),u*1.9,u*2);
  c.fillStyle=C[3];c.fillRect(X(-1.9+Math.sin(t*.6+2)*.4),Y(7.6),u*1.5,u*1.4);
  c.fillStyle=C[0];circ(c,X(-3.4+Math.cos(t*.8)*.6),Y(7),u*1.1);
  c.strokeStyle=p.ink;c.lineWidth=Math.max(1,u*.07);c.beginPath();
  for(let i=0;i<3;i++){const y=Y(6.2+i*.3);c.moveTo(X(-4.6),y);c.lineTo(X(-4.6)+u*3.4*(.55+.45*Math.sin(t*1.2+i*.6)),y)}
  c.moveTo(X(.1),Y(.8));c.lineTo(X(.1),Y(9.2));c.moveTo(X(-1),Y(8.6));c.lineTo(X(3.3),Y(8.6));c.stroke();
  c.fillStyle=p.ink;c.fillRect(X(.3),Y(7.9),u*.7,u*.7);}},
{id:'trails',name:'Píldoras con estela',desc:'Del cartel de cápsulas a 45°: cabeza sólida, cola que se funde con el fondo y grano de impresión. La retícula avanza en diagonal sin fin.',
 pal:{bg:'#f3ece8',ink:'#222222',c:['#f7a3d3','#0a72d8','#f42a0a','#f6a80c']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const cols=[p.c[0],p.c[1],p.c[2],p.ink,p.c[3]],S=H*.26*p.scale,T=S*.71,L=S*2,v=S*.32,sx=t*v,sy=-t*v,m=L+S;
  const i0=Math.floor((-m-sx)/S),i1=Math.ceil((W+m-sx)/S),j0=Math.floor((-m-sy)/S),j1=Math.ceil((H+m-sy)/S);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*S+sx,y=j*S+sy;if(x<-T||y>H+L||y<-T||x>W+L)continue;
   const col=cols[(((i*2+j*3)%5)+5)%5],len=L*(.88+.12*Math.sin(t*.9+i*1.7+j*2.3));
   c.save();c.translate(x,y);c.rotate(-PI/4);const g=c.createLinearGradient(-len,0,0,0);
   g.addColorStop(0,rgba(col,0));g.addColorStop(.5,rgba(col,.3));g.addColorStop(.84,rgba(col,.95));g.addColorStop(1,col);c.fillStyle=g;
   rr(c,-len,-T/2,len+T/2,T,[0,T/2,T/2,0]);c.fill();c.restore()}
  grain(c,W,H,.09);}},
{id:'iso',name:'Cubos isométricos',desc:'Del pin de rombos negros y verdes: una retícula isométrica cuyas caras se giran y cambian de color en olas, armando y desarmando cubos.',
 pal:{bg:'#ffffff',ink:'#000000',c:['#4e6a30','#4e6a30','#000000','#4e6a30']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const a=H*.15*p.scale,w=a*Math.sqrt(3),rows=Math.ceil(H/(1.5*a))+2,cols=Math.ceil(W/w)+2;
  const F=[[[0,-a],[w/2,-a/2],[0,0],[-w/2,-a/2]],[[-w/2,-a/2],[0,0],[0,a],[-w/2,a/2]],[[0,0],[w/2,-a/2],[w/2,a/2],[0,a]]];
  const pick=r=>r<.42?null:r<.74?p.ink:r<.88?p.c[0]:p.c[1];
  for(let j=-1;j<rows;j++)for(let i=-1;i<cols;i++){const cx=i*w+(((j%2)+2)%2)*w/2,cy=j*1.5*a;
   for(let f=0;f<3;f++){const id=i*31+j*57+f*13,ph=t*.32+hash(id)*.6-cx/W*.9,n=Math.floor(ph),k=ph-n;
    const nw=pick(hash(id+n*101)),od=pick(hash(id+(n-1)*101));let col=nw,sc=1;
    if(k<.3){const q=k/.3;if(q<.5){col=od;sc=1-ease(q*2)}else sc=ease((q-.5)*2)}
    if(!col||sc<=.01)continue;const P=F[f],mx=(P[0][0]+P[2][0])/2,my=(P[0][1]+P[2][1])/2;
    c.fillStyle=col;c.beginPath();P.forEach(([px,py],q)=>{const X=cx+mx+(px-mx)*sc,Y=cy+my+(py-my)*sc;q?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fill()}}}},
{id:'ribbon',name:'Cinta en espiral',desc:'De «Colourful paths ahead»: un tubo grueso enrollado en espiral, con bandas de color que se funden y fluyen a lo largo de la cinta mientras gira. Ocupa todo el ancho y se concentra arriba.',
 pal:{bg:'#ddd5cf',ink:'#5c0024',c:['#f3501e','#e8cfa6','#b4aaea','#e8004f']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const cols=[p.c[0],p.ink,p.c[1],p.c[2],p.c[3],p.c[1]].map(hx),nc=cols.length,R=H*.34*p.scale,r=H*.1*p.scale,N=1500,ph=1.05,cp=Math.cos(ph),sp=Math.sin(ph),D=H*6,pts=[];
  for(let i=0;i<N;i++){const u=i/(N-1),th=u*4.6*2*PI+t*.5,x=((u-.5)*W*1.3+Math.sin(t*.3+u*3)*W*.03)/cp,rr_=R*(.78+.22*Math.sin(u*2*PI+t*.4));
   const y3=Math.cos(th)*rr_,z3=Math.sin(th)*rr_,X=x*cp+z3*sp,Z=-x*sp+z3*cp,f=1/(1+Z/D);
   let k=((u*7+t*.18)%nc+nc)%nc;const a=Math.floor(k),q=k-a,s2=q*q*(3-2*q),A=cols[a],B=cols[(a+1)%nc];
   pts.push([W/2+X*f,H*.43+y3*f,Z,r*f,`rgb(${A.map((v,j)=>Math.round(v+(B[j]-v)*s2))})`])}
  pts.sort((m,n)=>n[2]-m[2]);for(const q of pts){c.fillStyle=q[4];circ(c,q[0],q[1],q[3])}
  grain(c,W,H,.05);}},
{id:'funnel',name:'Embudo de franjas',desc:'Del pin de franjas que se doblan hacia dentro: franjas radiales que se tuercen alrededor de un centro alto, como mirar dentro de un embudo que gira.',
 pal:{bg:'#cbbab2',ink:'#300016',c:['#ff7a6e','#8b4300','#f59cf0','#ff4500']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const cols=[p.c[0],p.c[1],p.c[2],p.ink,p.c[3],p.c[1]],n=Math.max(12,Math.round(34/p.scale)),cx=W/2+Math.sin(t*.2)*W*.05,cy=H*.34,Rm=Math.hypot(W,H),St=64,r0=H*.3,tw=Math.sin(t*.35)*1.5+.6;
  const ang=(i,r)=>i/n*2*PI+t*.06+tw/(1+(r/r0)**4);
  for(let i=0;i<n;i++){const col=cols[i%cols.length],g=c.createRadialGradient(cx,cy,0,cx,cy,Rm*.6);
   g.addColorStop(0,col);g.addColorStop(.35,cols[(i+2)%cols.length]);g.addColorStop(.55,col);g.addColorStop(1,col);c.fillStyle=g;c.beginPath();
   for(let k=0;k<=St;k++){const r=((k/St)**1.6)*Rm,a=ang(i,r);const X=cx+Math.cos(a)*r,Y=cy+Math.sin(a)*r;k?c.lineTo(X,Y):c.moveTo(X,Y)}
   for(let k=St;k>=0;k--){const r=((k/St)**1.6)*Rm,a=ang(i+1,r);c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}
   c.closePath();c.fill()}
  grain(c,W,H,.05);}},
{id:'columns',name:'Columnas isométricas',desc:'Del pin de bloques isométricos rosa, azul, naranja y amarillo: columnas que suben y bajan en olas, con sombras de grano y estrellas de líneas que giran. Abajo en el centro las columnas se quedan bajas.',
 pal:{bg:'#efece4',ink:'#111111',c:['#f29bd9','#f0522a','#1a6af0','#f2d43c']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const a=H*.1*p.scale,c3=a*.866,ox=W/2,oy=H*.18,n=Math.ceil(Math.max(W/c3,H/a))+2,s=.84;
  const P=(x,y,z)=>[ox+(x-y)*c3,oy+(x+y)*a*.5-z];
  const poly=(pts,fill)=>{c.fillStyle=fill;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
  for(let d=-n;d<=2*n;d++)for(let gx=-n;gx<=2*n;gx++){const gy=d-gx;if(gy<-n||gy>2*n)continue;
   if(hash(gx*13+gy*71)>.42)continue;const base=P(gx+.5,gy+.5,0);if(base[0]<-a*2||base[0]>W+a*2||base[1]<-a||base[1]>H+a*6)continue;
   const dm=Math.hypot((base[0]-W/2)/(W*.35),(base[1]-H)/(H*.45)),mk=.25+.75*clamp(dm-.3);
   const z=a*(.4+3.2*(.5+.5*Math.sin(t*.8+gx*.55-gy*.42)))*mk,x0=gx,x1=gx+s,y0=gy,y1=gy+s;
   const L=[P(x0,y1,z),P(x1,y1,z),P(x1,y1,0),P(x0,y1,0)],Rf=[P(x1,y0,z),P(x1,y1,z),P(x1,y1,0),P(x1,y0,0)];
   const side=(pts,col)=>{const g=c.createLinearGradient(0,pts[0][1],0,pts[3][1]);g.addColorStop(0,col);g.addColorStop(.5,col);g.addColorStop(1,p.ink);poly(pts,g)};
   side(L,(gx+gy)%2?p.c[1]:p.c[2]);side(Rf,p.c[3]);poly([P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)],p.c[0])}
  grain(c,W,H,.13);
  c.strokeStyle=p.ink;c.lineWidth=Math.max(1,H*.003);
  [[.16,.2],[.86,.3]].forEach(([fx,fy],k)=>{const R=a*(1.1+.15*Math.sin(t*1.3+k)),X=W*fx,Y=H*fy;c.beginPath();
   for(let i=0;i<28;i++){const an=i/28*2*PI+t*.25*(k?-1:1);c.moveTo(X+Math.cos(an)*R*.08,Y+Math.sin(an)*R*.08);c.lineTo(X+Math.cos(an)*R,Y+Math.sin(an)*R)}c.stroke()});}},
{id:'stairs',name:'Escalera',desc:'De la retícula de cuadrados y triángulos negros: los triángulos giran 90° en ola diagonal y los cuadrados respiran.',
 pal:{bg:'#f7f4ea',ink:'#111111',c:['#5b3fd8','#e53c1b','#178a5a','#f2c40c']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const rows=Math.max(3,Math.round(6/p.scale)),cell=H/rows,cols=Math.ceil(W/cell)+1,ox=(W-cols*cell)/2,h=cell/2;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=ox+i*cell,y=j*cell,type=((i-j)%3+3)%3;
   if(type===0){const ins=cell*.06*(1+Math.sin(t*1.5-(i+j)*.5));c.fillStyle=p.c[((i*3+j*5)%4+4)%4];c.fillRect(x+ins,y+ins,cell-2*ins,cell-2*ins)}
   else if(type===1){const ph=t*.45-(i+j)*.12,a=(Math.floor(ph)+ease(clamp((ph-Math.floor(ph)-.65)/.35)))*PI/2;
    c.save();c.translate(x+h,y+h);c.rotate(a);c.fillStyle=p.ink;c.beginPath();c.moveTo(-h,-h);c.lineTo(h,h);c.lineTo(-h,h);c.closePath();c.fill();c.restore()}}}},
{id:'frag',name:'Fragmente',desc:'Del cartel de módulos negros redondeados: cada esquina se abre y se cierra a su ritmo y el círculo naranja salta de celda en celda.',
 pal:{bg:'#f2f1ec',ink:'#0d0d0d',c:['#f28c0f','#e8442a','#2f7fd6','#f2c40c']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const rows=Math.max(2,Math.round(3/p.scale)),cell=H*.84/rows,gap=cell*.07,cols=Math.max(1,Math.floor(W*.9/cell)),ox=(W-cols*cell)/2,oy=(H-rows*cell)/2,m=(cell-gap)/2;
  c.fillStyle=p.ink;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const r=[0,1,2,3].map(k=>m*ease(clamp((.5+.5*Math.sin(t*.8+i*1.3+j*2.1+k*1.9)-.2)/.6)));
   rr(c,ox+i*cell+gap/2,oy+j*cell+gap/2,cell-gap,cell-gap,r);c.fill()}
  const st=Math.floor(t/2.4),f=ease(clamp((t/2.4-st)*2.5)),n=cols*rows,pa=Math.floor(hash(st-1)*n),pb=Math.floor(hash(st)*n);
  const px=a=>ox+(a%cols)*cell+cell/2,py=a=>oy+Math.floor(a/cols)*cell+cell/2;
  c.fillStyle=p.c[0];circ(c,px(pa)+(px(pb)-px(pa))*f,py(pa)+(py(pb)-py(pa))*f,m*.92);}},
{id:'balance',name:'Gleichgewicht',desc:'Del pin de formas apiladas: semicírculo, rombo, círculo, píldora y triángulo se balancean sin caerse.',
 pal:{bg:'#efedea',ink:'#0b7a3b',c:['#ef1c1c','#f2a2c8','#1640d6','#f5c000']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);const u=H/10*p.scale,C=p.c;
  c.translate(W/2,H*.5+u*3.6);c.rotate(Math.sin(t*.7)*.06);
  c.fillStyle=C[3];c.beginPath();c.moveTo(-u,0);c.lineTo(u,0);c.lineTo(0,-u*1.5);c.closePath();c.fill();
  c.fillStyle=C[2];const bx=Math.sin(t*1.1)*u*.4;rr(c,bx-u*1.5,-u*2.65,u*3,u*1.1,[u*.55,u*.55,u*.55,u*.55]);c.fill();
  c.fillStyle=C[0];circ(c,Math.sin(t*1.1+.8)*u*.5,-u*3.65,u*.95);
  c.save();c.translate(-u*1.1+Math.sin(t*.9+1.6)*u*.4,-u*5.55);c.rotate(PI/4+Math.sin(t*.8)*.25);c.fillStyle=C[1];c.fillRect(-u*.65,-u*.65,u*1.3,u*1.3);c.restore();
  c.save();c.translate(u*.3+Math.sin(t*.7+2.4)*u*.5,-u*6.55);c.rotate(Math.sin(t*.9)*.3);c.fillStyle=p.ink;c.beginPath();c.arc(0,0,u*1.6,PI,2*PI);c.closePath();c.fill();c.restore();}},
{id:'halves',name:'Halbkreise',desc:'Del cartel Bauhaus de semicírculos: la columna izquierda baja y la derecha sube, así las mitades se recombinan sin parar.',
 pal:{bg:'#ece3d6',ink:'#151515',c:['#d63b2f','#e2b13c','#2d5aa8','#151515']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);const r=H/6*.92*p.scale,step=r*2.08,x=W/2,C=p.c;
  const col=(sh,a0,cols)=>{const k0=Math.floor((-r-sh)/step),k1=Math.ceil((H+r-sh)/step);
   for(let k=k0;k<=k1;k++){c.fillStyle=cols[((k%3)+3)%3];c.beginPath();c.arc(x,k*step+sh,r,a0,a0+PI);c.closePath();c.fill()}};
  col(t*r*.45,PI/2,[p.ink,C[2],C[1]]);col(-t*r*.45+step*.5,-PI/2,[C[0],C[1],C[2]]);}},
{id:'snakes',name:'Serpentinas',desc:'Del cartel de cápsulas sobre negro: piezas en forma de U con degradados que nacen de un punto blanco en cada curva, y círculos entre ellas. Las filas se deslizan en sentidos opuestos.',
 pal:{bg:'#1b1b1b',ink:'#ffffff',c:['#3d7fe0','#ef5a3a','#f6cf4a','#4aa889']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const T=H*.15*p.scale,g=T*.16,ph=2*T+g,cols=[p.c[0],p.c[1],p.c[2],p.c[3],'#9b5de5'],Uw=Math.max(W*.62,T*7),nU=Math.ceil(W/Uw)+2;
  const piece=(x0,xt,x1,y,right,ca,cb)=>{const cx=xt,cy=y+T/2;c.lineWidth=T;c.lineCap='round';
   c.beginPath();c.moveTo(x0,y);c.lineTo(xt,y);c.arc(cx,cy,T/2,-PI/2,PI/2,!right);c.lineTo(x1,y+T);
   let g1;if(c.createConicGradient){g1=c.createConicGradient((right?PI:0)+Math.sin(t*.4)*.5,cx,cy);g1.addColorStop(0,ca);g1.addColorStop(.5,cb);g1.addColorStop(1,ca)}
   else{g1=c.createLinearGradient(Math.min(x0,x1),0,Math.max(x0,x1),0);g1.addColorStop(0,ca);g1.addColorStop(1,cb)}
   c.strokeStyle=g1;c.stroke();const g2=c.createRadialGradient(cx,cy,0,cx,cy,T*1.7);g2.addColorStop(0,rgba(p.ink,.95));g2.addColorStop(.4,rgba(p.ink,.3));g2.addColorStop(1,rgba(p.ink,0));c.strokeStyle=g2;c.stroke()};
  const dot=(x,y,ca)=>{const gr=c.createLinearGradient(0,y-T/2,0,y+T/2);gr.addColorStop(0,ca);gr.addColorStop(1,rgba(p.ink,.9));c.fillStyle=gr;circ(c,x,y,T/2*(.92+.08*Math.sin(t*2+x)))};
  for(let k=-1;k*ph<H+T;k++){const y=k*ph-T*.35,dir=k%2?1:-1,sh=t*T*.45*dir+k*Uw*.37,u0=Math.floor((-Uw-sh)/Uw);
   for(let u=u0;u<u0+nU+1;u++){const ux=u*Uw+sh,r1=hash(k*91+u*7),r2=hash(k*91+u*7+1),r3=hash(k*91+u*7+2),Lt=Math.min(Uw*(.45+.25*r2),Uw-2.4*T),Lb=Lt*(.4+.45*r3);
    const ci=(((k*2+u)%5)+5)%5,ca=cols[ci],cb=cols[(ci+2)%5];
    if(r1<.5){const xt=ux+Lt;piece(ux,xt,xt-Lb,y,true,ca,cb);dot(xt+T+g,y,cols[(ci+3)%5])}
    else{const xt=ux;piece(ux+Lt,xt,xt+Lb,y,false,ca,cb);dot(ux+Lt+T+g,y,cols[(ci+3)%5])}}}}},
{id:'waves',name:'Cintas onduladas',desc:'De «wavey textures»: cintas de papel de pie que siguen curvas onduladas, con luz y sombra según cada pliegue. Las ondas viajan de lado a lado.',
 pal:{bg:'#eeeee6',ink:'#1d1f4f',c:['#4a6cf0','#8cc157','#ef8fc0','#3f7f2f']},txt:{},
 draw(c,W,H,t,p){c.fillStyle=p.bg;c.fillRect(0,0,W,H);
  const n=6,hg=H*.24*p.scale,A=H*.17*p.scale,N=150;
  for(let r=0;r<n;r++){const col=p.c[r%4],dk=mixc(col,p.ink,.6),hi=mixc(col,'#ffffff',.25),by=H*(-.12+r*.19),k1=(1.3+r*.25)*2*PI/W,ph1=t*.45*(r%2?1:-1)+r*1.7,k2=k1*2.3,ph2=t*.3+r;
   const yp=x=>(A*Math.sin(k1*x+ph1)+A*.35*Math.sin(k2*x+ph2))*.6;
   const x0=-W*.02,x1=W*1.02,gr=c.createLinearGradient(x0,0,x1,0);
   for(let i=0;i<=48;i++){const x=x0+(x1-x0)*i/48,m=(yp(x+2)-yp(x-2))/4,l=.25+.75*(.5+.5*Math.tanh(m*1.6));gr.addColorStop(i/48,mixc(dk,col,l))}
   c.fillStyle=gr;c.beginPath();for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=by+yp(x);i?c.lineTo(x,y):c.moveTo(x,y)}
   for(let i=N;i>=0;i--){const x=x0+(x1-x0)*i/N;c.lineTo(x,by+yp(x)+hg)}c.closePath();c.fill();
   const sh=c.createLinearGradient(0,by-A*.6,0,by+A*.6+hg);sh.addColorStop(0,rgba(p.ink,0));sh.addColorStop(1,rgba(p.ink,.28));c.fillStyle=sh;c.fill();
   c.strokeStyle=hi;c.lineWidth=Math.max(1,H*.003);c.beginPath();for(let i=0;i<=N;i++){const x=i/N*W*1.04-W*.02,y=by+yp(x);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
  grain(c,W,H,.06);}},
{id:'blocks',name:'Bloques de colores',desc:'De la arquitectura de volúmenes rosa, terracota, amarillo y verde vistos desde abajo: los bloques suben y bajan despacio, las ventanas hundidas proyectan su sombra y la luz cambia sobre las caras.',
 pal:{bg:'#b0ae8c',ink:'#e2564a',c:['#f6d9d0','#b06c52','#e4c33f','#3f6e45']},txt:{},
 draw(c,W,H,t,p){const mh=(a,b,q)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*q).toString(16).padStart(2,'0')).join('')};c.fillStyle=p.bg;c.fillRect(0,0,W,H);const k=.577,s=p.scale,C=p.c,dark=x=>mh(x,'#000000',.22),olive=mh(p.bg,'#000000',.25),sky2=mh('#98c1cc',p.bg,.2),blue=mh('#2e4b9c',C[0],.05);
  const poly=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
  const B=[{x:.9,y:.22,l:.22,r:.42,L:C[1],R:C[0]},{x:.38,y:.06,l:.58,r:.62,L:C[0],R:C[1],wl:[.32,.82,.2,.27,p.ink],wr:[.28,.4,.52,1.2,olive]},
   {x:.66,y:.36,l:.15,r:.36,L:C[2],R:mh(C[0],C[1],.35),wr:[.2,.45,.12,.58,sky2]},{x:.1,y:.52,l:.3,r:.26,L:mh(C[0],'#ffffff',.2),R:blue},{x:.58,y:.7,l:.62,r:.33,L:C[0],R:C[3]}];
  B.forEach((b,i)=>{const cx=W*b.x+Math.sin(t*.12+i)*W*.012,ty=H*(b.y+.05*Math.sin(t*.35+i*1.3)),wl=H*b.l*s,wr=H*b.r*s,lt=.5+.5*Math.sin(t*.25+i*.4);
   poly([[cx,ty],[cx-wl,ty+wl*k],[cx-wl,H+20],[cx,H+20]],mh(b.L,dark(b.L),.15*lt));
   poly([[cx,ty],[cx+wr,ty+wr*k],[cx+wr,H+20],[cx,H+20]],mh(b.R,dark(b.R),.35-.25*lt));
   const win=(w,side)=>{if(!w)return;const[u1,u2,v1,v2,col]=w,sw=side<0?wl:wr,P=(u,v)=>[cx+side*u*sw,ty+u*sw*k+v*H*s];
    poly([P(u1,v1),P(u2,v1),P(u2,v2),P(u1,v2)],col);const d=.02;poly([P(u1,v1),P(u2,v1),P(u2,v1+d),P(u1+.03,v1+d)],dark(col));
    poly([P(u1,v1),P(u1+.03,v1+d),P(u1+.03,v2),P(u1,v2)],dark(dark(col)))};
   win(b.wl,-1);win(b.wr,1)});
  grain(c,W,H,.08);}},
{id:'patio',name:'Patio de sol',desc:'De la arquitectura de planos lisos con cielo azul: el sol se mueve, la sombra barre el muro coral y el suelo, y la torre pasa de luz a sombra. Las capas se desplazan un poco, como un travelling lento.',
 pal:{bg:'#3d7fd8',ink:'#3b2427',c:['#e07873','#8f8585','#fbfaf6','#a88270']},txt:{},
 draw(c,W,H,t,p){const mh=(a,b,q)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*q).toString(16).padStart(2,'0')).join('')};c.fillStyle=p.bg;c.fillRect(0,0,W,H);const C=p.c,sun=Math.sin(t*.18),sh=mh(C[2],'#000000',.5),dk=mh(p.ink,'#000000',.1);
  const poly=(pts,col,dx)=>{c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>{const X=(x+dx)*W,Y=y*H;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fill()};
  const px=Math.sin(t*.1)*.02;
  poly([[.35,.16],[.43,.1],[.43,.47],[.35,.5]],mh(C[2],sh,clamp(.5-sun*.6)),px*.4);poly([[.43,.1],[.56,.18],[.56,.42],[.43,.47]],mh(sh,C[2],clamp(.5+sun*.6)*.7),px*.4);
  poly([[.33,.5],[1.1,.12],[1.1,1.1],[.33,1.1]],C[0],px*.7);
  const sx=.86+sun*.28;poly([[.62,.54],[sx,.89],[.62,.89]],mh(p.ink,C[0],.12),px);
  poly([[-.1,.47],[.62,.54],[.62,.89],[-.1,.9]],C[1],px);
  poly([[-.1,.885],[1.1,.885],[1.1,1.1],[-.1,1.1]],dk,px*1.2);
  const tx=.42-sun*.12;poly([[tx,1.02],[1.1,.92],[1.1,1.02]],C[3],px*1.2);}},
{id:'s01',name:'Serie 01 · Horizonte',desc:'Serie arquitectónica, amanecer. Una línea de volúmenes planos sobre el suelo: suben y bajan, y en cada golpe de la música saltan.',
 pal:spal(0,[SP.pink,SP.terra,SP.yel,SP.green]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),bp=b.p,C=p.c,g=GY*H;sky(c,W,H,p);let x=-W*.02,i=0;
  while(x<W*1.02){const r=hash(i*17+3),w=W*(.06+.07*hash(i*5+1))*p.scale,h=H*(.12+.38*r)*(.85+.15*Math.sin(t*.5+i*.9))+bp*H*.16*(.4+.6*hash(i+9)),col=C[i%4];
   c.fillStyle=col;c.fillRect(x,g-h,w,h);c.fillStyle=mh(col,'#000000',.22);c.fillRect(x+w*.82,g-h,w*.18,h);
   if(r>.35){c.fillStyle=mh(col,'#000000',.35);c.fillRect(x+w*.25,g-h*.75,w*.18,h*.4*(.6+.4*Math.sin(t+i)))}
   x+=w+W*.008;i++}
  gnd(c,W,H,p);grain(c,W,H,.06)}},
{id:'s02',name:'Serie 02 · Torres',desc:'Serie arquitectónica, mañana. Torres vistas desde abajo que suben y bajan con fuerza, con cada golpe empujándolas hacia arriba.',
 pal:spal(1,[SP.pink,SP.terra,SP.yel,SP.blue]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),bp=b.p,C=p.c,k=.577;sky(c,W,H,p);
  [[.12,.42,.22,.18],[.93,.36,.2,.2],[.33,.12,.35,.3],[.74,.08,.3,.34],[.55,.3,.2,.28]].forEach(([x,y,l,r],i)=>{
   const cx=W*x,ty=H*(y+.07*Math.sin(t*.45+i*1.4))-bp*H*.13*(i%2?1:.7),wl=H*l*p.scale,wr=H*r*p.scale,L=C[i%4],R=mh(C[(i+1)%4],'#000000',.18);
   pg(c,[[cx,ty],[cx-wl,ty+wl*k],[cx-wl,H+5],[cx,H+5]],L);pg(c,[[cx,ty],[cx+wr,ty+wr*k],[cx+wr,H+5],[cx,H+5]],R);
   const v=.15+.1*hash(i),P=(u,vv)=>[cx-u*wl,ty+u*wl*k+vv*H];pg(c,[P(.3,v),P(.75,v),P(.75,v+.06),P(.3,v+.06)],mh(L,'#000000',.3))});
  grain(c,W,H,.07)}},
{id:'s03',name:'Serie 03 · Escalera',desc:'Serie arquitectónica. Una escalera volada sobre un muro coral: los peldaños salen y entran, la sombra gira y en cada golpe se ilumina un peldaño.',
 pal:spal(2,[SP.coral,SP.white,SP.yel,SP.dark]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),bp=b.p,C=p.c,g=GY*H;sky(c,W,H,p);c.fillStyle=C[0];c.fillRect(0,H*.08,W,g-H*.08);
  const n=12,sw=W*.065*p.scale,sh=(g-H*.15)/n,x0=W*.16,a=.9+.35*Math.sin(t*.25)+bp*.2,L=sw*1.4,dx=Math.cos(a)*L,dy=Math.sin(a)*L*.6,hi=(((b.on?b.n:Math.floor(t*2))%n)+n)%n;
  const ext=i=>.6+.4*Math.sin(t*.9-i*.5);
  for(let i=0;i<n;i++){const x=x0+i*sw,y=g-(i+1)*sh,e=ext(i);pg(c,[[x,y],[x+sw*e,y],[x+sw*e+dx,y+sh*.45+dy],[x+dx,y+sh*.45+dy]],mh(C[0],C[3],.35))}
  for(let i=0;i<n;i++){const x=x0+i*sw,y=g-(i+1)*sh,e=ext(i),on=i===hi?Math.max(bp,b.on?0:.8):0;c.fillStyle=mh(C[1],C[2],on);c.fillRect(x,y,sw*e,sh*.45);c.fillStyle=mh(C[1],'#000000',.15);c.fillRect(x,y+sh*.38,sw*e,sh*.07)}
  c.fillStyle=mh(C[0],C[3],.5);const wh=H*.42*(1+bp*.18);c.fillRect(W*.8,g-H*.12-wh,W*.05,wh);
  gnd(c,W,H,p);grain(c,W,H,.07)}},
{id:'s04',name:'Serie 04 · Muros',desc:'Serie arquitectónica. Capas de muros como decorados de teatro que se deslizan; con la música avanzan un paso en cada golpe.',
 pal:spal(3,[SP.pink,SP.terra,SP.coral,SP.green]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),C=p.c,s=stp(t,b,.5),g=GY*H;sky(c,W,H,p);
  for(let L=0;L<5;L++){const col=mh(C[L%4],p.bg,.5*(1-L/4)),hgt=H*(.62-.1*L)*p.scale,seg=W*(.22+.08*hash(L)),gap=W*(.05+.04*hash(L+7)),per=seg+gap,dir=L%2?1:-1,off=(t*W*.01*(1+L*.4)+(s.n+s.k)*per*.35)*dir;
   const k0=Math.floor((-per-off)/per);for(let k=k0;k*per+off<W+per;k++){const x=k*per+off,hh=hgt*(.7+.3*hash(k*3+L*11));c.fillStyle=col;c.fillRect(x,g-hh,seg,hh);c.fillStyle=mh(col,'#000000',.2);c.fillRect(x,g-hh,seg,H*.012)}}
  gnd(c,W,H,p);grain(c,W,H,.06)}},
{id:'s05',name:'Serie 05 · Celosía',desc:'Serie arquitectónica, mediodía. Un patio con la sombra de una pérgola sobre el muro rosa: el sol se mueve y en cada golpe la sombra se inclina y el cubo amarillo late.',
 pal:spal(4,[SP.pink,SP.white,SP.yel,SP.terra]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),bp=b.p,C=p.c,g=GY*H,top=H*.28;sky(c,W,H,p);c.fillStyle=C[0];c.fillRect(0,top,W,g-top);
  c.fillStyle=C[1];c.fillRect(W*.12,H*.06,W*.1,top-H*.06+2);c.fillStyle=mh(C[1],'#000000',.3);c.fillRect(W*.22,H*.06,W*.04,top-H*.06+2);
  const a=.55+.25*Math.sin(t*.2)+bp*.22,bw=W*.035*p.scale,gp=W*.075*p.scale,sk=Math.tan(a)*(g-top);
  c.save();c.beginPath();c.rect(0,top,W,g-top);c.clip();c.fillStyle=mh(C[0],C[3],.55);
  for(let x=-sk-W*.2;x<W*1.2;x+=gp)pg(c,[[x,top],[x+bw,top],[x+bw+sk,g],[x+sk,g]],mh(C[0],C[3],.55));c.restore();
  const cs=H*.16*(1+bp*.3),cx=W*.68;gnd(c,W,H,p);pg(c,[[cx,g],[cx+cs*1.25,g],[cx+cs*1.25+sk*.35,H],[cx+sk*.35,H]],mh(p.ink,'#000000',.3));
  c.fillStyle=C[2];c.fillRect(cx,g-cs,cs,cs);c.fillStyle=mh(C[2],'#000000',.25);c.fillRect(cx+cs,g-cs,cs*.25,cs);
  grain(c,W,H,.07)}},
{id:'s06',name:'Serie 06 · Ventanas',desc:'Serie arquitectónica. Una fachada rosa con ventanas hundidas que se abren y cierran; en cada golpe se encienden ventanas distintas.',
 pal:spal(5,[SP.pink,SP.terra,SP.yel,SP.blue]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),bp=b.p,C=p.c,s=stp(t,b,.7),g=GY*H,top=H*.1;sky(c,W,H,p);c.fillStyle=C[0];c.fillRect(0,top,W,g-top);
  const cols=Math.max(3,Math.round(7/p.scale)),rows=3,ww=W/cols,wh=(g-top)/rows;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=i*ww+ww*.28,y=top+j*wh+wh*.2,w=ww*.44,h=wh*.6*(.5+.5*(.5+.5*Math.sin(t*.6+i*.7+j*1.3))),d=w*.18;
   const lit=hash(i*7+j*13+s.n*31)<.32,col=lit?mh(C[3],C[2],hash(i+j*3+s.n)):mh(C[0],'#000000',.45);
   c.fillStyle=mh(C[1],'#000000',.1);c.fillRect(x,y,w,h);c.fillStyle=lit?mh(col,'#ffffff',bp*.55):col;c.fillRect(x+d,y+d*.6,w-d,Math.max(0,h-d*.6))}
  gnd(c,W,H,p);grain(c,W,H,.07)}},
{id:'s07',name:'Serie 07 · Arcos',desc:'Serie arquitectónica, tarde. Dos arcadas en paralaje que se cruzan; los arcos de delante crecen en cada golpe.',
 pal:spal(6,[SP.terra,SP.coral,SP.pink,SP.yel]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),bp=b.p,C=p.c,g=GY*H;sky(c,W,H,p);
  const row=(top,aw,ah,col,inner,off)=>{c.fillStyle=col;c.fillRect(0,top,W,g-top);const per=aw*1.6,k0=Math.floor((-per-off)/per);
   for(let k=k0;k*per+off<W+per;k++){const x=k*per+off+aw*.3,ya=g-ah;c.fillStyle=inner(k);c.beginPath();c.moveTo(x,g);c.lineTo(x,ya+aw/2);c.arc(x+aw/2,ya+aw/2,aw/2,PI,0);c.lineTo(x+aw,g);c.closePath();c.fill();
    c.fillStyle=mh(col,'#000000',.25);c.fillRect(x,ya+aw/2,aw*.12,g-ya-aw/2)}};
  row(H*.2,W*.06,H*.5,mh(C[1],p.bg,.3),k=>mh(C[2],p.bg,.25),-t*W*.015);
  row(H*.5,W*.1*p.scale,H*(.26+bp*.1),C[0],k=>k%2?C[3]:mh(C[2],'#ffffff',.2),t*W*.03);
  gnd(c,W,H,p);grain(c,W,H,.07)}},
{id:'s08',name:'Serie 08 · Muralla',desc:'Serie arquitectónica, atardecer. Una retícula isométrica de volúmenes coral y rosa que cambian de altura por niveles: con música, en cada golpe.',
 pal:spal(7,[SP.coral,SP.pink,SP.terra,SP.yel]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),C=p.c,s=stp(t,b,.5);sky(c,W,H,p);
  const a=H*.09*p.scale,c3=a*.866,ox=W/2,oy=H*.12,n=Math.ceil(Math.max(W/c3,H/a)/2)+3,lv=[0,0,1,1,2,3];
  const P=(x,y,z)=>[ox+(x-y)*c3,oy+(x+y)*a*.5-z];
  for(let d=-n;d<=2*n;d++)for(let gx=-n;gx<=2*n;gx++){const gy=d-gx;if(gy<-n||gy>2*n)continue;const bs=P(gx+.5,gy+.5,0);if(bs[0]<-a*2||bs[0]>W+a*2||bs[1]<-a*2||bs[1]>H+a*5)continue;
   const id=gx*31+gy*57,h0=lv[Math.floor(hash(id+(s.n-1)*7)*6)],h1=lv[Math.floor(hash(id+s.n*7)*6)],z=a*.9*(h0+(h1-h0)*s.k),x1=gx+1,y1=gy+1;
   if(z>.5){pg(c,[P(gx,y1,z),P(x1,y1,z),P(x1,y1,0),P(gx,y1,0)],mh(C[0],'#000000',.12));pg(c,[P(x1,gy,z),P(x1,y1,z),P(x1,y1,0),P(x1,gy,0)],C[2])}
   pg(c,[P(gx,gy,z),P(x1,gy,z),P(x1,y1,z),P(gx,y1,z)],((gx+gy)%3+3)%3?C[1]:C[3])}
  grain(c,W,H,.07)}},
{id:'s09',name:'Serie 09 · Reloj de sol',desc:'Serie arquitectónica, anochecer. Una torre sola cuya sombra gira sobre el suelo como un reloj de sol; la torre crece en cada golpe.',
 pal:spal(8,[SP.white,SP.grey,SP.coral,SP.dark]),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),bp=b.p,C=p.c,g=H*.6;sky(c,W,H,p);c.fillStyle=p.ink;c.fillRect(0,g,W,H);
  pg(c,[[W*.55,g-H*.18],[W*1.05,g-H*.3],[W*1.05,g+2],[W*.55,g+2]],C[2]);c.fillStyle=C[3];c.fillRect(W*.62,g-H*.09,W*.04,H*.09);
  const tx=W*.24,tw=W*.07*p.scale,th=H*(.42+bp*.14)*p.scale,sd=W*.03,a=t*.25,sx=-Math.abs(Math.cos(a))*W*.5-W*.05,sy=(.5+.5*Math.sin(a))*H*.25+H*.04;
  pg(c,[[tx,g],[tx+tw+sd,g],[tx+tw+sd+sx,g+sy],[tx+sx,g+sy]],mh(p.ink,'#000000',.4));
  c.fillStyle=C[0];c.fillRect(tx,g-th,tw,th);pg(c,[[tx+tw,g-th],[tx+tw+sd,g-th-sd*.5],[tx+tw+sd,g-sd*.5],[tx+tw,g]],C[1]);
  grain(c,W,H,.07)}},
{id:'s10',name:'Serie 10 · Noche',desc:'Serie arquitectónica, noche. La misma línea de volúmenes del principio, ahora en silueta: las ventanas se encienden en cada golpe y la luna late. Enlaza con la 01.',
 pal:spal(9,['#3a3550','#4a3f5e','#f2c94c','#2a2440']),txt:{},
 draw(c,W,H,t,p){const b=BEAT(),bp=b.p,C=p.c,s=stp(t,b,.8),g=GY*H,gr=c.createLinearGradient(0,0,0,g);gr.addColorStop(0,mh(p.bg,'#000000',.45));gr.addColorStop(1,mh(p.bg,C[2],.22));c.fillStyle=gr;c.fillRect(0,0,W,H);
  c.fillStyle=mh(C[2],'#ffffff',.55);circ(c,W*.8,H*.2,H*.06*(1+bp*.25));
  let x=-W*.02,i=0;
  while(x<W*1.02){const w=W*(.06+.07*hash(i*5+1))*p.scale,h=H*(.15+.4*hash(i*17+3))*(.9+.1*Math.sin(t*.4+i)),col=i%2?C[0]:C[1],cw=w/4,rh=H*.045;c.fillStyle=col;c.fillRect(x,g-h,w,h);
   for(let r=0;g-rh*(r+1.6)>g-h;r++)for(let k=0;k<3;k++)if(hash(i*101+k*7+r*13+s.n*17)<.3){c.fillStyle=mh(C[2],'#ffffff',bp*.45);c.fillRect(x+cw*(k+.5)-cw*.2,g-rh*(r+1.6),cw*.4,rh*.45)}
   x+=w+W*.006;i++}
  c.fillStyle=p.ink;c.fillRect(0,g,W,H);grain(c,W,H,.08)}}
];};
