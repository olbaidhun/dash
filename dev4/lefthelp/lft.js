/*ag:lft|off:__cdLftOff|needs:e01,k01,t01,s02|st:lf|d:left helper: view over REG; sections fold, flyout from rail, pins; config in JSON, style in s02*/
!function(){"use strict";var w=window,d=document,bd=d.body;if(w.__cdLftOff)try{w.__cdLftOff()}catch(e){}
var C=/*CFG*/null,R=w.CDASH_REG,B=w.CDASH_BUS;if(!R||!C)return;
var S=0,fly=null,open={},drag=0,x0=0,W=C.states.map(function(s){return s.w}),skipRe=new RegExp(C.skip.keyRe);
var root=d.createElement('div');root.id='lf';var z=d.createElement('div');z.id='lf-z';var fl=d.createElement('div');fl.id='lf-f';fl.hidden=true;var bt=d.createElement('button');bt.id='lf-b';bt.title=C.btn.t;bd.append(root,fl,z,bt);
var T=d.querySelector(C.zAbove),tz=T?parseInt(getComputedStyle(T).zIndex,10)||0:0;bd.style.setProperty('--lf-z',Math.max(42,tz+1));
function mob(){return w.innerWidth<C.bp}
function ic(k){var s=R.get(C.icon);return s?s.get({k:k}):''}
function ri(r){return ic(C.ico[r.key]||r.grp||r.key)}
function all(){return R.list().filter(function(r){return C.skip.sc.indexOf(r.sc)<0&&C.skip.keys.indexOf(r.key)<0&&!skipRe.test(r.key)})}
function pins(){var s=w.st.lf;return s&&s.pins||C.pins}
function savePins(a){var s=w.st.lf=w.st.lf||{};if(JSON.stringify(a)===JSON.stringify(C.pins))delete s.pins;else s.pins=a;if(!Object.keys(s).length)delete w.st.lf;w.persist&&w.persist()}
function inSec(sec,r){var m=sec.match;return!!m&&((m.sc&&m.sc.indexOf(r.sc)>-1)||(m.grp&&m.grp.indexOf(r.grp)>-1))}
function sec(id){return C.secs.filter(function(s){return s.id===id})[0]}
function rows(s){if(s.pin)return pins().map(function(k){return R.get(k)}).filter(Boolean);var a=all();
if(s.id==='misc')return a.filter(function(r){return!C.secs.some(function(x){return x.id!=='misc'&&inSec(x,r)})});
a=a.filter(function(r){return inSec(s,r)});var o=s.ord&&R.get(s.ord),ks=o&&o.get?o.get():[];
return a.map(function(r,i){var j=ks.indexOf(r.key);return[j<0?ks.length+i:j,r]}).sort(function(p,q){return p[0]-q[0]}).map(function(p){return p[1]})}
function rh(r,s,i,n){var sw=r.ty==='toggle'&&r.get?'<i class="sw'+(r.get()?' on':'')+'"></i>':'';var o=s.ord&&R.get(s.ord);
var gr=o?'<b class=gr data-grab="'+s.id+'" title="'+C.ui.grab+'">'+ic('grip')+'</b>':'';
return'<div class=r data-k="'+r.key+'" title="'+(r.title||r.key)+'">'+gr+ri(r)+'<span>'+(r.title||r.key)+'</span>'+sw+'</div>'}
function pick(){var p=pins();return all().map(function(r){return'<div class=r data-pin="'+r.key+'">'+ri(r)+'<span>'+(r.title||r.key)+'</span><i class="sw'+(p.indexOf(r.key)>-1?' on':'')+'"></i></div>'}).join('')}
function body(s){if(s.pick)return pick();var a=rows(s);return a.map(function(r,i){return rh(r,s,i,a.length)}).join('')}
function drawRail(){var h='';C.secs.forEach(function(s){if(s.pin){rows(s).forEach(function(r){h+='<div class=r data-k="'+r.key+'" title="'+(r.title||r.key)+'">'+ri(r)+'</div>'})}else if(s.pick||rows(s).length)h+='<div class=r data-s="'+s.id+'" title="'+s.t+'">'+ic(s.ic)+'</div>'});root.innerHTML=h}
function drawFull(){var h='';C.secs.forEach(function(s){if(!s.pick&&!rows(s).length)return;
if(s.fold)h+='<div class="s'+(open[s.id]?' on':'')+'" data-s="'+s.id+'">'+ic('chev')+ic(s.ic)+'<span>'+s.t+'</span></div>'+(open[s.id]?'<div class=sb>'+body(s)+'</div>':'');
else h+='<div class=g>'+s.t+'</div>'+body(s)});root.innerHTML=h}
function drawFly(){if(!fly||S!==1){fl.hidden=true;return}var s=sec(fly);fl.innerHTML='<div class=g>'+s.t+'</div>'+body(s);fl.hidden=false}
function draw(){S===1?drawRail():S>1?drawFull():0;drawFly()}
function bi(){bt.innerHTML=ic(C.btn.ic)||'▯'}bi();
function go(n){S=Math.max(0,Math.min(W.length-1,n|0));fly=null;bd.dataset.lf=S;bd.style.setProperty('--lw',W[S]+'px');draw()}
z.onpointerdown=function(e){drag=0;x0=e.clientX;z.setPointerCapture(e.pointerId)};
z.onpointermove=function(e){if(!e.buttons||mob())return;if(Math.abs(e.clientX-x0)>3)drag=1;if(drag){root.style.transition='none';bd.style.setProperty('--lw',Math.max(0,Math.min(W[W.length-1],e.clientX))+'px')}};
z.onpointerup=function(e){root.style.transition='';if(drag){var x=e.clientX;go(x<C.snap[0]?0:x<C.snap[1]?1:2);setTimeout(function(){drag=0},0)}};
z.onclick=function(){if(!drag)go(S?0:C.btn.edge)};
bt.onclick=function(){go(S?0:C.btn.open)};
function down(e){var t=e.target;if(S&&!root.contains(t)&&!fl.contains(t)&&t!==z&&t!==bt&&!bt.contains(t))go(0);else if(fly&&!fl.contains(t)&&!root.contains(t)){fly=null;drawFly()}}
d.addEventListener('pointerdown',down,true);
function grab(e,h){if(e.button>0)return;e.preventDefault();e.stopPropagation();var row=h.closest('.r'),box=row.parentElement,s=sec(h.dataset.grab);row.setAttribute('aria-grabbed','true');
function mv(ev){var nx=null,sb=[].filter.call(box.querySelectorAll('.r[data-k]'),function(n){return n!==row});for(var i=0;i<sb.length;i++){var q=sb[i].getBoundingClientRect();if(ev.clientY<q.top+q.height/2){nx=sb[i];break}}row.nextSibling!==nx&&box.insertBefore(row,nx)}
function up(){d.removeEventListener('pointermove',mv,true);d.removeEventListener('pointerup',up,true);d.removeEventListener('pointercancel',up,true);row.removeAttribute('aria-grabbed');var o=R.get(s.ord);o&&o.set&&o.set([].map.call(box.querySelectorAll('.r[data-k]'),function(n){return n.dataset.k}));draw()}
d.addEventListener('pointermove',mv,true);d.addEventListener('pointerup',up,true);d.addEventListener('pointercancel',up,true)}
function gdown(e){var h=e.target.closest('[data-grab]');h&&grab(e,h)}
function click(e){var t=e.target;var p=t.closest('[data-pin]');if(p){var a=pins().slice(),k=p.dataset.pin,i=a.indexOf(k);i<0?a.push(k):a.splice(i,1);savePins(a);draw();return}
var s=t.closest('[data-s]');if(s){var id=s.dataset.s;if(S>1)open[id]=!open[id];else{fly=fly===id?null:id;if(!mob())fl.style.top=Math.max(0,s.getBoundingClientRect().top-6)+'px'}draw();return}
var r=t.closest('[data-k]');if(r){var o=R.get(r.dataset.k);o&&o.action();draw()}}
root.onclick=click;fl.onclick=click;root.onpointerdown=gdown;fl.onpointerdown=gdown;
var un=B&&B.on&&B.on('reg:change',function(){bi();draw()});
var FN={next:function(){go((S+1)%W.length)},add:function(){open['+']=true;go(2)}};
C.rows.forEach(function(x){var y=Object.assign({own:C.own,get:function(){return S},set:go,action:FN[x.fn]},x);delete y.fn;R.reg(y)});
go(0);
w.__cdLftOff=function(){R.unregOwn&&R.unregOwn(C.own);un&&un();d.removeEventListener('pointerdown',down,true);root.remove();fl.remove();z.remove();bt.remove();bd.style.removeProperty('--lw');bd.style.removeProperty('--lf-z');delete bd.dataset.lf;delete w.__cdLftOff}}();
