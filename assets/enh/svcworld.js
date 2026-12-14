/* Service heroes: each service page gets its own live scene that shows what the service does.
   23 scenes, no shared animation. Canvas 2D, paused off screen, one still frame for reduced motion. */
(function(){
'use strict';
var page=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
if(!/^(service-|services$|about$|work$|blog$)/.test(page))return;
function mount(host,mode){
var CLOSE=mode==='close';
/* Ambient, non-flashing scenes: they keep running under the OS reduced-motion setting (owner's decision); only an explicit fx-reduce class stills them. */
var RM=document.documentElement.classList.contains('fx-reduce');
var MOB=matchMedia('(max-width: 900px)').matches,FINE=matchMedia('(pointer: fine)').matches;
var stage=document.createElement('div');stage.className=CLOSE?'sw-stage sw-stage-close':'g-sculpt g-sculpt-hero sw-stage';stage.setAttribute('aria-hidden','true');
var cv=document.createElement('canvas');cv.className='sw-cv';stage.appendChild(cv);host.insertBefore(stage,CLOSE?host.firstChild:null);
var cap=document.createElement('div');cap.className='sw-cap';cap.setAttribute('aria-hidden','true');if(!CLOSE)host.appendChild(cap);
var ctx=cv.getContext('2d'),W=0,H=0,DPR=Math.min(devicePixelRatio||1,MOB?1.5:2);
var P={x:-1,y:-1,on:false,down:0},CA=[111,156,235],CI=[240,241,244],CM=[150,156,170];
function hex(h,d){h=(h||'').trim().replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c;}).join('');var n=parseInt(h,16);return isNaN(n)||h.length!==6?d:[n>>16&255,n>>8&255,n&255];}
function cols(){var s=getComputedStyle(document.documentElement);CA=hex(s.getPropertyValue('--accent'),CA);CI=hex(s.getPropertyValue('--ink'),CI);CM=hex(s.getPropertyValue('--mist'),CM);}
function rgba(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+(a<0?0:a>1?1:a).toFixed(3)+')';}
function A(a){return rgba(CA,a);}function I(a){return rgba(CI,a);}function M(a){return rgba(CM,a);}
var seed=7;function R(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
function cl(v,a,b){return v<a?a:v>b?b:v;}function lerp(a,b,k){return a+(b-a)*k;}
function eio(t){t=cl(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}function eo(t){t=cl(t,0,1);return 1-Math.pow(1-t,3);}
function rr(x,y,w,h,r){w=Math.max(0,w);h=Math.max(0,h);r=Math.max(0,Math.min(r,w/2,h/2));ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function dot(x,y,r,f){ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.fillStyle=f;ctx.fill();}
function line(x1,y1,x2,y2,s,w){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=s;ctx.lineWidth=w||1;ctx.stroke();}
function txt(s,x,y,f,sz,al,wt){ctx.font=(wt||400)+' '+sz+'px '+MONO;ctx.fillStyle=f;ctx.textAlign=al||'left';ctx.fillText(s,x,y);}
var MONO=(getComputedStyle(document.documentElement).getPropertyValue('--mono')||'monospace').trim()||'monospace';
function bez(p0,p1,p2,p3,t){var u=1-t;return [u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]];}
/* the scene box: right side on desktop, full width (dimmed by CSS) on mobile */
var B={x:0,y:0,w:0,h:0};
function box(){B.x=W*.2;B.w=W*.74;B.y=H*.16;B.h=H*.68;if(MOB){B.x=W*.05;B.w=W*.9;B.y=H*.08;B.h=H*.84;}if(CLOSE){B.x=W*.08;B.w=W*.84;B.y=H*.1;B.h=H*.8;}}

var S={};
/* ---------- AI agents: autonomous agents claim tasks from a shared board ---------- */
S['service-ai-agents']={cap:'Live · agents claim, work and close tasks. Hover a tile to add one.',init:function(){
 var o=this;o.c=8;o.r=6;o.tiles=[];for(var i=0;i<o.c*o.r;i++)o.tiles.push({s:0,k:0,f:0});o.ag=[];for(var j=0;j<5;j++)o.ag.push({x:B.x+B.w*R(),y:B.y+B.h*R(),tg:-1,w:0,tr:[]});o.sp=0;},
 draw:function(t,dt){var o=this,c=o.c,r=o.r,tw=B.w/c,th=B.h/r,i,j;
  o.sp-=dt;if(o.sp<0){o.sp=.35;var k=Math.floor(R()*o.tiles.length);if(!o.tiles[k].s)o.tiles[k].s=1;}
  if(P.on){var pc=Math.floor((P.x-B.x)/tw),pr=Math.floor((P.y-B.y)/th);if(pc>=0&&pc<c&&pr>=0&&pr<r&&!o.tiles[pr*c+pc].s)o.tiles[pr*c+pc].s=1;}
  for(i=0;i<o.tiles.length;i++){var T=o.tiles[i],x=B.x+(i%c)*tw,y=B.y+Math.floor(i/c)*th;
   if(T.s===3){T.f-=dt;if(T.f<0)T.s=0;}
   rr(x+4,y+4,tw-8,th-8,6);ctx.strokeStyle=T.s===1?A(.7):T.s===2?A(.9):I(.07);ctx.lineWidth=T.s?1.4:1;ctx.stroke();
   if(T.s===1){ctx.fillStyle=A(.08+.06*Math.sin(t*6+i));ctx.fill();}
   if(T.s===2){ctx.fillStyle=A(.14);ctx.fill();ctx.beginPath();ctx.arc(x+tw/2,y+th/2,Math.min(tw,th)*.22,-1.57,-1.57+6.283*T.k);ctx.strokeStyle=A(1);ctx.lineWidth=2;ctx.stroke();}
   if(T.s===3){ctx.fillStyle=A(.35*T.f);ctx.fill();ctx.beginPath();var cx=x+tw/2,cy=y+th/2,q=Math.min(tw,th)*.14;ctx.moveTo(cx-q,cy);ctx.lineTo(cx-q*.3,cy+q*.7);ctx.lineTo(cx+q,cy-q*.6);ctx.strokeStyle=I(T.f);ctx.lineWidth=2;ctx.stroke();}}
  for(i=0;i<o.ag.length;i++){var a=o.ag[i];
   if(a.tg<0){var best=-1,bd=1e9;for(j=0;j<o.tiles.length;j++){if(o.tiles[j].s!==1)continue;var tx=B.x+(j%c+.5)*tw,ty=B.y+(Math.floor(j/c)+.5)*th,d=Math.hypot(tx-a.x,ty-a.y);if(d<bd){bd=d;best=j;}}if(best>=0){a.tg=best;o.tiles[best].s=1.5;}}
   if(a.tg>=0){var T2=o.tiles[a.tg],gx=B.x+(a.tg%c+.5)*tw,gy=B.y+(Math.floor(a.tg/c)+.5)*th,dx=gx-a.x,dy=gy-a.y,dd=Math.hypot(dx,dy);
    if(dd>3){var sp=Math.min(dd,dt*260);a.x+=dx/dd*sp;a.y+=dy/dd*sp;a.h=Math.atan2(dy,dx);}else{if(T2.s===1.5){T2.s=2;T2.k=0;}T2.k+=dt*1.3;if(T2.k>=1){T2.s=3;T2.f=1;a.tg=-1;}}}
   a.tr.push(a.x,a.y);if(a.tr.length>40)a.tr.splice(0,2);}
  for(i=0;i<o.ag.length;i++)for(j=i+1;j<o.ag.length;j++){var d2=Math.hypot(o.ag[i].x-o.ag[j].x,o.ag[i].y-o.ag[j].y);if(d2<B.w*.45){ctx.setLineDash([3,5]);line(o.ag[i].x,o.ag[i].y,o.ag[j].x,o.ag[j].y,A(.35*(1-d2/(B.w*.45))));ctx.setLineDash([]);}}
  o.ag.forEach(function(a){ctx.beginPath();for(var k=0;k<a.tr.length;k+=2){k?ctx.lineTo(a.tr[k],a.tr[k+1]):ctx.moveTo(a.tr[k],a.tr[k+1]);}ctx.strokeStyle=A(.3);ctx.lineWidth=2;ctx.stroke();
   ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.h||0);ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-7,7);ctx.lineTo(-3,0);ctx.lineTo(-7,-7);ctx.closePath();ctx.fillStyle=I(.95);ctx.shadowColor=A(1);ctx.shadowBlur=14;ctx.fill();ctx.restore();});
 }};
/* ---------- Chatbots: a conversation that writes itself ---------- */
S['service-ai-chatbots']={cap:'Live · a support conversation resolving itself, around the clock.',init:function(){this.m=[];this.n=0;this.next=0;},
 draw:function(t,dt){var o=this;o.next-=dt;if(o.next<0){var bot=o.n%2===1;o.m.push({bot:bot,w:.35+R()*.35,l:bot?2+Math.floor(R()*2):1+Math.floor(R()*2),b:t,y:0});o.n++;o.next=bot?1.4:2.2;if(o.m.length>9)o.m.shift();}
  var tilt=P.on?(P.x-(B.x+B.w/2))/B.w*.12:Math.sin(t*.4)*.05;
  ctx.save();ctx.translate(B.x+B.w/2,B.y+B.h/2);ctx.transform(1,tilt*.4,0,1,0,0);
  var pw=Math.min(B.w*.8,420),ph=B.h,x0=-pw/2,y0=-ph/2;rr(x0,y0,pw,ph,26);ctx.strokeStyle=I(.12);ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=I(.02);ctx.fill();
  line(x0,y0+48,x0+pw,y0+48,I(.08));dot(x0+28,y0+24,9,A(.9));txt('Assistant · online',x0+46,y0+28,M(.9),11);dot(x0+pw-24,y0+24,4,A(.6+.4*Math.sin(t*3)));
  ctx.save();rr(x0,y0+49,pw,ph-49,26);ctx.clip();
  var y=y0+ph-24;for(var i=o.m.length-1;i>=0;i--){var m=o.m[i],age=t-m.b,lh=16,bh=m.l*lh+18,bw=pw*m.w;
   var typing=m.bot&&age<.9;if(typing){bh=34;bw=70;}
   var k=eo(age*2.5);m.y=lerp(m.y||y,y-bh,.2);var by=m.y,bx=m.bot?x0+18:x0+pw-18-bw;
   ctx.globalAlpha=k;rr(bx,by+(1-k)*18,bw,bh,14);ctx.fillStyle=m.bot?I(.06):A(.85);ctx.fill();if(m.bot){ctx.strokeStyle=I(.1);ctx.stroke();}
   if(typing){for(var d=0;d<3;d++)dot(bx+22+d*13,by+17,3.4,I(.35+.5*Math.max(0,Math.sin(t*8-d))));}
   else for(var l=0;l<m.l;l++){var lw=(bw-28)*(l===m.l-1?.6:1)*cl((age-(m.bot?.9:0))*2-l*.3,0,1);rr(bx+14,by+12+l*lh,lw,7,3.5);ctx.fillStyle=m.bot?I(.4):rgba([255,255,255],.75);ctx.fill();}
   ctx.globalAlpha=1;y=by-12;if(y<y0+50)break;}
  ctx.restore();ctx.restore();}};
/* ---------- Voice agents: a living voice ring ---------- */
S['service-voice-ai-agents']={cap:'Live · a voice agent listening and replying. Move closer to speak.',init:function(){this.r=[];this.lp=0;},
 draw:function(t,dt){var o=this,cx=B.x+B.w/2,cy=B.y+B.h/2,R0=Math.min(B.w,B.h)*.22,n=120,i;
  var near=P.on?cl(1-Math.hypot(P.x-cx,P.y-cy)/(B.w*.6),0,1):0;
  var syl=Math.max(0,Math.sin(t*5.3))*Math.max(0,Math.sin(t*1.1+1))*(.6+.4*Math.sin(t*13));var amp=.25+syl*.9+near*.6;
  if(syl>.55&&t-o.lp>.35){o.r.push(t);o.lp=t;}o.r=o.r.filter(function(s){return t-s<2.6;});
  o.r.forEach(function(s){var k=(t-s)/2.6;ctx.beginPath();ctx.arc(cx,cy,R0*(1.2+k*2.4),0,6.2832);ctx.strokeStyle=A(.45*(1-k));ctx.lineWidth=1.5;ctx.stroke();});
  for(i=0;i<n;i++){var a=i/n*6.2832,v=Math.abs(Math.sin(i*.31+t*7)*Math.cos(i*.13-t*3.1))*amp+.05;var r1=R0*1.05,r2=r1+v*R0*.9;
   line(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,cx+Math.cos(a)*r2,cy+Math.sin(a)*r2,i%4?A(.75):I(.9),2.2);}
  var g=ctx.createRadialGradient(cx,cy,0,cx,cy,R0);g.addColorStop(0,A(.55+syl*.3));g.addColorStop(1,A(.03));dot(cx,cy,R0*(.9+syl*.06),g);
  /* transcript wave */
  ctx.beginPath();for(i=0;i<=200;i++){var x=B.x+B.w*.1+i/200*B.w*.8,y=B.y+B.h*.95+Math.sin(i*.4+t*9)*Math.sin(i*.05+t)*8*amp;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.strokeStyle=I(.35);ctx.lineWidth=1.2;ctx.stroke();
  txt(syl>.3?'SPEAKING':'LISTENING',cx,cy+4,I(.9),11,'center',600);}};
/* ---------- Workflow automation: work routed through decision gates ---------- */
S['service-workflow-automation']={cap:'Live · tasks routed, checked and approved automatically. Hover a lane to boost it.',init:function(){this.b=[];this.sp=0;},
 draw:function(t,dt){var o=this,L=[.15,.38,.62,.85].map(function(f){return B.y+B.h*f;}),gx=B.x+B.w*.58,gy=B.y+B.h*.5,ex=B.x+B.w,i;
  function path(l,ok){return [[B.x,L[l]],[B.x+B.w*.28,L[l]],[B.x+B.w*.4,gy],[gx,gy],[gx+B.w*.12,gy],[gx+B.w*.2,ok?B.y+B.h*.25:B.y+B.h*.78],[ex,ok?B.y+B.h*.25:B.y+B.h*.78]];}
  for(i=0;i<4;i++){var p=path(i,true);ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);ctx.lineTo(p[1][0],p[1][1]);ctx.bezierCurveTo(p[1][0]+40,p[1][1],p[2][0]-10,p[2][1],p[3][0]-24,p[3][1]);ctx.strokeStyle=A(P.on&&Math.abs(P.y-L[i])<B.h*.1?.8:.25);ctx.lineWidth=1.5;ctx.stroke();}
  [true,false].forEach(function(ok){var p=path(0,ok);ctx.beginPath();ctx.moveTo(gx+24,gy);ctx.bezierCurveTo(p[4][0]+20,gy,p[5][0]-30,p[5][1],p[5][0],p[5][1]);ctx.lineTo(ex,p[6][1]);ctx.strokeStyle=ok?A(.5):I(.18);ctx.setLineDash(ok?[]:[4,5]);ctx.stroke();ctx.setLineDash([]);
   txt(ok?'APPROVED':'NEEDS REVIEW',ex-4,p[6][1]-10,ok?A(.95):M(.9),10,'right',600);});
  ctx.save();ctx.translate(gx,gy);ctx.rotate(.785);rr(-20,-20,40,40,6);ctx.fillStyle=A(.15+.1*Math.sin(t*4));ctx.fill();ctx.strokeStyle=A(.9);ctx.lineWidth=1.5;ctx.stroke();ctx.restore();txt('RULES',gx,gy+4,I(.95),9,'center',700);
  o.sp-=dt;if(o.sp<0){o.sp=.45;o.b.push({l:Math.floor(R()*4),ok:R()<.85,k:0});}
  if(P.on){for(i=0;i<4;i++)if(Math.abs(P.y-L[i])<B.h*.1&&R()<dt*3)o.b.push({l:i,ok:R()<.85,k:0});}
  o.b=o.b.filter(function(b){return b.k<1;});
  o.b.forEach(function(b){b.k+=dt*.22;var p=path(b.l,b.ok),x,y,k=b.k,done=k>.55;
   if(k<.25){var f=k/.25;x=lerp(p[0][0],p[1][0],f);y=p[0][1];}else if(k<.5){var q=bez(p[1],[p[1][0]+40,p[1][1]],[p[2][0]-10,p[2][1]],[p[3][0]-24,p[3][1]],(k-.25)/.25);x=q[0];y=q[1];}
   else if(k<.58){x=lerp(gx-24,gx+24,(k-.5)/.08);y=gy;}else if(k<.8){var q2=bez([gx+24,gy],[p[4][0]+20,gy],[p[5][0]-30,p[5][1]],p[5],(k-.58)/.22);x=q2[0];y=q2[1];}else{x=lerp(p[5][0],ex,(k-.8)/.2);y=p[6][1];}
   rr(x-7,y-7,14,14,3);ctx.fillStyle=done?(b.ok?A(.95):I(.5)):I(.75);ctx.fill();});}};
/* ---------- CRM automation: deals move themselves through the pipeline ---------- */
S['service-crm-automation']={cap:'Live · records enriched and moved stage to stage with no data entry.',init:function(){this.cards=[];this.id=0;this.mv=1;for(var c=0;c<4;c++)for(var k=0;k<3-c%2;k++)this.cards.push({c:c,id:this.id++,x:0,y:0,h:R(),a:1});},
 draw:function(t,dt){var o=this,cw=B.w/4,names=['NEW','QUALIFIED','PROPOSAL','WON'],i;
  for(i=0;i<4;i++){var x=B.x+i*cw;rr(x+6,B.y,cw-12,B.h,14);ctx.fillStyle=I(.025);ctx.fill();ctx.strokeStyle=I(.07);ctx.stroke();txt(names[i],x+18,B.y+26,i===3?A(1):M(.95),10,'left',600);}
  o.mv-=dt;if(o.mv<0){o.mv=1.1;var cand=o.cards.filter(function(c){return c.c<3;});var c=cand[Math.floor(R()*cand.length)];if(c){c.c++;c.fl=1;}
   o.cards.push({c:0,id:o.id++,x:B.x+6,y:B.y-40,h:R(),a:0});var won=o.cards.filter(function(c){return c.c===3;});if(won.length>4)won[0].gone=1;}
  o.cards=o.cards.filter(function(c){return !(c.gone&&c.a<.02);});
  var slot=[0,0,0,0],ch=Math.min(66,(B.h-60)/4.4);
  o.cards.slice().sort(function(a,b){return b.id-a.id;}).forEach(function(c){var s=slot[c.c]++;var tx=B.x+c.c*cw+16,ty=B.y+44+s*(ch+10);
   c.x=lerp(c.x||tx,tx,.09);c.y=lerp(c.y||ty,ty,.09);c.a=lerp(c.a,c.gone||s>3?0:1,.08);if(c.fl)c.fl=Math.max(0,c.fl-dt*.8);
   var hov=P.on&&P.x>c.x&&P.x<c.x+cw-32&&P.y>c.y&&P.y<c.y+ch;
   ctx.globalAlpha=c.a;rr(c.x,c.y,cw-32,ch,10);ctx.fillStyle=hov?A(.2):I(.05);ctx.fill();ctx.strokeStyle=c.fl?A(.4+c.fl*.6):c.c===3?A(.5):I(.12);ctx.lineWidth=c.fl?2:1;ctx.stroke();
   dot(c.x+18,c.y+ch/2,8,c.c===3?A(.9):I(.25));rr(c.x+34,c.y+ch/2-9,(cw-80)*(.5+c.h*.5),6,3);ctx.fillStyle=I(.45);ctx.fill();rr(c.x+34,c.y+ch/2+4,(cw-80)*.4,5,2.5);ctx.fillStyle=M(.5);ctx.fill();ctx.globalAlpha=1;});}};
/* ---------- Lead generation: qualified prospects drawn into the pipeline ---------- */
S['service-lead-generation-systems']={cap:'Live · signals filtered, best-fit prospects pulled in. Move the magnet.',init:function(){this.p=[];for(var i=0;i<(MOB?160:280);i++)this.p.push(this.mk());},
 mk:function(){return {x:B.x+R()*B.w,y:B.y+R()*B.h,q:R()<.14,vx:0,vy:0,c:0};},
 draw:function(t,dt){var o=this,mx=P.on?P.x:B.x+B.w*(.5+.3*Math.cos(t*.5)),my=P.on?P.y:B.y+B.h*(.5+.3*Math.sin(t*.7)),gx=B.x+B.w*.86,gy=B.y+B.h*.14;
  ctx.beginPath();ctx.arc(gx,gy,26,0,6.2832);ctx.strokeStyle=A(.9);ctx.lineWidth=1.5;ctx.stroke();for(var k=0;k<12;k++){var a=k/12*6.283+t;line(gx+Math.cos(a)*32,gy+Math.sin(a)*32,gx+Math.cos(a)*37,gy+Math.sin(a)*37,A(.6));}
  txt('PIPELINE',gx,gy+56,A(.9),9,'center',600);
  ctx.beginPath();ctx.arc(mx,my,60+6*Math.sin(t*4),0,6.2832);ctx.strokeStyle=I(.15);ctx.setLineDash([2,6]);ctx.stroke();ctx.setLineDash([]);dot(mx,my,5,I(.9));
  o.p.forEach(function(p,i){var n=Math.sin(p.x*.01+t*.3)+Math.cos(p.y*.012-t*.2);p.vx+=Math.cos(n*2)*.02;p.vy+=Math.sin(n*2)*.02;
   if(p.q){var dx=mx-p.x,dy=my-p.y,d=Math.hypot(dx,dy);if(d<170&&!p.c){p.vx+=dx/d*.25;p.vy+=dy/d*.25;if(d<30)p.c=1;}if(p.c){var ex=gx-p.x,ey=gy-p.y,e=Math.hypot(ex,ey);p.vx+=ex/e*.5;p.vy+=ey/e*.5;if(e<20){o.p[i]=o.mk();return;}line(p.x,p.y,p.x-p.vx*4,p.y-p.vy*4,A(.6),2);}}
   p.vx*=.94;p.vy*=.94;p.x+=p.vx;p.y+=p.vy;if(p.x<B.x||p.x>B.x+B.w||p.y<B.y||p.y>B.y+B.h){if(!p.c){p.x=cl(p.x,B.x,B.x+B.w);p.y=cl(p.y,B.y,B.y+B.h);p.vx*=-1;p.vy*=-1;}}
   dot(p.x,p.y,p.q?3:1.4,p.q?A(.95):M(.45));});}};
/* ---------- Custom software: an exploded architecture blueprint ---------- */
S['service-custom-software']={cap:'Live · your system, layer by layer. Hover to pull the layers apart.',init:function(){},
 draw:function(t,dt){var L=['Interface','Services','Business logic','Data','Infrastructure'],cx=B.x+B.w*.46,cy=B.y+B.h*.5,s=Math.min(B.w,B.h)*.27,i;
  var ex=P.on?cl((P.y-B.y)/B.h,0,1):(.5+.5*Math.sin(t*.6));ex=eio(ex);
  function iso(x,y,z){return [cx+(x-z)*s*.87,cy+(x+z)*s*.5-y*s];}
  ctx.strokeStyle=I(.06);for(i=-6;i<=6;i++){var a=iso(i/3,-1.4,-2),b=iso(i/3,-1.4,2);line(a[0],a[1],b[0],b[1],A(.06));a=iso(-2,-1.4,i/3);b=iso(2,-1.4,i/3);line(a[0],a[1],b[0],b[1],A(.06));}
  for(i=L.length-1;i>=0;i--){var y=(2-i)*(.16+ex*.34),w=1-Math.abs(i-2)*.08,c=[iso(-w,y,-w),iso(w,y,-w),iso(w,y,w),iso(-w,y,w)],d=[iso(-w,y-.1,w),iso(w,y-.1,w),iso(w,y-.1,-w)];
   ctx.beginPath();ctx.moveTo(c[3][0],c[3][1]);ctx.lineTo(d[0][0],d[0][1]);ctx.lineTo(d[1][0],d[1][1]);ctx.lineTo(d[2][0],d[2][1]);ctx.lineTo(c[1][0],c[1][1]);ctx.lineTo(c[2][0],c[2][1]);ctx.closePath();ctx.fillStyle=A(.12+i*.03);ctx.fill();
   ctx.beginPath();c.forEach(function(p,k){k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.fillStyle=i===0?A(.3):I(.04+.02*i);ctx.fill();ctx.strokeStyle=A(.85);ctx.lineWidth=1.2;ctx.stroke();
   for(var g=1;g<4;g++){var u=-w+g*w/2,p1=iso(u,y,-w),p2=iso(u,y,w);ctx.setLineDash([2,4]);line(p1[0],p1[1],p2[0],p2[1],A(.35));ctx.setLineDash([]);}
   var lp=c[1];line(lp[0]+6,lp[1],lp[0]+46+ex*20,lp[1],I(.25));txt(L[i].toUpperCase(),lp[0]+52+ex*20,lp[1]+4,I(.85*(.4+ex*.6)),10,'left',600);
   if(i<L.length-1){var q=iso(0,y-.1,0),q2=iso(0,(2-i-1)*(.16+ex*.34),0);ctx.setLineDash([3,3]);line(q[0],q[1],q2[0],q2[1],A(.6));ctx.setLineDash([]);var f=(t*.8+i*.2)%1;dot(lerp(q[0],q2[0],f),lerp(q[1],q2[1],f),2.5,I(.95));}}}};
/* ---------- SaaS: concept to product, sketch to wireframe to live app ---------- */
S['service-saas-development']={cap:'Live · from sketch to wireframe to a working product.',init:function(){},
 draw:function(t,dt){var cyc=(t%12)/12,ph=cyc<.33?0:cyc<.66?1:2,k=ph===0?cyc/.33:ph===1?(cyc-.33)/.33:(cyc-.66)/.34,x0=B.x+B.w*.06,y0=B.y+B.h*.08,w=B.w*.88,h=B.h*.84,i;
  function jit(v){return ph===0?v+Math.sin(v*.7+t*3)*2.2:v;}
  function rect(x,y,ww,hh,fill){ctx.beginPath();ctx.moveTo(jit(x),jit(y));ctx.lineTo(jit(x+ww),jit(y));ctx.lineTo(jit(x+ww),jit(y+hh));ctx.lineTo(jit(x),jit(y+hh));ctx.closePath();if(ph===2&&fill){ctx.fillStyle=fill;ctx.fill();}ctx.strokeStyle=ph===0?I(.55):ph===1?A(.7):I(.1);ctx.lineWidth=ph===0?1.6:1;ctx.stroke();}
  var rv=ph===0?eo(k*1.6):1;ctx.save();ctx.beginPath();ctx.rect(x0-10,y0-10,(w+20)*rv,h+20);ctx.clip();
  rect(x0,y0,w,h,I(.03));rect(x0,y0,w*.2,h,I(.04));for(i=0;i<5;i++)rect(x0+w*.03,y0+h*.12+i*h*.09,w*.14,h*.045,i===1?A(.6):I(.08));
  var kx=x0+w*.24;for(i=0;i<3;i++)rect(kx+i*w*.25,y0+h*.06,w*.23,h*.18,I(.05));
  rect(kx,y0+h*.3,w*.73,h*.4,I(.03));rect(kx,y0+h*.74,w*.35,h*.2,I(.03));rect(kx+w*.38,y0+h*.74,w*.35,h*.2,I(.03));
  if(ph>0){var gw=w*.73,gh=h*.4;ctx.beginPath();for(i=0;i<=40;i++){var gx=kx+i/40*gw,v=.5+.3*Math.sin(i*.35+(ph===2?t*1.5:0))+.12*Math.sin(i*1.3);var gy=y0+h*.3+gh*(1-v*(ph===2?1:.6)*.85);i?ctx.lineTo(gx,gy):ctx.moveTo(gx,gy);}
   ctx.strokeStyle=ph===2?A(1):A(.5);ctx.lineWidth=ph===2?2.2:1;if(ph===1)ctx.setLineDash([4,4]);ctx.stroke();ctx.setLineDash([]);if(ph===2){ctx.lineTo(kx+gw,y0+h*.7);ctx.lineTo(kx,y0+h*.7);ctx.fillStyle=A(.12);ctx.fill();}
   for(i=0;i<3;i++){var bw=w*.2*(ph===2?(.4+.6*Math.abs(Math.sin(t*.8+i))):.6);rr(kx+i*w*.25+12,y0+h*.06+h*.11,bw,6,3);ctx.fillStyle=ph===2?A(.9):A(.35);ctx.fill();}
   for(i=0;i<8;i++){var bh=h*.14*(ph===2?(.3+.7*Math.abs(Math.sin(t+i*.7))):.5);ctx.fillStyle=ph===2?A(.7):A(.25);ctx.fillRect(kx+w*.38+12+i*w*.04,y0+h*.92-bh,w*.025,bh);}}
  ctx.restore();
  ['SKETCH','WIREFRAME','PRODUCT'].forEach(function(s,j){txt(s,x0+j*w/3,B.y+B.h+14,j===ph?A(1):M(.6),10,'left',j===ph?700:400);});
  rr(x0,B.y+B.h+22,w,2,1);ctx.fillStyle=I(.1);ctx.fill();rr(x0,B.y+B.h+22,w*cyc,2,1);ctx.fillStyle=A(.9);ctx.fill();}};
/* ---------- Web development: code typed on the left renders on the right ---------- */
S['service-web-development']={cap:'Live · code written, page rendered, in real time.',init:function(){},
 draw:function(t,dt){var cyc=(t%10)/10,n=10,typed=cyc*n*1.15,cw=B.w*.44,x0=B.x,y0=B.y+B.h*.06,h=B.h*.88,rx=B.x+B.w*.5,rw=B.w*.5,i;
  var code=[[0,.4],[1,.6],[2,.5],[2,.7],[1,.3],[1,.55],[2,.6],[2,.45],[1,.35],[0,.3]],blocks=[[0,0,1,.1],[.05,.16,.55,.14],[.05,.34,.4,.06],[.05,.46,.28,.08],[0,.6,.31,.24],[.345,.6,.31,.24],[.69,.6,.31,.24],[.05,.9,.9,.05]];
  rr(x0,y0,cw,h,12);ctx.fillStyle=I(.03);ctx.fill();ctx.strokeStyle=I(.1);ctx.stroke();for(i=0;i<3;i++)dot(x0+16+i*12,y0+14,3.5,I(.2));
  for(i=0;i<n;i++){var c=code[i],ly=y0+38+i*(h-50)/n,p=cl(typed-i,0,1);if(p<=0)break;txt(String(i+1).padStart(2,'0'),x0+12,ly+4,M(.5),9);
   var lx=x0+40+c[0]*16,lw=(cw-70-c[0]*16)*c[1]*p;rr(lx,ly-3,lw*.35,7,3);ctx.fillStyle=A(.85);ctx.fill();rr(lx+lw*.38,ly-3,lw*.62,7,3);ctx.fillStyle=I(.4);ctx.fill();
   if(p<1&&Math.sin(t*12)>0){ctx.fillStyle=I(.9);ctx.fillRect(lx+lw+3,ly-6,2,13);}}
  rr(rx,y0,rw,h,12);ctx.fillStyle=I(.02);ctx.fill();ctx.strokeStyle=I(.12);ctx.stroke();rr(rx+40,y0+8,rw-60,14,7);ctx.fillStyle=I(.06);ctx.fill();line(rx,y0+30,rx+rw,y0+30,I(.08));
  var vy=y0+40,vh=h-50;blocks.forEach(function(b,j){var p=eo(cl(typed-j*1.2-.6,0,1));if(p<=0)return;ctx.globalAlpha=p;rr(rx+12+b[0]*(rw-24),vy+b[1]*vh+(1-p)*10,b[2]*(rw-24),b[3]*vh,6);ctx.fillStyle=j===1?A(.35):j===3?A(.9):I(.07);ctx.fill();ctx.strokeStyle=A(.25);ctx.stroke();ctx.globalAlpha=1;
   if(p<1){var ly2=y0+38+Math.min(n-1,Math.floor(typed))*(h-50)/n;ctx.beginPath();ctx.moveTo(x0+cw,ly2);ctx.bezierCurveTo(x0+cw+30,ly2,rx-30,vy+b[1]*vh,rx+12,vy+b[1]*vh+4);ctx.strokeStyle=A(.6*(1-p));ctx.stroke();}});}};
/* ---------- Mobile development: one codebase shipping to three devices ---------- */
S['service-mobile-development']={cap:'Live · one build, shipped to every device. Move to tilt.',init:function(){},
 draw:function(t,dt){var cx=B.x+B.w/2,cy=B.y+B.h*.52,ph=Math.min(B.h*.78,B.w*.6),pw=ph*.49,tilt=P.on?(P.x-cx)/B.w:Math.sin(t*.5)*.4,i;
  var core=[cx,B.y+B.h*.02];
  [-1,0,1].forEach(function(s,j){var off=s*pw*1.05,sk=(s*.18+tilt*.25),sc=s?.86:1,x=cx+off-pw*sc/2,y=cy-ph*sc/2+(s?ph*.06:0);
   ctx.save();ctx.translate(x+pw*sc/2,y+ph*sc/2);ctx.transform(1,sk*.35,0,1,0,0);ctx.scale(sc,sc);var X=-pw/2,Y=-ph/2;
   rr(X,Y,pw,ph,pw*.16);ctx.fillStyle=I(.04);ctx.fill();ctx.strokeStyle=s?I(.2):A(.8);ctx.lineWidth=1.5;ctx.stroke();rr(X+pw*.36,Y+8,pw*.28,7,3.5);ctx.fillStyle=I(.2);ctx.fill();
   ctx.save();rr(X+8,Y+24,pw-16,ph-34,pw*.1);ctx.clip();var sc2=(t*30+j*80)%(ph*.5);
   for(i=-1;i<8;i++){var yy=Y+30+i*ph*.13-sc2%(ph*.13);rr(X+14,yy,pw-28,ph*.1,8);ctx.fillStyle=(i+j)%3===0?A(.5):I(.07);ctx.fill();dot(X+28,yy+ph*.05,7,I(.25));}ctx.restore();
   ctx.restore();
   var tgt=[x+pw*sc/2,y];ctx.beginPath();ctx.moveTo(core[0],core[1]);ctx.quadraticCurveTo(tgt[0],core[1],tgt[0],tgt[1]-4);ctx.strokeStyle=A(.35);ctx.setLineDash([3,4]);ctx.stroke();ctx.setLineDash([]);
   var f=(t*.6+j*.33)%1,q=[lerp(lerp(core[0],tgt[0],f),lerp(tgt[0],tgt[0],f),f),lerp(lerp(core[1],core[1],f),lerp(core[1],tgt[1],f),f)];dot(q[0],q[1],3,I(.95));});
  rr(core[0]-34,core[1]-12,68,24,12);ctx.fillStyle=A(.9);ctx.fill();txt('BUILD',core[0],core[1]+4,rgba([10,12,18],1),10,'center',700);}};
/* ---------- API integrations: live cables between systems ---------- */
S['service-api-integrations']={cap:'Live · systems connected, data flowing both ways. Hover a cable to lift it.',init:function(){this.fl=[0,0,0,0,0];},
 draw:function(t,dt){var o=this,L=['CRM','Billing','Support','Store','Email'],Rn=['Warehouse','ERP','Analytics','Slack','Your app'],xl=B.x+B.w*(MOB?.2:.16),xr=B.x+B.w*(MOB?.78:.8),i;
  var pairs=[[0,4],[1,1],[2,3],[3,0],[4,2]];
  function port(side,k){return [side?xr:xl,B.y+B.h*(.1+k*.2)];}
  pairs.forEach(function(p,k){var a=port(0,p[0]),b=port(1,p[1]),mx=(a[0]+b[0])/2,my=Math.max(a[1],b[1])+B.h*.18,lift=0;
   if(P.on){var d=Math.hypot(P.x-mx,P.y-(my-B.h*.08));if(d<B.w*.25)lift=(1-d/(B.w*.25));}my=my-lift*B.h*.35+Math.sin(t*1.3+k)*4;
   var c1=[a[0]+B.w*.22,my],c2=[b[0]-B.w*.22,my];ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.bezierCurveTo(c1[0],c1[1],c2[0],c2[1],b[0],b[1]);ctx.strokeStyle=A(.25+lift*.6);ctx.lineWidth=2+lift;ctx.stroke();
   for(var j=0;j<2;j++){var f=(t*.32+k*.17+j*.5)%1,dir=j?1-f:f,q=bez(a,c1,c2,b,dir);rr(q[0]-9,q[1]-6,18,12,4);ctx.fillStyle=j?I(.9):A(1);ctx.fill();txt('{}',q[0],q[1]+3,rgba([10,12,18],1),8,'center',700);
    if(f>.97)o.fl[k]=1;}
   o.fl[k]=Math.max(0,o.fl[k]-dt*2);});
  for(i=0;i<5;i++){var a2=port(0,i),b2=port(1,i);[[a2,L[i],'left'],[b2,Rn[i],'right']].forEach(function(s,si){var x=s[0][0],y=s[0][1];rr(si?x:x-B.w*.08,y-16,B.w*.08,32,8);ctx.fillStyle=I(.05);ctx.fill();ctx.strokeStyle=I(.15);ctx.stroke();
    dot(x,y,5,A(.9));txt(s[1],si?x+B.w*.08+8:x-B.w*.08-8,y+4,I(.8),10,si?'left':'right');});}
  pairs.forEach(function(p,k){if(o.fl[k]>0){var b=port(1,p[1]);dot(b[0],b[1],5+o.fl[k]*12,A(o.fl[k]*.5));}});}};
/* ---------- UI/UX: a lens reveals the finished interface over the wireframe ---------- */
S['service-ui-ux-design']={cap:'Live · wireframe to finished interface. Move the lens.',init:function(){},
 draw:function(t,dt){var x0=B.x+B.w*.04,y0=B.y,w=B.w*.92,h=B.h,lx=P.on?P.x:x0+w*(.5+.32*Math.cos(t*.45)),ly=P.on?P.y:y0+h*(.5+.3*Math.sin(t*.6)),Rl=Math.min(w,h)*.24;
  function ui(fin){rr(x0,y0,w,h,16);ctx.fillStyle=fin?I(.05):'rgba(0,0,0,0)';ctx.fill();ctx.strokeStyle=fin?I(.15):I(.25);ctx.setLineDash(fin?[]:[4,4]);ctx.stroke();
   var el=[[.04,.05,.3,.06,0],[.6,.05,.36,.06,1],[.04,.17,.55,.13,2],[.04,.33,.42,.05,3],[.04,.42,.18,.08,4],[.04,.56,.29,.38,5],[.355,.56,.29,.38,6],[.67,.56,.29,.38,7],[.64,.17,.32,.33,8]];
   el.forEach(function(e){var x=x0+e[0]*w,y=y0+e[1]*h,ww=e[2]*w,hh=e[3]*h;rr(x,y,ww,hh,fin?8:4);
    if(!fin){ctx.stroke();line(x,y,x+ww,y+hh,I(.12));line(x+ww,y,x,y+hh,I(.12));return;}
    ctx.setLineDash([]);var f=[I(.0),I(.0),I(.0),I(.0),A(1),I(.06),I(.06),I(.06),A(.25)][e[4]];ctx.fillStyle=f;ctx.fill();
    if(e[4]===2){rr(x,y,ww,hh*.4,6);ctx.fillStyle=I(.9);ctx.fill();rr(x,y+hh*.6,ww*.7,hh*.35,6);ctx.fillStyle=I(.9);ctx.fill();}
    if(e[4]===3){rr(x,y,ww*.9,hh*.5,4);ctx.fillStyle=M(.8);ctx.fill();}
    if(e[4]===0){dot(x+hh/2,y+hh/2,hh/2,A(1));rr(x+hh*1.4,y+hh*.3,ww*.5,hh*.4,4);ctx.fillStyle=I(.8);ctx.fill();}
    if(e[4]===1)for(var k=0;k<3;k++){rr(x+k*ww*.34,y+hh*.3,ww*.26,hh*.4,4);ctx.fillStyle=I(.5);ctx.fill();}
    if(e[4]===4){rr(x+ww*.2,y+hh*.38,ww*.6,hh*.24,3);ctx.fillStyle=rgba([10,12,18],.9);ctx.fill();}
    if(e[4]>=5&&e[4]<=7){rr(x+10,y+10,ww-20,hh*.5,6);ctx.fillStyle=e[4]===6?A(.6):A(.25);ctx.fill();rr(x+10,y+hh*.62,ww*.6,8,4);ctx.fillStyle=I(.8);ctx.fill();rr(x+10,y+hh*.76,ww*.4,6,3);ctx.fillStyle=M(.6);ctx.fill();}
    if(e[4]===8){dot(x+ww/2,y+hh/2,Math.min(ww,hh)*.32,A(.5));dot(x+ww/2,y+hh/2,Math.min(ww,hh)*.18,A(.9));}});ctx.setLineDash([]);}
  ui(false);ctx.save();ctx.beginPath();ctx.arc(lx,ly,Rl,0,6.2832);ctx.clip();ctx.fillStyle=rgba([10,12,18],.85);ctx.fillRect(lx-Rl,ly-Rl,Rl*2,Rl*2);ui(true);ctx.restore();
  ctx.beginPath();ctx.arc(lx,ly,Rl,0,6.2832);ctx.strokeStyle=A(.9);ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(lx,ly,Rl+8,-.6,.6);ctx.strokeStyle=A(.4);ctx.stroke();}};
/* ---------- Product design: a user flow being walked by a tester ---------- */
S['service-product-design']={cap:'Live · a user journey tested screen by screen.',init:function(){},
 draw:function(t,dt){var N=[[.08,.18],[.36,.08],[.36,.56],[.64,.3],[.9,.18],[.9,.72]],E=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5]],route=[0,1,3,4,0,2,3,5],i;
  var sw=B.w*.13,sh=sw*1.7,cyc=(t*.35)%(route.length-1),seg=Math.floor(cyc),f=eio(cyc-seg),a=route[seg],b=route[seg+1];
  function pos(k){return [B.x+N[k][0]*B.w,B.y+N[k][1]*B.h+sh*.5];}
  E.forEach(function(e){var p=pos(e[0]),q=pos(e[1]),act=(e[0]===a&&e[1]===b);ctx.beginPath();ctx.moveTo(p[0]+sw/2,p[1]);ctx.bezierCurveTo(p[0]+sw,p[1],q[0]-sw,q[1],q[0]-sw/2,q[1]);ctx.strokeStyle=act?A(.95):I(.15);ctx.lineWidth=act?2:1;ctx.stroke();
   dot(q[0]-sw/2,q[1],3,act?A(1):I(.3));});
  N.forEach(function(n,k){var p=pos(k),cur=(k===b&&f>.9)||(k===a&&f<.1),s=cur?1.12:1,x=p[0]-sw*s/2,y=p[1]-sh*s/2;
   rr(x,y,sw*s,sh*s,10);ctx.fillStyle=cur?A(.18):I(.04);ctx.fill();ctx.strokeStyle=cur?A(1):I(.18);ctx.lineWidth=cur?2:1;ctx.stroke();
   rr(x+8,y+10,sw*s-16,sh*s*.28,5);ctx.fillStyle=k%2?A(.4):I(.1);ctx.fill();for(var l=0;l<3;l++){rr(x+8,y+sh*s*.45+l*12,(sw*s-16)*(1-l*.25),5,2.5);ctx.fillStyle=I(.25);ctx.fill();}
   rr(x+8,y+sh*s-22,sw*s-16,12,6);ctx.fillStyle=A(.85);ctx.fill();});
  var p=pos(a),q=pos(b),c=bez([p[0]+sw/2,p[1]],[p[0]+sw,p[1]],[q[0]-sw,q[1]],[q[0]-sw/2,q[1]],f);
  dot(c[0],c[1],7,I(1));ctx.beginPath();ctx.arc(c[0],c[1],12+6*Math.sin(t*8),0,6.2832);ctx.strokeStyle=A(.6);ctx.stroke();}};
/* ---------- Website design: compositions snapping to a 12-column grid ---------- */
S['service-website-design']={cap:'Live · layouts composed on a 12-column grid. Hover a column.',init:function(){},
 draw:function(t,dt){var LAY=[[[0,0,12,2],[0,2,7,4],[7,2,5,4],[0,6,4,3],[4,6,4,3],[8,6,4,3]],[[0,0,12,1],[0,1,5,5],[5,1,7,3],[5,4,7,2],[0,6,6,3],[6,6,6,3]],[[0,0,12,4],[0,4,3,5],[3,4,3,5],[6,4,3,5],[9,4,3,5],[2,1,8,2]]];
  var cyc=t/3.2,li=Math.floor(cyc)%3,ni=(li+1)%3,k=eio((cyc%1-.6)/.4),cw=B.w/12,rh=B.h/9,i;
  for(i=0;i<12;i++){var hov=P.on&&P.x>B.x+i*cw&&P.x<B.x+(i+1)*cw&&P.y>B.y&&P.y<B.y+B.h;ctx.fillStyle=hov?A(.12):A(.035);ctx.fillRect(B.x+i*cw+3,B.y,cw-6,B.h);if(hov)txt(String(i+1),B.x+(i+.5)*cw,B.y-8,A(1),10,'center',600);}
  LAY[li].forEach(function(a,j){var b=LAY[ni][j],x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k),w=lerp(a[2],b[2],k),h=lerp(a[3],b[3],k);
   rr(B.x+x*cw+5,B.y+y*rh+5,w*cw-10,h*rh-10,8);ctx.fillStyle=j===0?A(.22):j===1?I(.08):I(.05);ctx.fill();ctx.strokeStyle=A(.55);ctx.lineWidth=1.2;ctx.stroke();
   var tx=B.x+x*cw+18,ty=B.y+y*rh+22;if(h*rh>60){rr(tx,ty,Math.max(10,(w*cw-40)*.6),8,4);ctx.fillStyle=I(.6);ctx.fill();rr(tx,ty+16,Math.max(8,(w*cw-40)*.4),6,3);ctx.fillStyle=M(.4);ctx.fill();}});
  ctx.setLineDash([2,6]);for(i=0;i<=9;i++)line(B.x,B.y+i*rh,B.x+B.w,B.y+i*rh,I(.05));ctx.setLineDash([]);}};
/* ---------- Mobile app design: gestures on a phone ---------- */
S['service-mobile-app-design']={cap:'Live · gestures, transitions and feedback designed for thumbs.',init:function(){this.tr=[];this.rp=[];this.off=0;this.v=0;},
 draw:function(t,dt){var o=this,ph=Math.min(B.h*.98,B.w*.95*2),pw=ph*.48,x=B.x+B.w/2-pw/2,y=B.y+B.h/2-ph/2,i;
  rr(x,y,pw,ph,pw*.15);ctx.fillStyle=I(.03);ctx.fill();ctx.strokeStyle=I(.25);ctx.lineWidth=1.5;ctx.stroke();
  var fx,fy;if(P.on&&P.x>x&&P.x<x+pw){fx=P.x;fy=P.y;}else{var g=(t%3)/3;fx=x+pw*.5+Math.sin(t*.7)*pw*.15;fy=y+ph*(.8-eio(g)*.55);if(g<.02)o.rp.push({x:fx,y:fy,b:t});if(t%6<3&&g>.98)o.rp.push({x:fx,y:fy,b:t});}
  if(o.tr.length){var ly=o.tr[o.tr.length-1][1];o.v+=(ly-fy)*.04;}o.tr.push([fx,fy]);if(o.tr.length>22)o.tr.shift();o.v*=.92;o.off+=o.v;
  ctx.save();rr(x+8,y+40,pw-16,ph-52,pw*.1);ctx.clip();var ih=ph*.16,sc=((o.off%ih)+ih)%ih;
  for(i=-1;i<8;i++){var yy=y+48+i*ih-sc;rr(x+16,yy,pw-32,ih-10,12);ctx.fillStyle=I(.05);ctx.fill();rr(x+26,yy+10,ih-30,ih-30,10);ctx.fillStyle=(i+Math.floor(o.off/ih))%3===0?A(.7):A(.25);ctx.fill();
   rr(x+ih+6,yy+16,pw*.35,7,3.5);ctx.fillStyle=I(.6);ctx.fill();rr(x+ih+6,yy+30,pw*.22,6,3);ctx.fillStyle=M(.5);ctx.fill();}ctx.restore();
  rr(x+pw*.35,y+14,pw*.3,9,4.5);ctx.fillStyle=I(.2);ctx.fill();
  ctx.beginPath();o.tr.forEach(function(p,k){k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.strokeStyle=A(.5);ctx.lineWidth=10;ctx.lineCap='round';ctx.stroke();ctx.lineWidth=1;ctx.lineCap='butt';
  dot(fx,fy,14,I(.25));dot(fx,fy,6,I(.9));
  o.rp=o.rp.filter(function(r){return t-r.b<.8;});o.rp.forEach(function(r){var k=(t-r.b)/.8;ctx.beginPath();ctx.arc(r.x,r.y,10+k*40,0,6.2832);ctx.strokeStyle=A(.8*(1-k));ctx.lineWidth=2;ctx.stroke();});}};
/* ---------- Branding: a brand system assembling around its mark ---------- */
S['service-branding']={cap:'Live · mark, palette, type and voice orbiting one idea.',init:function(){},
 draw:function(t,dt){var cx=B.x+B.w/2,cy=B.y+B.h/2,Rr=Math.min(B.w,B.h)*.36,i,shp=[3,4,6,40],cyc=t/2.6,a=shp[Math.floor(cyc)%4],b=shp[(Math.floor(cyc)+1)%4],k=eio((cyc%1-.5)/.5);
  var pull=P.on?[(P.x-cx)*.08,(P.y-cy)*.08]:[0,0];
  ctx.beginPath();for(i=0;i<=120;i++){var th=i/120*6.2832;function rad(n){var s=6.2832/n;return Math.cos(Math.PI/n)/Math.cos((th+t*.2)%s-s/2);}var r=Rr*.32*lerp(rad(a),rad(b),k);var x=cx+Math.cos(th-1.5708)*r,y=cy+Math.sin(th-1.5708)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
  ctx.closePath();ctx.fillStyle=A(.85);ctx.shadowColor=A(1);ctx.shadowBlur=30;ctx.fill();ctx.shadowBlur=0;
  [1,1.35].forEach(function(m){ctx.beginPath();ctx.ellipse(cx,cy,Rr*m,Rr*m*.42,-.25,0,6.2832);ctx.strokeStyle=I(.08);ctx.stroke();});
  var items=[['sw',0],['sw',1],['sw',2],['Aa',3],['sq',4],['ci',5],['tri',6],['line',7]];
  items.forEach(function(it,j){var m=j%2?1.35:1,an=t*(j%2?.18:-.24)+j*.785,x=cx+Math.cos(an)*Rr*m+pull[0]*(j%2?1:-1),y=cy+Math.sin(an)*Rr*m*.42+pull[1],z=Math.sin(an),s=12+z*4;
   line(cx,cy,x,y,A(.08+.06*z));ctx.globalAlpha=.55+z*.4;
   if(it[0]==='sw'){dot(x,y,s,[A(1),I(.9),rgba([CA[0]*.5|0,CA[1]*.5|0,CA[2]*.6|0],1)][it[1]]);ctx.strokeStyle=I(.3);ctx.stroke();}
   else if(it[0]==='Aa'){ctx.font='500 '+(s*1.8)+'px '+(getComputedStyle(document.documentElement).getPropertyValue('--serif')||'serif');ctx.fillStyle=I(.95);ctx.textAlign='center';ctx.fillText('Aa',x,y+s*.6);}
   else if(it[0]==='sq'){rr(x-s,y-s,s*2,s*2,4);ctx.strokeStyle=A(.9);ctx.lineWidth=1.5;ctx.stroke();}
   else if(it[0]==='ci'){ctx.beginPath();ctx.arc(x,y,s,0,6.28);ctx.strokeStyle=I(.7);ctx.stroke();}
   else if(it[0]==='tri'){ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s,y+s*.8);ctx.lineTo(x-s,y+s*.8);ctx.closePath();ctx.fillStyle=A(.5);ctx.fill();}
   else{for(var l=0;l<3;l++){rr(x-s*1.2,y-8+l*7,s*2.4*(1-l*.25),3,1.5);ctx.fillStyle=I(.6);ctx.fill();}}ctx.globalAlpha=1;ctx.lineWidth=1;});}};
/* ---------- Logo design: bezier construction with live handles ---------- */
S['service-logo-design']={cap:'Live · a mark constructed on curves, handles and geometry. Hover to bend it.',init:function(){},
 draw:function(t,dt){var cx=B.x+B.w/2,cy=B.y+B.h/2,s=Math.min(B.w,B.h)*.34,i;
  var base=[[0,-1],[.95,-.3],[.6,.85],[-.6,.85],[-.95,-.3]],n=base.length,pts=base.map(function(p,k){var w=.08*Math.sin(t*.9+k*1.7);var x=cx+p[0]*s*(1+w),y=cy+p[1]*s*(1+w);if(P.on){var d=Math.hypot(P.x-x,P.y-y);if(d<120){x+=(P.x-x)*.35*(1-d/120);y+=(P.y-y)*.35*(1-d/120);}}return [x,y];});
  ctx.setLineDash([2,5]);[1,.618,.382].forEach(function(m){ctx.beginPath();ctx.arc(cx,cy,s*m,0,6.2832);ctx.strokeStyle=I(.12);ctx.stroke();});line(cx-s*1.3,cy,cx+s*1.3,cy,I(.1));line(cx,cy-s*1.3,cx,cy+s*1.3,I(.1));ctx.setLineDash([]);
  var draw=eo((t%8)/3);ctx.beginPath();var segs=[];
  for(i=0;i<n;i++){var p=pts[i],q=pts[(i+1)%n],pr=pts[(i+n-1)%n],nx=pts[(i+2)%n];var h1=[p[0]+(q[0]-pr[0])*.28,p[1]+(q[1]-pr[1])*.28],h2=[q[0]-(nx[0]-p[0])*.28,q[1]-(nx[1]-p[1])*.28];segs.push([p,h1,h2,q]);}
  var tot=n*draw;ctx.moveTo(pts[0][0],pts[0][1]);for(i=0;i<n;i++){var sg=segs[i],f=cl(tot-i,0,1);if(f<=0)break;var steps=24;for(var j=1;j<=steps*f;j++){var q2=bez(sg[0],sg[1],sg[2],sg[3],j/steps);ctx.lineTo(q2[0],q2[1]);}}
  if(draw>=1){ctx.closePath();ctx.fillStyle=A(.18+.08*Math.sin(t*2));ctx.fill();}ctx.strokeStyle=A(1);ctx.lineWidth=2.5;ctx.stroke();ctx.lineWidth=1;
  segs.forEach(function(sg){line(sg[0][0],sg[0][1],sg[1][0],sg[1][1],I(.35));line(sg[3][0],sg[3][1],sg[2][0],sg[2][1],I(.35));dot(sg[1][0],sg[1][1],3,I(.8));dot(sg[2][0],sg[2][1],3,I(.8));rr(sg[0][0]-5,sg[0][1]-5,10,10,2);ctx.fillStyle=rgba([10,12,18],1);ctx.fill();ctx.strokeStyle=A(1);ctx.stroke();});
  txt('x '+Math.round(pts[0][0]-cx)+'  y '+Math.round(pts[0][1]-cy),pts[0][0]+12,pts[0][1]-10,M(.9),9);}};
/* ---------- Motion design: the same move, five different easings ---------- */
S['service-motion-design']={cap:'Live · timing is the design: one move, five easings. Hover to scrub.',init:function(){},
 draw:function(t,dt){var E=[['linear',function(x){return x;}],['ease-in-out',eio],['back',function(x){var c=1.70158,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);}],['elastic',function(x){return x===0?0:x===1?1:Math.pow(2,-10*x)*Math.sin((x*10-.75)*2.094)+1;}],['bounce',function(x){var n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375;}]];
  var p=P.on&&P.x>B.x&&P.x<B.x+B.w*.62?cl((P.x-B.x)/(B.w*.62),0,1):(function(){var c=(t%3.4)/2.6;return cl(c,0,1);})();
  var rh=B.h/5,tw=B.w*.62,gx=B.x+B.w*.72,gw=B.w*.26;
  E.forEach(function(e,i){var y=B.y+i*rh+rh*.5,v=e[1](p);line(B.x,y,B.x+tw,y,I(.08));txt(e[0].toUpperCase(),B.x,y-rh*.3,M(.9),9);
   for(var g=1;g<6;g++){var gv=e[1](cl(p-g*.035,0,1));dot(B.x+14+gv*(tw-28),y,10-g*1.4,A(.12));}
   dot(B.x+14+v*(tw-28),y,10,i===1?A(1):I(.9));
   var gy=y+rh*.32,gh=rh*.64;ctx.beginPath();for(var s=0;s<=40;s++){var x=s/40;var yy=gy-e[1](x)*gh;s?ctx.lineTo(gx+x*gw,yy):ctx.moveTo(gx+x*gw,yy);}ctx.strokeStyle=A(.75);ctx.lineWidth=1.5;ctx.stroke();ctx.lineWidth=1;
   rr(gx,gy-gh,gw,gh,4);ctx.strokeStyle=I(.08);ctx.stroke();dot(gx+p*gw,gy-v*gh,3.5,I(1));});
  line(B.x+14+p*(tw-28),B.y,B.x+14+p*(tw-28),B.y+B.h,A(.15));}};
/* ---------- Design systems: tokens assembling into components ---------- */
S['service-design-systems']={cap:'Live · tokens become components, used everywhere.',init:function(){},
 draw:function(t,dt){var c=6,r=4,tw=B.w*.5/c,th=B.h*.62/r,i,cyc=(t%7)/7,asm=eio(cl((cyc-.15)/.3,0,1))*(1-eio(cl((cyc-.8)/.18,0,1)));
  var kinds=['col','col','col','type','type','space','space','rad','rad','col','shadow','type'];
  var comp={x:B.x+B.w*.6,y:B.y+B.h*.2,w:B.w*.38,h:B.h*.5};
  var use=[0,3,5,7,10,1];
  for(i=0;i<c*r;i++){var gx=B.x+(i%c)*tw,gy=B.y+B.h*.19+Math.floor(i/c)*th,kd=kinds[i%kinds.length],u=use.indexOf(i),k=u>=0?asm:0;
   var tx=lerp(gx,comp.x+12+u*(comp.w-24)/6,k),ty=lerp(gy,comp.y+comp.h+16,k);
   rr(tx+3,ty+3,tw-6,th-6,6);ctx.fillStyle=u>=0?A(.12+k*.2):I(.03);ctx.fill();ctx.strokeStyle=u>=0?A(.5+k*.5):I(.1);ctx.stroke();
   var mx=tx+tw/2,my=ty+th/2;
   if(kd==='col')dot(mx,my,Math.min(tw,th)*.22,[A(1),I(.85),M(.8)][i%3]);
   else if(kd==='type'){ctx.font='600 '+(10+i%3*4)+'px '+MONO;ctx.fillStyle=I(.9);ctx.textAlign='center';ctx.fillText('Aa',mx,my+5);}
   else if(kd==='space'){var sw=6+(i%4)*5;ctx.fillStyle=A(.7);ctx.fillRect(mx-sw/2,my-3,sw,6);}
   else if(kd==='rad'){ctx.beginPath();ctx.moveTo(mx-10,my+10);ctx.lineTo(mx-10,my);ctx.arcTo(mx-10,my-10,mx,my-10,4+(i%3)*4);ctx.lineTo(mx+10,my-10);ctx.strokeStyle=I(.8);ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;}
   else{rr(mx-10,my-7,20,14,3);ctx.shadowColor=A(1);ctx.shadowBlur=12;ctx.fillStyle=I(.2);ctx.fill();ctx.shadowBlur=0;}}
  var f=eio(cl((cyc-.35)/.2,0,1))*(1-eio(cl((cyc-.8)/.18,0,1)));ctx.globalAlpha=.25+f*.75;
  rr(comp.x,comp.y,comp.w,comp.h,16);ctx.fillStyle=I(.04);ctx.fill();ctx.strokeStyle=I(.15);ctx.stroke();
  rr(comp.x+16,comp.y+16,comp.w-32,comp.h*.42,10);ctx.fillStyle=A(.3);ctx.fill();rr(comp.x+16,comp.y+comp.h*.55,comp.w*.6,10,5);ctx.fillStyle=I(.85);ctx.fill();rr(comp.x+16,comp.y+comp.h*.55+18,comp.w*.4,7,3.5);ctx.fillStyle=M(.6);ctx.fill();
  rr(comp.x+16,comp.y+comp.h-44,comp.w*.42,30,15);ctx.fillStyle=A(1);ctx.fill();ctx.globalAlpha=1;
  txt('TOKENS',B.x,B.y+B.h*.15,M(.9),10,'left',600);txt('COMPONENT',comp.x,comp.y-10,M(.9),10,'left',600);}};
/* ---------- SEO: the crawl, the index and the climb ---------- */
S['service-seo']={cap:'Illustrative · pages crawled, understood and climbing the results.',init:function(){this.ord=[0,1,2,3,4,5,6];this.hp=6;this.last=0;},
 draw:function(t,dt){var o=this,x0=B.x,w=B.w*.58,y0=B.y+B.h*.14,rh=(B.h*.84)/7,i;
  rr(x0,B.y,w,34,17);ctx.fillStyle=I(.05);ctx.fill();ctx.strokeStyle=I(.18);ctx.stroke();ctx.beginPath();ctx.arc(x0+20,B.y+17,6,0,6.28);ctx.strokeStyle=A(.9);ctx.lineWidth=1.5;ctx.stroke();line(x0+24,B.y+21,x0+28,B.y+25,A(.9),1.5);
  var q='ai automation agency',n=Math.floor(cl((t%14)*6,0,q.length));txt(q.slice(0,n),x0+36,B.y+21,I(.85),12);
  if(t-o.last>2&&o.hp>0){o.last=t;var j=o.ord.indexOf(6);if(j>0){o.ord.splice(j,1);o.ord.splice(j-1,0,6);}if(o.ord[0]===6){o.hp=0;}}
  if(t%14<.05){o.ord=[0,1,2,3,4,5,6];o.hp=6;}
  for(i=0;i<7;i++){var id=o.ord[i];var row=o['r'+id]=lerp(o['r'+id]==null?i:o['r'+id],i,.08),y=y0+row*rh,me=id===6;
   rr(x0,y,w,rh-8,8);ctx.fillStyle=me?A(.16):I(.025);ctx.fill();ctx.strokeStyle=me?A(.9):I(.07);ctx.stroke();
   txt(String(i+1),x0+14,y+rh*.5,me?A(1):M(.7),10,'left',600);rr(x0+34,y+rh*.28,w*(me?.5:.3+(id%3)*.1),7,3.5);ctx.fillStyle=me?A(1):A(.35);ctx.fill();rr(x0+34,y+rh*.28+13,w*.6,5,2.5);ctx.fillStyle=I(.18);ctx.fill();}
  var gx=B.x+B.w*.82,gy=B.y+B.h*.5,nodes=[[0,0],[-.6,-.5],[.6,-.5],[-.8,.3],[0,.6],[.8,.3],[-.3,-1],[.3,-1],[0,-.2]],sc=B.w*.13,cr=(t*1.2)%nodes.length;
  nodes.forEach(function(nd,k){if(k)line(gx,gy,gx+nd[0]*sc,gy+nd[1]*sc,A(k<=cr?.5:.12));});
  nodes.forEach(function(nd,k){var lit=k<=cr;rr(gx+nd[0]*sc-9,gy+nd[1]*sc-11,18,22,3);ctx.fillStyle=lit?A(.8):I(.08);ctx.fill();});
  var cn=nodes[Math.floor(cr)];dot(gx+cn[0]*sc,gy+cn[1]*sc-18,4,I(1));txt('CRAWL',gx,gy+sc*1.1,M(.9),9,'center',600);}};
/* ---------- Conversion optimization: two variants, one winner ---------- */
S['service-conversion-optimization']={cap:'Illustrative · an A/B test routing visitors through two variants.',init:function(){this.p=[];this.sp=0;},
 draw:function(t,dt){var o=this,sx=B.x,sy=B.y+B.h/2,ax=B.x+B.w*.45,ay=B.y+B.h*.24,by=B.y+B.h*.76,gx=B.x+B.w*.92,gy=sy,i;
  var hov=P.on?(P.y<sy?0:1):-1;
  [[ay,'A',.35],[by,'B',.6]].forEach(function(v,k){var y=v[0],wid=B.h*.14,mouth=wid*v[2];ctx.beginPath();ctx.moveTo(ax-B.w*.12,y-wid);ctx.lineTo(ax+B.w*.06,y-mouth);ctx.lineTo(ax+B.w*.06,y+mouth);ctx.lineTo(ax-B.w*.12,y+wid);ctx.closePath();
   ctx.fillStyle=A(hov===k?.2:.07+k*.05);ctx.fill();ctx.strokeStyle=A(k?.9:.45);ctx.lineWidth=1.3;ctx.stroke();txt('VARIANT '+v[1],ax-B.w*.12,y-wid-10,k?A(1):M(.9),10,'left',600);});
  ctx.beginPath();ctx.arc(gx,gy,22,0,6.2832);ctx.strokeStyle=A(.95);ctx.lineWidth=2;ctx.stroke();dot(gx,gy,6+2*Math.sin(t*5),A(1));txt('GOAL',gx,gy+40,A(.9),9,'center',600);
  o.sp-=dt;while(o.sp<0){o.sp+=.06;var v=R()<.5?0:1;o.p.push({v:v,k:0,c:R()<(v?.6:.35),j:(R()-.5)*.8,s:.18+R()*.06});}
  o.p=o.p.filter(function(p){return p.k<1;});
  o.p.forEach(function(p){p.k+=dt*p.s;var y0=p.v?by:ay,x,y,a=1;
   if(p.k<.35){var f=p.k/.35;x=lerp(sx,ax-B.w*.12,f);y=lerp(sy,y0+p.j*B.h*.1,eio(f));}
   else if(p.k<.55){var f2=(p.k-.35)/.2;x=lerp(ax-B.w*.12,ax+B.w*.06,f2);y=y0+p.j*B.h*.1*(1-f2*.7);}
   else{var f3=(p.k-.55)/.45;if(p.c){x=lerp(ax+B.w*.06,gx,f3);y=lerp(y0+p.j*B.h*.03,gy,eio(f3));}else{x=ax+B.w*.06+f3*B.w*.12;y=y0+p.j*B.h*.03+f3*f3*B.h*.25*(p.v?1:-1);a=1-f3;}}
   ctx.globalAlpha=a;dot(x,y,p.c&&p.k>.55?2.6:1.8,p.c&&p.k>.55?A(1):I(.6));ctx.globalAlpha=1;});}};
/* ---------- Analytics: a live dashboard you can inspect ---------- */
S['service-analytics']={cap:'Illustrative data · hover the chart to inspect any point.',init:function(){},
 draw:function(t,dt){var x0=B.x,y0=B.y+B.h*.04,w=B.w,h=B.h*.6,n=60,i,off=t*2,ser=[[],[]];
  for(i=0;i<=5;i++)line(x0,y0+i*h/5,x0+w,y0+i*h/5,I(.06));
  for(i=0;i<=n;i++){var x=x0+i/n*w,v=.55+.18*Math.sin((i+off)*.18)+.08*Math.sin((i+off)*.53)+.05*Math.sin((i+off)*1.7),v2=.32+.1*Math.sin((i+off)*.12+2)+.05*Math.sin((i+off)*.9);ser[0].push([x,y0+h*(1-v)]);ser[1].push([x,y0+h*(1-v2)]);}
  ser.forEach(function(s,k){ctx.beginPath();s.forEach(function(p,j){j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.strokeStyle=k?I(.45):A(1);ctx.lineWidth=k?1.2:2.2;ctx.stroke();
   if(!k){ctx.lineTo(x0+w,y0+h);ctx.lineTo(x0,y0+h);ctx.closePath();var g=ctx.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,A(.3));g.addColorStop(1,A(0));ctx.fillStyle=g;ctx.fill();}});
  var hx=P.on&&P.x>x0&&P.x<x0+w&&P.y<y0+h+40?P.x:x0+w*(.5+.4*Math.sin(t*.35)),hi=Math.round((hx-x0)/w*n),pt=ser[0][hi],p2=ser[1][hi];
  line(pt[0],y0,pt[0],y0+h,I(.3));dot(pt[0],pt[1],5,A(1));dot(p2[0],p2[1],4,I(.9));
  var bx=cl(pt[0]+12,x0,x0+w-120);rr(bx,pt[1]-46,110,38,8);ctx.fillStyle=rgba([10,12,18],.92);ctx.fill();ctx.strokeStyle=A(.5);ctx.stroke();
  dot(bx+12,pt[1]-33,3.5,A(1));rr(bx+20,pt[1]-36,60,6,3);ctx.fillStyle=I(.7);ctx.fill();dot(bx+12,pt[1]-19,3.5,I(.8));rr(bx+20,pt[1]-22,42,6,3);ctx.fillStyle=I(.4);ctx.fill();
  var ky=y0+h+28,kw=(w-24)/3;for(i=0;i<3;i++){var kx=x0+i*(kw+12);rr(kx,ky,kw,B.h*.28,12);ctx.fillStyle=I(.03);ctx.fill();ctx.strokeStyle=I(.08);ctx.stroke();
   rr(kx+14,ky+16,kw*.35,6,3);ctx.fillStyle=M(.6);ctx.fill();for(var b=0;b<12;b++){var bh=B.h*.13*(.3+.7*Math.abs(Math.sin(b*.6+t*(.6+i*.2)+i)));ctx.fillStyle=b===11?A(1):A(.35);ctx.fillRect(kx+14+b*(kw-28)/12,ky+B.h*.25-bh,(kw-28)/12-3,bh);}}}};
/* ---------- Marketing automation: journeys that branch on behaviour ---------- */
S['service-marketing-automation']={cap:'Live · each contact gets the next message their behaviour earns.',init:function(){this.e=[];this.sp=0;this.hit={};},
 draw:function(t,dt){var o=this,N={s:[.12,.5,'SIGN-UP'],w:[.31,.5,'WAIT 1 DAY'],q:[.5,.5,'OPENED?'],y:[.68,.22,'CASE STUDY'],n:[.68,.78,'REMINDER'],d:[.92,.22,'BOOK A CALL'],r:[.92,.78,'NURTURE']},
  E=[['s','w'],['w','q'],['q','y'],['q','n'],['y','d'],['n','r'],['n','y']];
  function P2(k){return [B.x+N[k][0]*B.w,B.y+N[k][1]*B.h];}
  E.forEach(function(e){var a=P2(e[0]),b=P2(e[1]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.bezierCurveTo((a[0]+b[0])/2,a[1],(a[0]+b[0])/2,b[1],b[0],b[1]);ctx.strokeStyle=e[0]==='n'&&e[1]==='y'?A(.2):A(.35);if(e[0]==='n'&&e[1]==='y')ctx.setLineDash([3,4]);ctx.stroke();ctx.setLineDash([]);});
  o.sp-=dt;if(o.sp<0){o.sp=.7;var op=R()<.55;o.e.push({p:op?['s','w','q','y','d']:(R()<.5?['s','w','q','n','r']:['s','w','q','n','y','d']),k:0});}
  o.e=o.e.filter(function(e){return e.k<e.p.length-1;});
  o.e.forEach(function(e){e.k+=dt*.55;var s=Math.floor(e.k),f=eio(e.k-s),a=P2(e.p[s]),b=P2(e.p[s+1]),mx=(a[0]+b[0])/2,q=bez(a,[mx,a[1]],[mx,b[1]],b,f);if(f>.97)o.hit[e.p[s+1]]=t;
   ctx.save();ctx.translate(q[0],q[1]);rr(-9,-6,18,12,2);ctx.fillStyle=I(.95);ctx.fill();ctx.beginPath();ctx.moveTo(-9,-6);ctx.lineTo(0,1);ctx.lineTo(9,-6);ctx.strokeStyle=A(1);ctx.lineWidth=1.2;ctx.stroke();ctx.restore();});
  Object.keys(N).forEach(function(k){var p=P2(k),hit=o.hit[k]?cl(1-(t-o.hit[k])/.6,0,1):0,dia=k==='q';ctx.save();ctx.translate(p[0],p[1]);if(dia)ctx.rotate(.785);rr(-14-hit*4,-14-hit*4,28+hit*8,28+hit*8,dia?4:14);ctx.fillStyle=A(.15+hit*.6);ctx.fill();ctx.strokeStyle=A(.9);ctx.lineWidth=1.3;ctx.stroke();ctx.restore();
   var hov=P.on&&Math.hypot(P.x-p[0],P.y-p[1])<40;txt(N[k][2],p[0],p[1]+(N[k][1]>.5?34:-24),hov?I(1):M(.9),9,'center',600);});}};

/* ---------- Services hub: a map of four practices ---------- */
S['services']={cap:'Live · four practices, one connected studio. Hover a practice.',init:function(){},
 draw:function(t,dt){var H4=[['AI & AUTOMATION',['Agents','Chatbots','Voice AI','Workflows','CRM','Lead gen']],['DEVELOPMENT',['SaaS','Web','Mobile','Custom','APIs']],['DESIGN',['UI/UX','Product','Websites','Apps','Brand','Logo','Motion','Systems']],['GROWTH',['SEO','CRO','Analytics','Marketing']]];
  var pos=[[.25,.27],[.75,.27],[.25,.75],[.75,.75]],cx=B.x+B.w/2,cy=B.y+B.h/2,act=Math.floor(t/2.4)%4,i;
  if(P.on){var bd=1e9;pos.forEach(function(p,k){var d=Math.hypot(P.x-(B.x+p[0]*B.w),P.y-(B.y+p[1]*B.h));if(d<bd){bd=d;act=k;}});}
  var beam=Math.atan2(B.y+pos[act][1]*B.h-cy,B.x+pos[act][0]*B.w-cx);
  ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,Math.max(B.w,B.h)*.7,beam-.25,beam+.25);ctx.closePath();var g=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(B.w,B.h)*.7);g.addColorStop(0,A(.18));g.addColorStop(1,A(0));ctx.fillStyle=g;ctx.fill();
  H4.forEach(function(h,k){var hx=B.x+pos[k][0]*B.w,hy=B.y+pos[k][1]*B.h,on=k===act,n=h[1].length,rad=Math.min(B.w,B.h)*.17;
   line(cx,cy,hx,hy,A(on?.7:.15),on?1.6:1);
   h[1].forEach(function(nm,j){var a=j/n*6.2832+t*(k%2?.15:-.12),x=hx+Math.cos(a)*rad*(1+.08*Math.sin(t+j)),y=hy+Math.sin(a)*rad*.75;line(hx,hy,x,y,on?A(.4):I(.07));dot(x,y,on?3.5:2.2,on?A(1):I(.35));
    if(on||!MOB)txt(nm,x,y-8,on?I(.95):M(.5),on?10:9,'center',on?600:400);});
   dot(hx,hy,on?11:7,on?A(1):I(.25));if(on){ctx.beginPath();ctx.arc(hx,hy,18+4*Math.sin(t*4),0,6.283);ctx.strokeStyle=A(.5);ctx.stroke();}
   txt(h[0],hx,hy+(pos[k][1]<.5?-rad*.75-14:rad*.75+24),on?A(1):M(.8),10,'center',700);});
  dot(cx,cy,5,I(.9));}};
/* ---------- About: one studio, four practices, rings of growth ---------- */
S['about']={cap:'Live · one studio at the core, four practices growing around it.',init:function(){},
 draw:function(t,dt){var cx=B.x+B.w*(MOB?.34:.38),cy=B.y+B.h/2,R0=Math.min(B.w,B.h)*.095,L=['AI & AUTOMATION','DEVELOPMENT','DESIGN','GROWTH'],i,j;
  var grow=RM?1:cl((t-.3)/4,0,1);
  for(i=0;i<4;i++){var rad=R0*(1.6+i*.9),k=cl(grow*4-i,0,1);if(k<=0)break;var hov=P.on&&Math.abs(Math.hypot(P.x-cx,P.y-cy)-rad)<R0*.45;
   ctx.beginPath();for(j=0;j<=180;j++){var a=j/180*6.2832*k-1.5708,n=1+.04*Math.sin(a*5+i*2+t*.4)+.025*Math.sin(a*11-t*.3+i);var x=cx+Math.cos(a)*rad*n,y=cy+Math.sin(a)*rad*n;j?ctx.lineTo(x,y):ctx.moveTo(x,y);}
   ctx.strokeStyle=hov?A(1):A(.35+i*.1);ctx.lineWidth=hov?2.6:1.4;ctx.stroke();ctx.lineWidth=1;
   for(j=0;j<3;j++){var a2=t*(.25-i*.04)*(i%2?1:-1)+j*2.094;if(a2%6.283>6.283*k)continue;dot(cx+Math.cos(a2)*rad,cy+Math.sin(a2)*rad,3,I(.9));}
   if(k>=1){var la=-1.35+i*.8,lx=cx+Math.cos(la)*rad,ly=cy+Math.sin(la)*rad,col=MOB?B.x+B.w*.7:cx+R0*(1.6+3*.9)*1.06+18;var ty=cy+(i-1.5)*B.h*.17;ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(col-30,ty);ctx.lineTo(col-6,ty);ctx.strokeStyle=I(.25);ctx.stroke();dot(lx,ly,2.5,A(1));txt(L[i],col,ty+4,hov?I(1):M(.95),10,'left',600);}}
  var g=ctx.createRadialGradient(cx,cy,0,cx,cy,R0*1.3);g.addColorStop(0,A(.95));g.addColorStop(1,A(.05));dot(cx,cy,R0*(1+.04*Math.sin(t*2)),g);txt(MOB?'STUDIO':'ONE STUDIO',cx,cy+4,rgba([10,12,18],.95),MOB?8:10,'center',700);}};
/* ---------- Work: a moving film strip of systems in production ---------- */
S['work']={cap:'Live · the systems we build. Move across to scrub the reel.',init:function(){this.x=0;this.v=40;},
 draw:function(t,dt){var o=this,fh=B.h*.56,fw=fh*1.35,y=B.y+B.h*.22,gap=18,i;
  var want=P.on?((P.x-(B.x+B.w/2))/(B.w/2))*220:40;o.v=lerp(o.v,want,.05);o.x=(o.x+o.v*dt)%((fw+gap)*8);
  rr(B.x-40,y-34,B.w+80,fh+68,6);ctx.fillStyle=I(.03);ctx.fill();
  for(i=-2;i<(B.w+80)/22+2;i++){var hx=B.x-40+((i*22-o.x)%((B.w+120))+(B.w+120))%(B.w+120);rr(hx,y-24,10,12,2);ctx.fillStyle=I(.12);ctx.fill();rr(hx,y+fh+12,10,12,2);ctx.fill();}
  ctx.save();ctx.beginPath();ctx.rect(B.x-40,y-34,B.w+80,fh+68);ctx.clip();
  for(i=-1;i<10;i++){var fx=B.x+i*(fw+gap)-o.x%(fw+gap),kind=((i+Math.floor(o.x/(fw+gap)))%5+5)%5,cxm=fx+fw/2,mid=Math.abs(cxm-(B.x+B.w/2))<fw*.6;
   rr(fx,y,fw,fh,8);ctx.fillStyle=mid?A(.1):I(.04);ctx.fill();ctx.strokeStyle=mid?A(.9):I(.12);ctx.lineWidth=mid?1.6:1;ctx.stroke();ctx.lineWidth=1;
   ctx.save();rr(fx+8,y+8,fw-16,fh-16,5);ctx.clip();var ix=fx+8,iy=y+8,iw=fw-16,ih=fh-16,j;
   if(kind===0)for(j=0;j<9;j++){var bh=ih*(.2+.7*Math.abs(Math.sin(j*.7+t*.8)));ctx.fillStyle=j===8?A(1):A(.4);ctx.fillRect(ix+8+j*(iw-16)/9,iy+ih-8-bh,(iw-16)/9-4,bh);}
   else if(kind===1){for(j=0;j<4;j++){ctx.beginPath();ctx.arc(ix+iw/2,iy+ih/2,(j+1)*ih*.11,t*(j%2?1:-1),t*(j%2?1:-1)+4.2);ctx.strokeStyle=A(.3+j*.18);ctx.lineWidth=2;ctx.stroke();}ctx.lineWidth=1;}
   else if(kind===2){for(j=0;j<3;j++){rr(ix+10,iy+10+j*ih*.3,iw*(.5+.15*j),ih*.2,4);ctx.fillStyle=j===0?A(.6):I(.1);ctx.fill();}}
   else if(kind===3){ctx.beginPath();for(j=0;j<=40;j++){var xx=ix+j/40*iw,yy=iy+ih/2+Math.sin(j*.4+t*2)*ih*.25*Math.sin(j*.08);j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.strokeStyle=A(.9);ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;}
   else{for(j=0;j<12;j++){dot(ix+iw*(.15+.7*((j*.37)%1)),iy+ih*(.2+.6*((j*.61)%1)),3,A(.8));if(j)line(ix+iw*(.15+.7*((j*.37)%1)),iy+ih*(.2+.6*((j*.61)%1)),ix+iw*(.15+.7*(((j-1)*.37)%1)),iy+ih*(.2+.6*(((j-1)*.61)%1)),A(.25));}}
   ctx.restore();txt(('0'+((i+Math.floor(o.x/(fw+gap)))%9+9)%9+1).slice(-2),fx,y+fh+44,mid?A(1):M(.6),9,'left',600);}
  ctx.restore();}};
/* ---------- Blog: movable type setting itself ---------- */
S['blog']={cap:'Live · field notes, set in type.',init:function(){this.w=0;},
 draw:function(t,dt){var W4=['AGENTS','SOFTWARE','DESIGN','GROWTH','FIELD NOTES'],cyc=t/4,wi=Math.floor(cyc)%W4.length,k=cyc%1,word=W4[wi],n=word.length,sz=Math.min(B.w/(n*.72),B.h*.32),i;
  var x0=B.x+B.w/2-n*sz*.62/2,y0=B.y+B.h*.55;
  for(i=0;i<5;i++){line(B.x,B.y+B.h*(.2+i*.15),B.x+B.w,B.y+B.h*(.2+i*.15),I(.05));}
  ctx.font='600 '+sz.toFixed(0)+'px '+(getComputedStyle(document.documentElement).getPropertyValue('--display')||'sans-serif');ctx.textAlign='center';
  for(i=0;i<n;i++){var ch=word[i];if(ch===' ')continue;var d=i*.04,fin=eo(cl((k-d)/.25,0,1)),out=eio(cl((k-.82-d*.3)/.15,0,1));
   var x=x0+(i+.5)*sz*.62,y=y0-(1-fin)*B.h*.6+out*B.h*.2;
   ctx.globalAlpha=fin*(1-out);rr(x-sz*.31,y-sz*.82,sz*.62,sz*1.02,4);ctx.strokeStyle=I(.1);ctx.stroke();
   var hov=P.on&&Math.abs(P.x-x)<sz*.31&&Math.abs(P.y-(y-sz*.3))<sz*.5;ctx.fillStyle=hov?A(1):(i%3===0?A(.9):I(.92));ctx.fillText(ch,x,y);}
  ctx.globalAlpha=1;var cw=cl((k-.2)/.5,0,1);rr(x0,y0+sz*.3,n*sz*.62*cw,3,1.5);ctx.fillStyle=A(.8);ctx.fill();
  txt('NO. '+('0'+(wi+1)).slice(-2)+' / '+('0'+W4.length).slice(-2),x0,y0+sz*.3+24,M(.8),10,'left',600);}};

var sc=S[page];if(!sc){stage.remove();cap.remove();return;}
cap.textContent=sc.cap;host.classList.add(CLOSE?'sw-close-on':'sw-on');
document.documentElement.classList.add('sw-page','sw-'+page);
var on=false,last=0,t0=performance.now(),fr=0,inited=false;
function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.max(1,Math.round(W*DPR));cv.height=Math.max(1,Math.round(H*DPR));box();}
function frame(now){if(!on&&!RM)return;var t=RM?6.5:(now-t0)/1000,dt=RM?0:Math.min(.05,(now-(last||now))/1000);last=now;
 if(++fr%60===1)cols();
 var hr=host.getBoundingClientRect(),leave=RM||CLOSE?0:cl(-hr.top/(hr.height*.8),0,1);stage.style.opacity=leave?(1-leave).toFixed(3):'';
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
 if(!inited){seed=CLOSE?11:7;sc.init();inited=true;if(RM){for(var k=0;k<200;k++){/* settle stateful scenes */sc.draw(k*.05,.05);ctx.clearRect(0,0,W,H);}}}
 sc.draw(t,dt);if(!RM)requestAnimationFrame(frame);}
size();addEventListener('resize',function(){var w=W;size();if(Math.abs(w-W)>40){inited=false;}if(RM)frame(performance.now());});
host.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();P.x=e.clientX-r.left;P.y=e.clientY-r.top;P.on=FINE&&P.x>=0&&P.x<=r.width;});
host.addEventListener('pointerleave',function(){P.on=false;});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!on){on=true;last=0;requestAnimationFrame(frame);}else if(!v)on=false;}).observe(host);else{on=true;requestAnimationFrame(frame);}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&on&&!RM){last=0;requestAnimationFrame(frame);}});
}
var hh=document.querySelector('header.phero,section.phero');if(hh)mount(hh,'hero');
var cc=document.querySelector('.svm-close');if(cc)mount(cc,'close');
})();
