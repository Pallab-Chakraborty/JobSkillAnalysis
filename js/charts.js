function drawRadar(data){
  if(!data||!data.length)return;
  const canvas=document.getElementById('radarCanvas'),ctx=canvas.getContext('2d');
  const dark=document.documentElement.getAttribute('data-theme')==='dark';
  ctx.clearRect(0,0,240,240);
  const cx=120,cy=120,r=85,n=data.length,as=(Math.PI*2)/n;
  [.25,.5,.75,1].forEach(f=>{ctx.beginPath();data.forEach((_,i)=>{const a=-Math.PI/2+i*as,x=cx+Math.cos(a)*r*f,y=cy+Math.sin(a)*r*f;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);});ctx.closePath();ctx.strokeStyle=dark?'rgba(56,189,248,0.1)':'rgba(37,99,235,0.1)';ctx.lineWidth=1;ctx.stroke();});
  data.forEach((_,i)=>{const a=-Math.PI/2+i*as;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.strokeStyle=dark?'rgba(56,189,248,0.1)':'rgba(37,99,235,0.1)';ctx.lineWidth=1;ctx.stroke();});
  ctx.beginPath();data.forEach((d,i)=>{const a=-Math.PI/2+i*as,v=(d.required/100)*r;i===0?ctx.moveTo(cx+Math.cos(a)*v,cy+Math.sin(a)*v):ctx.lineTo(cx+Math.cos(a)*v,cy+Math.sin(a)*v);});ctx.closePath();ctx.fillStyle=dark?'rgba(52,211,153,.08)':'rgba(5,150,105,.07)';ctx.fill();ctx.strokeStyle=dark?'rgba(52,211,153,.5)':'rgba(5,150,105,.6)';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();data.forEach((d,i)=>{const a=-Math.PI/2+i*as,v=(d.have/100)*r;i===0?ctx.moveTo(cx+Math.cos(a)*v,cy+Math.sin(a)*v):ctx.lineTo(cx+Math.cos(a)*v,cy+Math.sin(a)*v);});ctx.closePath();ctx.fillStyle=dark?'rgba(56,189,248,.15)':'rgba(37,99,235,.1)';ctx.fill();ctx.strokeStyle=dark?'#38bdf8':'#1d6fdb';ctx.lineWidth=2;ctx.stroke();
  data.forEach((d,i)=>{const a=-Math.PI/2+i*as,v=(d.have/100)*r,x=cx+Math.cos(a)*v,y=cy+Math.sin(a)*v;ctx.beginPath();ctx.arc(x,y,3.5,0,Math.PI*2);ctx.fillStyle=dark?'#38bdf8':'#1d6fdb';ctx.fill();const lx=cx+Math.cos(a)*(r+18),ly=cy+Math.sin(a)*(r+18);ctx.font='bold 9px JetBrains Mono,monospace';ctx.fillStyle=dark?'rgba(226,234,248,.7)':'rgba(15,23,42,.6)';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(d.axis,lx,ly);});
}

function renderSalary(data,elId){
  if(!data)return;
  const el=document.getElementById(elId);if(!el)return;
  const fmt=n=>'$'+Math.round(n/1000)+'k',max=data.target.max;
  const rows=[{lbl:'Your Current Potential',d:data.current,col:'#a78bfa'},{lbl:'Target Role Range',d:data.target,col:'#34d399'}];
  el.innerHTML=rows.map(row=>{const minP=(row.d.min/max*100).toFixed(1),maxP=(row.d.max/max*100).toFixed(1),midP=(row.d.mid/max*100).toFixed(1);return`<div class="sb-row"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span style="font-size:12px;font-weight:700">${row.lbl}</span><span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:${row.col}">${fmt(row.d.mid)} avg</span></div><div style="position:relative;height:14px;background:var(--border);border-radius:7px;overflow:hidden;margin-bottom:4px"><div style="position:absolute;left:${minP}%;width:${maxP-minP}%;height:100%;background:${row.col};opacity:.25;border-radius:7px"></div><div class="sb-bar-fill" data-pct="${midP}" style="position:absolute;left:0;width:0;height:100%;background:linear-gradient(90deg,${row.col}44,${row.col});border-radius:7px;transition:width 1.5s .3s"></div></div><div class="sb-vals"><span>${fmt(row.d.min)}</span><span style="color:${row.col};font-weight:700">${fmt(row.d.mid)}</span><span>${fmt(row.d.max)}</span></div></div>`;}).join('<div style="height:1px;background:var(--border);margin:14px 0"></div>');
  setTimeout(()=>document.querySelectorAll('#'+elId+' .sb-bar-fill').forEach(b=>{b.style.width=b.dataset.pct+'%';}),300);
  const up=Math.round(((data.target.mid-data.current.mid)/data.current.mid)*100);
  el.innerHTML+=`<div style="margin-top:14px;padding:12px 14px;background:rgba(52,211,153,.07);border:1px solid rgba(52,211,153,.18);border-radius:9px;display:flex;align-items:center;gap:8px"><span style="font-size:18px">📈</span><div><div style="font-size:12px;font-weight:700;color:var(--green)">+${up}% salary upside</div><div style="font-size:11px;color:var(--txt2)">Potential increase by closing these gaps</div></div></div>`;
}

