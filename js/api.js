async function doAnalyze(){
  const pastedText=document.getElementById('resumeText').value.trim();
  let resume=uploadedText||pastedText;
  if(!resume){showErr('Please paste your resume text, upload a file, or try a sample resume.');return;}
  if(!selectedRole){showErr('Please select a target role above.');return;}
  hideErr();
  document.getElementById('analyzeBtn').disabled=true;
  document.getElementById('analyzeBtn').classList.remove('ready-pulse');
  document.getElementById('inputSection').style.display='none';
  document.getElementById('loadState').classList.add('active');
  document.getElementById('results').style.display='none';
  setStep(2);startLoad();

  const levelCtx=selectedLevel==='Junior (0-2 yrs)'?'Entry-level: prove fundamentals, craft over complexity':selectedLevel==='Mid-level (2-5 yrs)'?'Mid-level: show independent ownership and scalability':selectedLevel==='Senior (5+ yrs)'?'Senior: system design maturity, production ownership':'Lead/Staff: distributed systems, mentoring, org-wide impact';

  const prompt=`You are a Senior Staff Engineer, Hiring Manager, and Career Strategist at a top-tier tech company (Netflix/Stripe/Shopify caliber). You have interviewed 500+ candidates and know EXACTLY what separates hires from rejections.

TARGET ROLE: ${selectedRole} (${selectedLevel})
EXPERIENCE CONTEXT: ${levelCtx}
RESUME TEXT:
${resume.substring(0,6000)}

Be brutally honest. Most candidates score 35-70. Only exceptional candidates score above 80.
Return ONLY raw valid JSON. Zero markdown, zero backticks, zero commentary.

{
  "readinessScore": <0-100, calibrated harshly>,
  "scoreTitle": "<6-word punchy honest summary, e.g. 'Strong Python Base, Missing Production ML'>",
  "peerPercentile": <20-80>,
  "peerInsight": "<1 sentence: specific comparison to candidates actually hired for this role at top companies>",
  "estimatedTimeline": "<realistic e.g. '10-14 weeks'>",
  "salaryRange": {
    "current": {"min": <int>, "mid": <int>, "max": <int>},
    "target": {"min": <int>, "mid": <int>, "max": <int>}
  },
  "rejectionReasons": [
    "<Top reason hiring managers would reject today — specific, honest, e.g. 'No production ML experience — this is the #1 reason candidates with your background get cut at the final round'>",
    "<Second reason — specific to their resume>",
    "<Third reason>"
  ],
  "radarData": [
    {"axis": "Core Technical", "have": <0-100>, "required": <0-100>},
    {"axis": "System Design", "have": <0-100>, "required": <0-100>},
    {"axis": "Cloud/Infra", "have": <0-100>, "required": <0-100>},
    {"axis": "Tooling/DevOps", "have": <0-100>, "required": <0-100>},
    {"axis": "Data/Analytics", "have": <0-100>, "required": <0-100>},
    {"axis": "Product/Impact", "have": <0-100>, "required": <0-100>}
  ],
  "skillsHave": [
    {"name": "<skill>", "level": <30-95>, "trend": "up|down|stable", "evidence": "<exact phrase from resume proving this skill>"}
  ],
  "skillsMissing": [
    {"name": "<critical skill>", "demandPct": <70-98>, "interviewFreq": <60-95>, "hoursToLearn": <40-120>, "trend": "up|down|stable", "isDealBreaker": <true|false>, "whyItMatters": "<specific sentence: e.g. 'Missing this is the top 3 rejection reason for ${selectedRole} roles — hiring managers see this as inability to work in production environments'>"}
  ],
  "roadmap": [
    {
      "title": "<Phase Name>",
      "duration": "<Weeks X-Y>",
      "skills": ["<skill>"],
      "description": "<2-3 sentences with measurable outcome and concrete deliverable — not vague learning>",
      "weeklyPlan": [
        "<Week 1: specific deliverable — not just 'learn X' but 'build X that does Y'>",
        "<Week 2: specific deliverable>",
        "<Week 3: specific deliverable>"
      ],
      "milestone": "<What 'done' looks like — a specific tangible artifact or metric>"
    }
  ],
  "courses": [
    {
      "name": "<exact real course title>",
      "platform": "<Coursera|Udemy|fast.ai|DeepLearning.AI|Pluralsight|AWS Skill Builder|YouTube>",
      "duration": "<hours or weeks>",
      "skill": "<target skill>",
      "priority": "HIGH|MEDIUM|LOW",
      "rating": <4.0-5.0>,
      "roi": "<Why this specific course fills the exact gap identified — not generic>"
    }
  ],
  "projects": [
    {
      "name": "<Real industry project name, e.g. 'Real-Time Fraud Detection Pipeline'>",
      "roleContext": "<How this proves readiness for ${selectedRole} — specific>",
      "problemStatement": "<Real business problem. Mention industry, data type, scale, user impact. NOT generic.>",
      "architecture": "<High-level pattern e.g. 'Event-driven: Kafka → Flink → DynamoDB → REST API with observability via Prometheus + Grafana'>",
      "techStack": {
        "core": ["<Python 3.11>", "<FastAPI>"],
        "infra": ["<AWS Lambda>", "<S3>", "<DynamoDB>"],
        "devops": ["<GitHub Actions>", "<Docker>", "<Terraform>"],
        "observability": ["<CloudWatch>", "<Prometheus>"]
      },
      "keyFeatures": [
        "<Feature with technical depth — e.g. 'Async batch processing with Celery handling 50k events/min with dead letter queues'>",
        "<Feature — e.g. 'Idempotent writes using DynamoDB conditional expressions preventing duplicate processing'>",
        "<Feature — e.g. 'Model drift detection with automated retraining triggers via Evidently AI'>"
      ],
      "deliverables": [
        "<Live API endpoint with p95 latency documented in README>",
        "<GitHub repo: 80%+ test coverage, CI/CD pipeline, IaC>",
        "<Architecture diagram + 5-min demo video + case study write-up>",
        "<Monitoring dashboard showing real metrics>"
      ],
      "deployment": {
        "primary": "<e.g. AWS ECS Fargate or GCP Cloud Run>",
        "ciCd": "<e.g. GitHub Actions: lint → test → build → deploy → smoke test>",
        "infraAsCode": "<e.g. Terraform>"
      },
      "successMetrics": {
        "performance": "<e.g. 'Handles 1k concurrent users, p95 latency <200ms'>",
        "scale": "<e.g. 'Processes 10GB data daily, auto-scales to 0 when idle'>",
        "reliability": "<e.g. '99.9% uptime in 30-day run, automated rollbacks on error spike'>",
        "businessImpact": "<e.g. 'Simulates $2M fraud prevented/month'>"
      },
      "timeEstimate": "<realistic weeks>",
      "difficulty": <2-5>,
      "skillsValidates": ["<skill1>", "<skill2>", "<skill3>"],
      "repoName": "<github-repo-name>",
      "commitCount": "<e.g. '40-80'>",
      "recruiterNote": "<Punchy sentence: what this proves to a hiring manager at a FAANG/top startup — WHY it gets interviews>",
      "portfolioPresentation": "<How to present it: LinkedIn post strategy, README structure, demo video tips>"
    }
  ],
  "marketDemand": [
    {"skill": "<skill>", "demand": <70-98>, "trend": "up|down", "topHiringCompanies": ["<co1>", "<co2>"]}
  ],
  "topCompanies": ["<co1>","<co2>","<co3>","<co4>","<co5>","<co6>"],
  "proofSignals": [
    {
      "signal": "<signal name e.g. 'GitHub Activity'>",
      "target": "<specific target e.g. '30-50 meaningful commits per project, consistent green squares'>",
      "whyItMatters": "<why recruiters care — specific, not generic>"
    }
  ],
  "insights": [
    "<Insight 1: brutally honest, use <strong>bold key phrases</strong>, specific to THIS person's resume gaps — not generic advice>",
    "<Insight 2: a specific hiring pattern for this role in 2025>",
    "<Insight 3: compensation leverage tip>",
    "<Insight 4: portfolio positioning or networking strategy>"
  ],
  "interviewSummary": "<1 honest sentence about overall interview readiness for this role>",
  "interviewTopics": [
    {
      "topic": "<topic name>",
      "frequency": <40-95>,
      "yourLevel": <5-90>,
      "keyQuestion": "<real interview question actually asked at top companies>",
      "howToPrepare": "<specific resource or project component that directly prepares for this — not generic>"
    }
  ]
}

=== CRITICAL RULES ===
- rejectionReasons: 3 specific, honest reasons based on THIS resume. Not generic. Name the actual gap.
- skillsHave: 8-12 skills with evidence quotes from resume
- skillsMissing: 5-8 gaps, mark isDealBreaker:true for skills that block 70%+ of applications
- roadmap: 4 phases, each ending in a tangible portfolio artifact or metric
- courses: 7-9 real courses with specific ROI tied to identified gaps
- projects: 4-5 fully-deployable production systems. Each MUST have full techStack (core/infra/devops/observability), successMetrics with numbers, deployment specifics, recruiterNote that names a company type
- proofSignals: 5-6 hiring signals beyond just "build projects" — LinkedIn optimization, open source, writing, etc.
- insights: 4 insights that feel like a senior recruiter wrote them, not an AI. Reference their specific resume.
- interviewTopics: 5-7 with howToPrepare tied to the specific projects above
- salaryRange: accurate US market figures for 2025
- Be honest. Avoid generic advice. Every sentence must be specific to this person and this role.`;

  const apiKey=getApiKey();
  if(!apiKey){
    stopLoad();
    document.getElementById('loadState').classList.remove('active');
    document.getElementById('inputSection').style.display='block';
    document.getElementById('analyzeBtn').disabled=false;
    setStep(1);
    showErr('Add your Anthropic API key first — click "🔑 Add API key" in the header.');
    openKeyModal();
    return;
  }

  try{
    const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-sonnet-5',max_tokens:4096,messages:[{role:'user',content:prompt}]})});
    if(!res.ok){const e=await res.json().catch(()=>({}));if(res.status===401)throw new Error('Invalid API key. Click "🔑 Add API key" to update it.');throw new Error(e.error?.message||'API error '+res.status);}
    const apiData=await res.json();
    const raw=apiData.content.map(b=>b.text||'').join('');
    const clean=raw.replace(/```json\s*/g,'').replace(/```\s*/g,'').trim();
    const data=JSON.parse(clean);
    stopLoad();
    document.getElementById('loadState').classList.remove('active');
    setStep(3);
    document.getElementById('results').style.display='block';
    render(data);
    setTimeout(()=>document.getElementById('results').classList.add('visible'),60);
    window.scrollTo({top:document.getElementById('results').offsetTop-80,behavior:'smooth'});
  }catch(err){
    stopLoad();
    document.getElementById('loadState').classList.remove('active');
    document.getElementById('inputSection').style.display='block';
    document.getElementById('analyzeBtn').disabled=false;
    setStep(1);
    showErr('Analysis failed: '+err.message);
    console.error(err);
  }
}
