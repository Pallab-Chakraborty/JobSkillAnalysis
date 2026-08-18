let selectedRole='', selectedLevel='Mid-level (2-5 yrs)', uploadedText='', analysisData=null;

// ─── CANVAS ────────────────────────────────────────────────────────────
(function(){
  const c=document.getElementById('canvas-bg'),ctx=c.getContext('2d');
  let W,H,nodes=[];
  function resize(){W=c.width=innerWidth;H=c.height=innerHeight;}
  resize();addEventListener('resize',resize);
  class N{constructor(){this.x=Math.random()*W;this.y=Math.random()*H;this.vx=(Math.random()-.5)*.25;this.vy=(Math.random()-.5)*.25;this.r=Math.random()*1.5+.5;}update(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>W)this.vx*=-1;if(this.y<0||this.y>H)this.vy*=-1;}draw(){ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fillStyle='rgba(56,189,248,.6)';ctx.fill();}}
  for(let i=0;i<60;i++)nodes.push(new N());
  (function draw(){ctx.clearRect(0,0,W,H);nodes.forEach((n,i)=>{n.update();n.draw();nodes.slice(i+1).forEach(m=>{const d=Math.hypot(n.x-m.x,n.y-m.y);if(d<120){ctx.beginPath();ctx.moveTo(n.x,n.y);ctx.lineTo(m.x,m.y);ctx.strokeStyle=`rgba(56,189,248,${.12*(1-d/120)})`;ctx.lineWidth=.5;ctx.stroke();}});});requestAnimationFrame(draw);})();
})();

// ─── TICKER ────────────────────────────────────────────────────────────
(function(){
  const items=[{l:'ML ENGINEER ROLES',v:'+14,230',c:'tup'},{l:'AVG SALARY (ML)',v:'$142k',c:'tup'},{l:'PYTHON DEMAND',v:'▲ 94%',c:'tup'},{l:'DEVOPS OPENINGS',v:'+8,104',c:'tup'},{l:'REACT DEMAND',v:'▲ 87%',c:'tup'},{l:'CYBERSEC ROLES',v:'+22,900',c:'tup'},{l:'TIME-TO-HIRE',v:'38 days',c:'tdn'},{l:'SQL DEMAND',v:'▲ 82%',c:'tup'},{l:'CLOUD CERT ROI',v:'+28% salary',c:'tup'},{l:'DS OPENINGS',v:'+11,400',c:'tup'},{l:'K8s DEMAND',v:'▲ 91%',c:'tup'},{l:'AVG SALARY (DS)',v:'$128k',c:'tup'},{l:'RUST DEMAND',v:'▲ 73%',c:'tup'},{l:'FULLSTACK ROLES',v:'+19,500',c:'tup'}];
  const inner=document.getElementById('tickerInner');
  const mk=d=>`<div class="ticker-item"><span style="color:var(--txt2);font-weight:700">${d.l}</span><span class="${d.c}">${d.v}</span></div>`;
  inner.innerHTML=[...items,...items].map(mk).join('');
})();

function toggleTheme(){const h=document.documentElement,next=h.getAttribute('data-theme')==='dark'?'light':'dark';h.setAttribute('data-theme',next);document.getElementById('togglePip').textContent=next==='dark'?'☀️':'🌙';if(analysisData)drawRadar(analysisData.radarData);}

document.querySelectorAll('[data-count]').forEach(el=>{const t=+el.dataset.count,s=el.textContent.replace(/[0-9]/g,'');let c=0;const i=setInterval(()=>{c=Math.min(c+Math.ceil(t/40),t);el.textContent=c+s;if(c>=t)clearInterval(i);},35);});

function pickRole(el){document.querySelectorAll('.role-card').forEach(c=>c.classList.remove('active'));el.classList.add('active');selectedRole=el.dataset.role;}
function pickLevel(el){document.querySelectorAll('.lvl-btn').forEach(b=>b.classList.remove('active'));el.classList.add('active');selectedLevel=el.dataset.val;}
function switchITab(t){document.querySelectorAll('.itab,.ipanel').forEach(e=>e.classList.remove('active'));document.getElementById('itab-'+t).classList.add('active');document.getElementById('ip-'+t).classList.add('active');}

function loadSamp(key,role){const t=SAMPLES[key]||'';document.getElementById('resumeText').value=t;uploadedText=t;updateChar();switchITab('paste');document.querySelectorAll('.role-card').forEach(c=>c.classList.toggle('active',c.dataset.role===role));selectedRole=role;document.querySelectorAll('.sample-pill').forEach(p=>p.classList.remove('active'));event.target.closest('.sample-pill').classList.add('active');document.getElementById('analyzeBtn').classList.add('ready-pulse');}
function showErr(m){const b=document.getElementById('errBox');b.innerHTML='<span>⚠️</span><span>'+m+'</span>';b.classList.add('show');}
function hideErr(){document.getElementById('errBox').classList.remove('show');}
function setStep(n){[1,2,3].forEach(i=>{const e=document.getElementById('hs'+i);e.classList.remove('active','done');if(i<n)e.classList.add('done');if(i===n)e.classList.add('active');});}

let stepInt=null,stepIdx=0;
const stepInfo=[{ico:'🔍',t:'Reading Your Resume',s:'Parsing skills and experience...'},{ico:'🌐',t:'Market Intelligence',s:'Querying live job market data...'},{ico:'⚠️',t:'Identifying Deal-Breakers',s:'Pinpointing the gaps that block hiring...'},{ico:'💰',t:'Salary Benchmarking',s:'Calculating compensation potential...'},{ico:'🛠️',t:'Building Project Briefs',s:'Generating production-grade portfolio specs...'},{ico:'⚡',t:'Scoring Readiness',s:'Calibrating your final analysis...'}];
const funFacts=['The average job posting requires 7 unique skills','Candidates with GitHub portfolios get 3× more interviews','One certification increases salary offers by ~12% on average','Companies hire 40% faster when skills match > 80%','78% of tech recruiters check GitHub profiles actively','System design is the #1 rejection reason in senior rounds'];

function startLoad(){stepIdx=0;for(let i=0;i<6;i++){const e=document.getElementById('ls'+i);e.classList.remove('active','done');}document.getElementById('ls0').classList.add('active');updateLoadUI(0);document.getElementById('loadProg').style.width='0%';let fi=0;document.getElementById('loadFun').textContent='💡 '+funFacts[fi];stepInt=setInterval(()=>{if(stepIdx<5){document.getElementById('ls'+stepIdx).classList.remove('active');document.getElementById('ls'+stepIdx).classList.add('done');stepIdx++;document.getElementById('ls'+stepIdx).classList.add('active');updateLoadUI(stepIdx);document.getElementById('loadProg').style.width=((stepIdx+1)/6*100)+'%';fi=(fi+1)%funFacts.length;document.getElementById('loadFun').textContent='💡 '+funFacts[fi];}},1600);}
function updateLoadUI(i){const s=stepInfo[i];document.getElementById('scanDot').textContent=s.ico;document.getElementById('loadTitle').textContent=s.t;document.getElementById('loadSub').textContent=s.s;}
function stopLoad(){clearInterval(stepInt);for(let i=0;i<6;i++){const e=document.getElementById('ls'+i);e.classList.remove('active');e.classList.add('done');}document.getElementById('loadProg').style.width='100%';}
function switchTab(n,b){document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));document.getElementById('panel-'+n).classList.add('active');b.classList.add('active');}
function resetApp(){['results','loadState'].forEach(id=>{const e=document.getElementById(id);e.classList.remove('visible','active');e.style.display='none';});document.getElementById('inputSection').style.display='block';const btn=document.getElementById('analyzeBtn');btn.disabled=false;btn.classList.remove('ready-pulse');document.getElementById('filePreview').classList.remove('show');document.getElementById('uploadZone').classList.remove('has-file','processing');document.getElementById('uzIconWrap').textContent='📄';document.getElementById('uzTitle').textContent='Drop your resume here, or click to browse';document.getElementById('uzSub').textContent='Supports PDF, DOCX, TXT — text is extracted locally';uploadedText='';analysisData=null;hideErr();setStep(1);window.scrollTo({top:0,behavior:'smooth'});}

function filterCourses(p,b){document.querySelectorAll('.filter-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.course-card').forEach(c=>c.style.display=(p==='ALL'||c.dataset.priority===p)?'':'none');}
function fireConfetti(s){if(s<55)return;const w=document.getElementById('confetti-wrap'),cols=['#38bdf8','#34d399','#fbbf24','#a78bfa','#f472b6','#f87171'];for(let i=0;i<50;i++){const el=document.createElement('div');el.className='cp';const sz=6+Math.random()*8;el.style.cssText=`left:${Math.random()*100}vw;top:${Math.random()*20+10}vh;width:${sz}px;height:${sz}px;background:${cols[Math.floor(Math.random()*cols.length)]};border-radius:${Math.random()>.5?'50%':'2px'};animation-delay:${Math.random()*.8}s;animation-duration:${1.6+Math.random()*.8}s`;w.appendChild(el);}setTimeout(()=>w.innerHTML='',3500);}
function animateCount(el,t,s='',d=1400){let t0=null;(function step(ts){if(!t0)t0=ts;const p=Math.min((ts-t0)/d,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(t*e)+s;if(p<1)requestAnimationFrame(step);})();}
function togglePhase(i){const el=document.getElementById('rmp'+i),was=el.classList.contains('expanded');document.querySelectorAll('.rm-phase').forEach(p=>p.classList.remove('expanded'));if(!was)el.classList.add('expanded');}
