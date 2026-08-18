function render(data){
  analysisData=data;
  const score=data.readinessScore||0;
  setTimeout(()=>document.getElementById('ringFill').style.strokeDashoffset=345-(score/100)*345,300);
  const sEl=document.getElementById('scoreBig');
  sEl.style.color=score>=70?'var(--green)':score>=45?'var(--amber)':'var(--rose)';
  setTimeout(()=>animateCount(sEl,score,'%'),300);
  document.getElementById('scoreGrade').textContent=score>=80?'EXCEPTIONAL':score>=65?'STRONG':score>=45?'DEVELOPING':'EARLY STAGE';
  document.getElementById('scoreTitle2').textContent=data.scoreTitle||'';

  // REJECTION BANNER
  const rejEl=document.getElementById('rejectionBanner');
  if(data.rejectionReasons&&data.rejectionReasons.length){
    rejEl.style.display='block';
    rejEl.innerHTML=`<div class="rb-head"><div class="rb-icon">⚠️</div><div class="rb-title">Why You'd Get Rejected Today</div><span class="rb-subtitle">Fix these first</span></div><div class="rb-items">${data.rejectionReasons.map((r,i)=>`<div class="rb-item"><span class="rb-num">#${i+1}</span><div class="rb-text">${r}</div></div>`).join('')}</div>`;
  } else { rejEl.style.display='none'; }

  // PEER
  const perc=data.peerPercentile||40;
  setTimeout(()=>document.getElementById('pbRing').style.strokeDashoffset=163-(perc/100)*163,400);
  animateCount(document.getElementById('pbNum'),perc,'th',1400);
  document.getElementById('pbTitle').textContent=`Top ${100-perc}% of Candidates`;
  document.getElementById('pbDesc').textContent=data.peerInsight||'';

  // SCORE STATS
  const hc=(data.skillsHave||[]).length,gc=(data.skillsMissing||[]).length;
  document.getElementById('tct-skills').textContent=hc+gc;
  const statsData=[{ico:'✅',val:hc,lbl:'Skills You Have',bar:hc/(hc+gc)*100,col:'var(--green)',delta:'+'+hc+' confirmed'},{ico:'⚠️',val:gc,lbl:'Critical Gaps',bar:gc/(hc+gc)*100,col:'var(--rose)',delta:gc+' to close'},{ico:'⏱️',val:data.estimatedTimeline||'?',lbl:'Est. Timeline',bar:60,col:'var(--amber)',delta:'To job-ready'},{ico:'💰',val:data.salaryRange?('$'+Math.round(data.salaryRange.target.mid/1000)+'k'):'—',lbl:'Target Salary',bar:80,col:'var(--cyan)',delta:'Avg at target role'}];
  document.getElementById('scoreStats').innerHTML=statsData.map(s=>`<div class="sstat"><div class="sstat-icon">${s.ico}</div><div class="sstat-val" style="color:${s.col}">${typeof s.val==='number'?'0':s.val}</div><div class="sstat-name">${s.lbl}</div><div class="sstat-bar"><div class="sstat-bar-fill" data-pct="${s.bar}" style="background:${s.col};width:0"></div></div><div class="sstat-delta" style="color:${s.col}">→ ${s.delta}</div></div>`).join('');
  setTimeout(()=>{document.querySelectorAll('.sstat-val').forEach((el,i)=>{if(typeof statsData[i].val==='number')animateCount(el,statsData[i].val,'');});document.querySelectorAll('.sstat-bar-fill').forEach(b=>b.style.width=b.dataset.pct+'%');},300);

  // OVERVIEW
  drawRadar(data.radarData||[]);
  renderSalary(data.salaryRange,'salaryCard');
  document.getElementById('insightsEl').innerHTML=(data.insights||[]).map((ins,i)=>`<div class="insight-item"><div class="ii-ico">${['💡','🎯','⚡','🔑','📌','🚀'][i%6]}</div><div class="ii-txt">${ins}</div></div>`).join('');

  // SKILLS
  const hCols=['#38bdf8','#34d399','#a78bfa','#fbbf24','#f472b6'];
  document.getElementById('skillsHaveGrid').innerHTML=(data.skillsHave||[]).map((s,i)=>{const col=hCols[i%hCols.length],pct=s.level||60;return`<div class="skill-card"><div class="sc-top"><div class="sc-name">${s.name||s}</div><span class="sc-badge sc-have">✓</span></div><div class="sc-bar"><div class="sc-bar-fill" data-pct="${pct}" style="background:${col};width:0"></div></div><div class="sc-meta"><span class="sc-tag">${pct}%</span>${s.trend?`<span class="sc-tag ${s.trend==='up'?'trend-up':s.trend==='down'?'trend-dn':'trend-flat'}">${s.trend==='up'?'↑':s.trend==='down'?'↓':'→'} demand</span>`:''}</div>${s.evidence?`<div class="sc-evidence">"${s.evidence}"</div>`:''}</div>`;}).join('');

  document.getElementById('gapsEl').innerHTML=(data.skillsMissing||[]).map(s=>{const db=s.isDealBreaker||s.demandPct>=85;return`<div class="gap-card${db?' deal-breaker':''}"><div class="gc-head"><div class="gc-name">${s.name||s}</div><div class="gc-badges">${db?`<span class="gc-badge gcb-db">⚠️ DEAL-BREAKER</span>`:`<span class="gc-badge gcb-nice">NICE-TO-HAVE</span>`}<span class="gc-badge gcb-int">🎤 ${s.interviewFreq||60}% interviews</span><span class="gc-badge gcb-hrs">⏱ ~${s.hoursToLearn||40}h</span><span class="gc-badge gcb-dem">📈 ${s.demandPct||70}%</span></div></div>${s.whyItMatters?`<div class="gc-why">${s.whyItMatters}</div>`:''}<div class="gc-stats"><div class="gcst"><div class="gcst-lbl">Market Demand</div><div class="gcst-val">${s.demandPct||70}%</div><div class="gcst-bar"><div class="gcst-fill" data-pct="${s.demandPct||70}" style="background:var(--cyan)"></div></div></div><div class="gcst"><div class="gcst-lbl">Interview Freq</div><div class="gcst-val">${s.interviewFreq||60}%</div><div class="gcst-bar"><div class="gcst-fill" data-pct="${s.interviewFreq||60}" style="background:var(--amber)"></div></div></div><div class="gcst"><div class="gcst-lbl">Hours to Learn</div><div class="gcst-val">${s.hoursToLearn||40}h</div></div><div class="gcst"><div class="gcst-lbl">Trend</div><div class="gcst-val ${(s.trend||'up')==='up'?'trend-up':s.trend==='down'?'trend-dn':'trend-flat'}">${(s.trend||'up')==='up'?'↑ Rising':s.trend==='down'?'↓ Falling':'→ Stable'}</div></div></div></div>`;}).join('');

  // ROADMAP
  document.getElementById('rmTimeline').textContent=data.estimatedTimeline||'';
  document.getElementById('roadmapEl').innerHTML=(data.roadmap||[]).map((p,i)=>{const skills=(p.skills||[]).map(s=>`<span class="rm-tag">${s}</span>`).join('');const weeks=(p.weeklyPlan||[]).map((w,j)=>`<div class="rm-week"><div class="rw-lbl">Week ${j+1}</div><div class="rw-txt">${w}</div></div>`).join('');return`<div class="rm-phase" id="rmp${i}"><div class="rm-dot" onclick="togglePhase(${i})">${i+1}</div><div class="rm-header" onclick="togglePhase(${i})"><span class="rm-title">${p.title}</span><span class="rm-dur">${p.duration}</span><span class="rm-expand-ico">▼</span></div><div class="rm-body"><div class="rm-skill-row">${skills}</div>${p.milestone?`<div class="rm-milestone"><span class="rm-milestone-lbl">Milestone</span><span>✅ ${p.milestone}</span></div>`:''}<div class="rm-desc">${p.description}</div>${weeks?`<div style="font-family:'JetBrains Mono',monospace;font-size:9px;color:var(--txt3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px">WEEKLY BREAKDOWN</div><div class="rm-weeks">${weeks}</div>`:''}</div></div>`;}).join('');
  setTimeout(()=>togglePhase(0),200);

  // COURSES
  const stars=n=>'★'.repeat(Math.min(5,Math.round(n||4.2)))+'☆'.repeat(5-Math.min(5,Math.round(n||4.2)));
  document.getElementById('coursesEl').innerHTML=(data.courses||[]).map((c,i)=>{const pc=c.priority==='HIGH'?'pri-h':c.priority==='MEDIUM'?'pri-m':'pri-l';return`<div class="course-card" data-priority="${c.priority}"><div class="cn">${String(i+1).padStart(2,'0')}</div><div><div class="course-name">${c.name}</div><div class="course-meta"><span class="cm">📍 ${c.platform}</span><span class="cm">⏱ ${c.duration}</span>${c.skill?`<span class="cm">🎯 ${c.skill}</span>`:''}<span class="course-stars">${stars(c.rating)}</span></div><div class="course-roi">→ ${c.roi||'High value'}</div></div><div class="course-pri ${pc}">${c.priority}</div></div>`;}).join('');

  // PROJECTS — production-grade
  const pIcons=['🤖','⚡','📊','🔐','🌐','📱','☁️','🎨'];
  document.getElementById('projectsEl').innerHTML=(data.projects||[]).map((p,i)=>{
    const diff=p.difficulty||3;
    const diffDots=[1,2,3,4,5].map(d=>`<div class="p-diff-dot ${d<=diff?'filled':''}"></div>`).join('');
    const ts=p.techStack||{};
    const tsBlocks=[{lbl:'⚡ Core Stack',items:ts.core||[]},{lbl:'☁️ Infra',items:ts.infra||[]},{lbl:'🔁 DevOps',items:ts.devops||[]},{lbl:'📡 Observability',items:ts.observability||[]}].filter(b=>b.items.length>0);
    const delPills=(p.deployment?.primary?[p.deployment.primary]:[]).concat(p.deployment?.ciCd?[p.deployment.ciCd]:[]);
    const sm=p.successMetrics||{};
    const smItems=[{lbl:'Performance',v:sm.performance},{lbl:'Scale',v:sm.scale},{lbl:'Reliability',v:sm.reliability},{lbl:'Business Impact',v:sm.businessImpact}].filter(x=>x.v);
    return`<div class="proj-card">
      <div class="proj-header">
        <div class="proj-header-top">
          <div class="p-ico">${pIcons[i%pIcons.length]}</div>
          <div style="flex:1;min-width:0">
            <div class="p-name">${p.name}</div>
            <div class="p-context">${p.roleContext||''}</div>
            <div class="p-diff">${diffDots}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;flex-shrink:0">
            <span class="prod-badge">🚀 PRODUCTION-GRADE</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:9px;padding:3px 10px;border-radius:100px;background:var(--bg3);border:1px solid var(--border);color:var(--txt3)">${p.timeEstimate||'2-4 weeks'}</span>
          </div>
        </div>
        <div class="p-problem">${p.problemStatement||p.description||''}</div>
      </div>
      <div class="proj-body">
        ${tsBlocks.length?`<div class="tech-stack-grid">${tsBlocks.map(b=>`<div class="tsg-block"><div class="tsg-label">${b.lbl}</div><div class="tsg-pills">${b.items.map(x=>`<span class="tsg-pill">${x}</span>`).join('')}</div></div>`).join('')}</div>`:''}
        <div class="proj-grid2">
          <div class="pd-block"><div class="pd-label">📦 What You'll Ship</div>${(p.deliverables||[]).map(d=>`<div class="pd-item">${d}</div>`).join('')}</div>
          <div class="pd-block"><div class="pd-label">⚡ Key Features</div>${(p.keyFeatures||[]).map(f=>`<div class="pd-item">${f}</div>`).join('')}</div>
        </div>
        ${smItems.length?`<div class="success-metrics">${smItems.map(m=>`<div class="sm-item"><div class="sm-label">${m.lbl}</div><div class="sm-val">${m.v}</div></div>`).join('')}</div>`:''}
        ${p.deployment?.primary||delPills.length?`<div class="proj-deploy"><div class="deploy-lbl">🚀 Deploy</div><div class="deploy-pills">${(p.deployment?.primary?[p.deployment.primary]:[]).map(d=>`<span class="deploy-pill">${d}</span>`).join('')}${p.deployment?.infraAsCode?`<span class="deploy-pill">${p.deployment.infraAsCode}</span>`:''}</div></div>`:''}
        ${p.skillsValidates?.length?`<div style="display:flex;flex-wrap:wrap;gap:5px">${p.skillsValidates.map(s=>`<span style="font-family:'JetBrains Mono',monospace;font-size:9px;padding:2px 8px;border-radius:100px;background:var(--panel);border:1px solid var(--border);color:var(--txt2)">${s}</span>`).join('')}</div>`:''}
      </div>
      <div class="proj-footer">
        <div class="recruiter-note">${p.recruiterNote||'This project demonstrates production-level engineering skills.'}</div>
        <div class="proj-github"><span>📁</span><code>${p.repoName||p.name.toLowerCase().replace(/\s+/g,'-')}</code><span style="margin-left:6px;color:var(--txt3)">${p.commitCount||'40-60'} commits</span></div>
      </div>
      ${p.portfolioPresentation?`<div class="portfolio-tip">${p.portfolioPresentation}</div>`:''}
    </div>`;
  }).join('');

  // MARKET
  const mktItems=(data.marketDemand||[]).map(m=>{const cos=(m.topHiringCompanies||[]).map(c=>`<span class="di-co">${c}</span>`).join('');return`<div class="demand-item"><div class="di-head"><div class="di-name">${m.skill}</div><div class="di-right"><div class="di-pct">${m.demand}%</div><div style="font-size:11px">${m.trend==='up'?'↑':'↓'}</div></div></div><div class="di-bar"><div class="di-fill" data-pct="${m.demand}" style="width:0"></div></div>${cos?`<div class="di-companies">${cos}</div>`:''}</div>`;}).join('');
  document.getElementById('marketGrid').innerHTML=`<div class="card"><div class="ch"><div class="ch-ico" style="background:rgba(56,189,248,.12)">📈</div><div class="ch-title">Skill Demand Index</div></div>${mktItems}</div><div class="card"><div class="ch"><div class="ch-ico" style="background:rgba(52,211,153,.12)">💰</div><div class="ch-title">Salary Intelligence</div></div><div id="mktSalary"></div></div>`;
  renderSalary(data.salaryRange,'mktSalary');
  setTimeout(()=>document.querySelectorAll('.di-fill').forEach(b=>b.style.width=b.dataset.pct+'%'),400);
  document.getElementById('companiesEl').innerHTML=(data.topCompanies||[]).map(c=>`<div class="company-pill">${c}</div>`).join('');

  // PROOF SIGNALS
  const proofSignals=data.proofSignals||[];
  const proofIcons=['📁','🌐','✍️','🏆','📊','🤝'];
  document.getElementById('proofIntro').textContent=`These are the tangible signals that tell a hiring manager you're ready. Every item below has a direct impact on interview shortlisting decisions.`;
  document.getElementById('proofGrid').innerHTML=proofSignals.map((p,i)=>`<div class="proof-card"><div class="pc-icon">${proofIcons[i%proofIcons.length]}</div><div class="pc-signal">${p.signal}</div><div class="pc-target">${p.target}</div><div class="pc-why">${p.whyItMatters}</div></div>`).join('');

  // INTERVIEW
  document.getElementById('interviewIntro').textContent=data.interviewSummary||'Focus on these high-frequency topics.';
  document.getElementById('interviewEl').innerHTML=(data.interviewTopics||[]).map(t=>{const cls=t.yourLevel>=60?'conf-high':t.yourLevel>=35?'conf-mid':'conf-low';return`<div class="interview-card"><div class="ic-head"><div class="ic-topic">${t.topic}</div><div class="ic-freq">Asked in ${t.frequency}% of interviews</div></div><div class="ic-q">"${t.keyQuestion}"</div><div class="ic-conf-row"><div class="ic-conf-lbl">CONFIDENCE</div><div class="ic-conf-track"><div class="ic-conf-fill ${cls}" data-pct="${t.yourLevel}" style="width:0"></div></div><div class="ic-conf-val">${t.yourLevel}%</div></div>${t.howToPrepare?`<div class="ic-prep">${t.howToPrepare}</div>`:''}</div>`;}).join('');

  setTimeout(()=>{document.querySelectorAll('.ic-conf-fill,.sc-bar-fill,.gcst-fill').forEach(b=>b.style.width=b.dataset.pct+'%');},500);
  fireConfetti(score);
}

