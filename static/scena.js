(window.__m||{then:f=>f()}).then(()=>{const $=s=>document.querySelector(s),st=$('#st'),cv=$('#c'),road=$('#road'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,Q=new URLSearchParams(location.search);
const gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:Q.has('snap')});if(!gl){st.classList.add('nogl');road.style.height='100vh';$('.sl').classList.add('on');return}
cv.addEventListener('webglcontextlost',()=>{st.classList.remove('ok');st.classList.add('nogl','lost')});
if(st.classList.contains('one'))requestAnimationFrame(()=>$('.sl').classList.add('on'));
const FF=Q.get('f')||getComputedStyle(st).getPropertyValue('--wf').replace(/["']/g,'').trim(),FW=Q.get('w')||getComputedStyle(st).getPropertyValue('--ww').trim();
const VS='attribute vec2 p;uniform vec4 r;varying vec2 u,s;void main(){u=p;vec2 q=r.xy+p*r.zw;s=q;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0,1);}';
const FS=`precision highp float;varying vec2 u,s;uniform sampler2D t,dm;uniform vec4 crop;uniform vec2 mo,fire;uniform vec3 fc;uniform float kind,T,ng,al,asp,dl,zh,fog,sc,vpy;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.03+7.)*.27+n(p*4.1+3.)*.15+n(p*8.3)*.08;}
vec3 nt(vec3 c,vec2 q){float l=dot(c,vec3(.3,.59,.11));vec3 k=mix(vec3(l),c,.45)*vec3(.12,.20,.36);vec2 e=(q-fire)*vec2(1.,.75);float d=dot(e,e);k+=c*vec3(1.7,.72,.22)*(exp(-d*900.)*1.5+exp(-d*130.)*.5)*(.88+.12*sin(T*9.)*sin(T*5.7));return k;}
void main(){
if(kind>1.5&&kind<2.5){float a=fb(vec2(s.x*asp*1.5+T*.03,s.y*3.+T*.008)+sc);a=clamp(al*1.9*smoothstep(1.05-al*1.05,1.5-al*1.05,a+.35),0.,1.);float q2=fb(vec2(s.x*asp*2.4-T*.04,s.y*4.2+T*.015)+sc*1.7);gl_FragColor=vec4(min(fc*(.72+.52*q2),1.)*a,a);return;}
if(kind>2.5&&kind<3.5){vec4 c=texture2D(t,u);float a=c.a*al;gl_FragColor=vec4(mix(vec3(1.,.985,.95),vec3(.80,.84,.95),ng*.55)*a,a);return;}
if(kind>3.5){vec2 z=u;z.x+=(n(vec2(u.x*5.,u.y*6.+T*2.6))-.5)*.16*(1.-u.y);z.y+=(n(vec2(u.x*7.+4.,T*2.2))-.5)*.10*(1.-u.y);vec3 e=max(texture2D(t,z).rgb-.12,0.)*1.5;float b=smoothstep(0.,.25,u.x)*smoothstep(1.,.75,u.x)*smoothstep(0.,.16,u.y)*smoothstep(1.,.78,u.y);gl_FragColor=vec4(e*b*al,0.);return;}
vec2 vp=vec2(crop.x+crop.z*.5,crop.y+crop.w*vpy);vec2 q=crop.xy+s*crop.zw;vec3 d=texture2D(dm,q).rgb;
for(int i=0;i<3;i++){vec2 b=crop.xy+s*crop.zw;b=vp+(b-vp)/(1.+dl*(.12+d.r*1.35));b+=mo*(d.r-.12)*vec2(.020,.012);q=b;d=texture2D(dm,clamp(q,.002,.998)).rgb;}
q=clamp(q,.001,.999);vec2 b=q;
if(kind<.5){float w=d.g;float deep=smoothstep(.40,.85,q.y);vec2 f=vec2(n(vec2(q.x*70.+T*.45,q.y*230.-T*.8)),n(vec2(q.x*90.-T*.35,q.y*300.+T*.6)))-.5;q+=f*w*vec2(.0022,.0030)*(.5+deep);}
vec4 c=vec4(0);if(kind<.5)c=vec4(texture2D(t,q).rgb,1.);else{if(q.y>=zh)discard;c=texture2D(t,vec2(q.x,q.y/zh));}
if(kind<.5){float g=pow(n(vec2(b.x*260.+T*.7,b.y*760.-T*1.1)),9.)*d.g;c.rgb+=g*.34*(1.-ng);}
vec3 k=c.rgb;if(ng>.001){vec3 m=nt(k,b);if(kind<.5){float sk=1.-d.b;m=mix(m,mix(vec3(.13,.20,.38),vec3(.015,.03,.10),smoothstep(.30,.0,b.y)),sk*.93);float z=pow(h(floor(b*vec2(1100.,820.))),700.);m+=z*sk*(.6+.4*sin(T*2.+b.x*400.));
 float co=exp(-pow((b.x-fire.x)*55.,2.))*smoothstep(.0,.03,b.y-fire.y)*exp(-(b.y-fire.y)*11.);m+=d.g*vec3(1.3,.55,.14)*co*(.35+1.1*n(vec2(b.x*300.,b.y*700.+T*3.)));}k=mix(k,m,ng);}
k=mix(k,fc,fog*(1.-d.r*.8));float v=1.-.30*pow(length((s-.5)*vec2(1.,.9))*1.25,3.);k*=v;float a=c.a*al;gl_FragColor=vec4(k*a,a);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();
gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const U={};['r','t','dm','crop','mo','fire','fc','kind','T','ng','al','asp','dl','zh','fog','sc','vpy'].forEach(k=>U[k]=gl.getUniformLocation(P,k));gl.uniform1i(U.t,0);gl.uniform1i(U.dm,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const X={},tex=s=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return{t,w:s.width,h:s.height}};
const IM=window.SC.im,MIR=window.SC.w,N=MIR.length;const load=n=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{X[n]=tex(i);r()};i.onerror=j;i.src=IM+n+'.webp'});
// слово: картинка ровно по буквам, низ картинки = линия шрифта
const word=(n,s)=>{s=[...s].join('\u200c');const c=document.createElement('canvas'),g=c.getContext('2d'),F=`${FW} 400px "${FF}"`;g.font=F;try{g.letterSpacing='-6px'}catch(e){}let m=g.measureText(s);const k=2300/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),cap=g.measureText('Т').actualBoundingBoxAscent;c.width=2300;c.height=Math.ceil((m.actualBoundingBoxAscent+4)*k);g.font=`${FW} ${400*k}px "${FF}"`;try{g.letterSpacing=-6*k+'px'}catch(e){}m=g.measureText(s);g.fillStyle='#fff';g.fillText(s,m.actualBoundingBoxLeft,c.height-2);X[n]=tex(c);X[n].cap=cap*k/2300};
const big=matchMedia('(min-aspect-ratio:1/1)');let mob=!big.matches,W=1,H=1,asp=1;
// всё в долях снимка: линия слова, центр, предельная ширина, высота переднего слоя
const PL=()=>MIR.map(m=>({...m.d,...(mob?m.m:0),sfx:mob?'m':'',n:m.id,fog:m.fog,night:m.f&&(mob?m.fm:m.f)}));
let pl=PL();const size=()=>{const d=Math.min(devicePixelRatio||1,mob?2:1.6);W=st.clientWidth;H=st.clientHeight;cv.width=W*d;cv.height=H*d;gl.viewport(0,0,cv.width,cv.height);asp=W/H};
let mx=0,my=0,cx=0,cy=0,p=0,cp=0,ng=0,tn=0,T=0;const S=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
// окно на снимок: заполняет экран, прижато к верху, запас 4% на движение
const crop=(o,fx)=>{const m=1.045;let w,h;if(asp>o.d){w=1/m;h=w*o.d/asp}else{h=1/m;w=h*asp/o.d}return[Math.min(1-w-.01,Math.max(.01,fx-w/2)),Math.min(1-h-.008,(o.oy||0)+(mob?.012:.016+Math.min(.034,Math.max(0,(asp-1.86)*.15)))),w,h]};
const quad=(x,y,w,h)=>gl.uniform4f(U.r,x,y,w,h);const go=k=>{gl.uniform1f(U.kind,k);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};const bind=(u,n)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,X[n].t)};
let C=[0,0,1,1],DL=0,VY=.4;const at=(ix,iy,d)=>{const vx=C[0]+C[2]*.5,vy=C[1]+C[3]*VY,z=1+DL*(.12+d*1.35);let x=vx+(ix-cx*(d-.12)*.020-vx)*z,y=vy+(iy-cy*(d-.12)*.012-vy)*z;return[(x-C[0])/C[2]*W,(y-C[1])/C[3]*H]};
function place(o,name,wn,dl,al,fog){C=crop(o,o.cx);DL=dl;VY=o.vy;gl.uniform4f(U.crop,...C);gl.uniform1f(U.dl,dl);gl.uniform1f(U.vpy,VY);gl.uniform1f(U.zh,o.z);gl.uniform1f(U.fog,fog);gl.uniform1f(U.al,1);bind(1,name+'-'+o.sfx+'d');bind(0,name+(o.sfx?'-'+o.sfx:''));quad(0,0,1,1);go(0);
// слово над хребтом
const t=X[wn],by=at(o.cx,o.base,.12)[1],top=mob?96:Math.max(74,H*.10),iw=W/C[2];let w=Math.min(iw*o.mw,W*(mob?.90:.90),(by-top)/t.cap),z=1+dl*.10;w*=z;const wh=w*t.h/t.w,wx=(mob?.5*W:at(o.wx||o.cx,.2,.12)[0])-w/2+cx*W*.004;bind(0,wn);gl.uniform1f(U.al,al);quad(wx/W,(by-wh+wh*.015)/H,w/W,wh/H);go(3);gl.uniform1f(U.al,1);
bind(0,name+'-'+o.sfx+'z');quad(0,0,1,1);go(1)}
const F=[],SETS=MIR.map((m,w)=>m.finds.map(f=>{f.k=(st.dataset.i||'').split(',')[w]+':'+f.w;F.push(f);return F.length-1}));const fe=F.map((f,i)=>{const b=document.createElement('button');b.className='fd';b.setAttribute('aria-label','Находка: '+f.t);b.setAttribute('aria-expanded','false');const t=document.createElement('div');t.className='nt';t.innerHTML=`<img alt="" loading=lazy src="${IM}f/${f.i}.webp"><div><b lang=${f.l||'en'}>${f.w}</b><i>${f.t}</i><span>${f.s}</span></div>`;st.append(b,t);b.onclick=()=>open(i);t.onclick=()=>open(i);return{b,t}});
let cur=-1;const got=new Set;
// открытые находки помнит браузер: одни и те же на общей странице каникул и на странице тура
const mem=()=>{try{return JSON.parse(localStorage.nahodki||'[]')}catch(e){return[]}},mark=i=>{got.add(i);fe[i].b.classList.add('got');fe[i].b.setAttribute('aria-label','Находка открыта: '+F[i].t);$('#bn')&&($('#bn').textContent=got.size)},rec=()=>{const m=mem();F.forEach((f,i)=>m.includes(f.k)&&mark(i))};rec();addEventListener('pageshow',e=>e.persisted&&rec());
function shut(){if(cur<0)return;fe[cur].t.classList.remove('on');fe[cur].b.setAttribute('aria-expanded','false');cur=-1;st.classList.remove('see')}
function open(i){const same=cur==i;shut();if(F[i].night&&!same)tn=1;st.classList.toggle('ngt',tn>0);if(same)return;cur=i;fe[i].t.classList.add('on');fe[i].b.setAttribute('aria-expanded','true');st.classList.add('see');mark(i);try{const m=mem();if(!m.includes(F[i].k)){m.push(F[i].k);localStorage.nahodki=JSON.stringify(m)}}catch(e){}if(window.speechSynthesis&&!Q.has('snap')){window.tiho&&tiho();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(F[i].w);u.lang=F[i].l=='zh'?'zh-CN':'en-GB';u.rate=.8;speechSynthesis.speak(u)}}
const DAY=$('#day');if(DAY)DAY.onclick=()=>{tn=0;st.classList.remove('ngt');if(cur>=0&&F[cur].night)shut()};addEventListener('keydown',e=>e.key=='Escape'&&shut());
// раскладка находок: все точки в кадре, мимо текста, счётчика и друг друга; считается один раз на размер экрана
let lk='',lo=[];const lay=w=>{const e=SL[w]||SL[0],R=[];const rc=(q,a,b)=>q&&q.offsetWidth&&R.push([q.offsetLeft-a,q.offsetTop-b,q.offsetLeft+q.offsetWidth+a,q.offsetTop+q.offsetHeight+b]);rc(e,30,34);rc($('.bag'),34,34);rc($('.rt'),20,30);const k=[w,W,H,R].join();if(k==lk)return lo;lk=k;
const sx=cx,sy=cy,sd=DL;cx=cy=DL=0;const l=42,r=W-42,u=mob?128:104,d=H-(mob?50:78),g=mob?58:84,P=SETS[w].map(n=>{const f=F[n],q=mob&&f.m?f.m:f.p;return at(q[0],q[1],f.z||.3)});cx=sx;cy=sy;DL=sd;
const Z=[];lo=P.map(([x,y])=>{const x0=Math.min(r,Math.max(l,x)),y0=Math.min(d,Math.max(u,y));let b=null,m=1e9;const t=(X,Y)=>{if(X<l||X>r||Y<u||Y>d||R.some(q=>X>q[0]&&X<q[2]&&Y>q[1]&&Y<q[3])||Z.some(q=>Math.hypot(q[0]-X,q[1]-Y)<g))return;const s=Math.hypot(X-x0,Y-y0);if(s<m){m=s;b=[X,Y]}};t(x0,y0);if(!b)for(let a=8;a<W&&m>a-8;a+=8)for(let n=0;n<32;n++)t(x0+a*Math.cos(n*Math.PI/16),y0+a*Math.sin(n*Math.PI/16));b=b||[x0,y0];Z.push(b);return[b[0]-x,b[1]-y]});return lo};
function put(i,x,y,on){const f=fe[i];f.b.style.transform=`translate(${x}px,${y}px)`;f.b.classList.toggle('on',on);f.b.tabIndex=on?0:-1;if(cur==i){if(!on){shut();return}const nw=f.t.offsetWidth,nh=f.t.offsetHeight;let nx=x+46,ny=y-nh*.5;if(nx+nw>W-W*.04)nx=x-nw-46;if(nx<20){nx=(W-nw)/2}ny=Math.max(mob?70:84,Math.min(H-nh-(mob?84:96),ny));f.t.style.transform=`translate(${nx}px,${ny}px)`;f.t.style.setProperty('--ox',x-nx+'px');f.t.style.setProperty('--oy',y-ny+'px')}}
const G=$('#gs'),dt=$('#dt');
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(st);function frame(now){if(!vis){frame.l=now;requestAnimationFrame(frame);return}const q=Math.min(.05,(now-(frame.l||now))/1000);frame.l=now;if(!calm)T+=q;const e=calm?1:1-Math.exp(-q*4);cx+=(mx-cx)*e;cy+=(my-cy)*e;cp+=(p-cp)*(calm?1:1-Math.exp(-q*7));ng+=(tn-ng)*(calm?1:1-Math.exp(-q*1.7));const a=cp*(N-1);let i=Math.min(N-1,Math.floor(a)),t=N>1?a-i:0;if(i==N-1)t=0;if((t>.3||pl[i].night==null)&&tn){tn=0;st.classList.remove('ngt')}
gl.uniform1f(U.T,T);gl.uniform1f(U.asp,asp);gl.uniform2f(U.mo,cx,cy);const c=t<.5?i:i+1,o=pl[c],rd=ready(c);let D,al,fg,dl;if(t<.5){D=S(.05,.5,t);dl=D*1.5;al=1-S(.22,.42,t);fg=S(.12,.46,t)*.75}else{D=1-S(.5,.95,t);dl=-D*.42;al=S(.62,.82,t);fg=D*.8}
const seen=t<.14?i:t>.82?i+1:-1;
if(rd){gl.uniform1f(U.ng,o.night?ng:0);const fr=o.night||[-9,-9];gl.uniform2f(U.fire,fr[0],fr[1]);gl.uniform3f(U.fc,...o.fog);place(o,o.n,'w'+c,dl,al,fg);
if(o.night&&ng>.02&&X.ogon){const fp=at(fr[0],fr[1],.24),fh=H*.115/C[3]*.62*(1+D);gl.blendFunc(gl.ONE,gl.ONE);bind(0,'ogon');gl.uniform1f(U.al,ng);quad((fp[0]-fh*.41)/W,(fp[1]-fh*.86)/H,fh*.82/W,fh/H);go(4);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(U.al,1)}}
SETS.forEach((q,w)=>q.forEach((k,n)=>{const f=F[k];if(w!=c||!rd){put(k,0,0,false);return}const xy=mob&&f.m?f.m:f.p;const z=at(xy[0],xy[1],f.z||.3),v=lay(w)[n];put(k,z[0]+v[0],z[1]+v[1],w==seen)}));
const wh=rd?S(.26,.48,t)*(1-S(.52,.76,t)):1;if(wh>.002){const A=MIR[i].veil,B=(MIR[i+1]||MIR[i]).veil,mm=[.96,.80,.66],m=S(.34,.50,t),m2=S(.48,.64,t);gl.uniform3f(U.fc,...[0,1,2].map(j=>{const x=A[j]+(mm[j]-A[j])*m;return x+(B[j]-x)*m2}));gl.uniform1f(U.al,wh);quad(0,0,1,1);gl.uniform1f(U.sc,23+a*2.2);go(2);gl.uniform1f(U.sc,61+a*4);go(2)}
SL.forEach((e,j)=>e.classList.toggle('on',N<2||(j==i&&t<.16)||(j==i+1&&t>.80)));GO.forEach((e,j)=>e.classList.toggle('on',(j==i&&t<.16)||(j==i+1&&t>.80)));
if(G){const rv=Math.min(1,cp)*100;G.style.width=rv+'%';dt.style.left=rv+'%';RT.forEach((q,j)=>q.classList.toggle('on',j==(t<.55?i:i+1)))}
want(c);requestAnimationFrame(frame)}
const SL=[...document.querySelectorAll('.sl')],GO=[...document.querySelectorAll('.gow a')],RT=[...document.querySelectorAll('.rt a[data-p]')];
const names=w=>{const s=mob?'-m':'',n=MIR[w].id;return[n+s,n+(s||'-')+'z',n+(s||'-')+'d']};
const ready=w=>names(w).every(n=>X[n]);const going=new Set;
// соседние места грузим заранее, дальние убираем из памяти видеокарты
let wc=-1;const want=c=>{if(c==wc)return;wc=c;st.dataset.p=MIR[c].id;if(N>1){st.style.setProperty('--bg',`url(${IM}${MIR[c].id}.webp)`);st.style.setProperty('--bgm',`url(${IM}${MIR[c].id}-m.webp)`)}[c,c+1,c-1].forEach(w=>{if(w<0||w>=N)return;names(w).forEach(n=>{if(X[n]||going.has(n))return;going.add(n);load(n).catch(()=>{}).finally(()=>going.delete(n))})});MIR.forEach((m,w)=>{if(Math.abs(w-c)<2)return;names(w).forEach(n=>{if(X[n]){gl.deleteTexture(X[n].t);delete X[n]}})})};
const sp=()=>{const rr=road.offsetHeight-innerHeight;p=N<2||rr<1?0:Math.min(1,Math.max(0,scrollY/(road.offsetHeight-innerHeight)))};addEventListener('scroll',sp,{passive:true});
const need=()=>{const a=p*(N-1);wc=-1;return Promise.all(names(Math.round(a)).filter(n=>!X[n]).map(load))};
addEventListener('resize',()=>{const m=!big.matches;if(m!=mob){mob=m;pl=PL();need().then(()=>{size();sp()})}size();sp()});
if(!calm&&matchMedia('(hover:hover)').matches)addEventListener('mousemove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2});
RT.forEach((q,j)=>q.onclick=e=>{e.preventDefault();scrollTo({top:j/(N-1)*(road.offsetHeight-innerHeight),behavior:calm?'auto':'smooth'})});
size();sp();cp=p;const LT=[...new Set(MIR.map(m=>m.word).join(''))].join('');Promise.all([need(),MIR.some(m=>m.f)?load('ogon'):0,document.fonts.load(`${FW} 100px "${FF}"`,LT)]).then(()=>{MIR.forEach((m,i)=>word('w'+i,m.word));st.classList.add('ok');requestAnimationFrame(frame);window.__ok=1}).catch(e=>{console.error(e);st.classList.add('nogl')})});
