if(typeof pdfjsLib!=='undefined') pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

function onDragOver(e){e.preventDefault();document.getElementById('uploadZone').classList.add('drag-over');}
function onDragLeave(){document.getElementById('uploadZone').classList.remove('drag-over');}
function onDrop(e){e.preventDefault();document.getElementById('uploadZone').classList.remove('drag-over');if(e.dataTransfer.files[0])processFile(e.dataTransfer.files[0]);}
function handleFile(e){if(e.target.files[0])processFile(e.target.files[0]);}

async function processFile(file){
  const zone=document.getElementById('uploadZone'),fpp=document.getElementById('fpProcessing'),fpr=document.getElementById('filePreview'),fpm=document.getElementById('fpProcessingMsg');
  fpr.classList.remove('show');fpp.classList.remove('show');zone.classList.remove('has-file');uploadedText='';
  zone.classList.add('processing');fpp.classList.add('show');
  const ext=file.name.split('.').pop().toLowerCase();
  let text='',method='';
  try{
    if(ext==='pdf'){fpm.textContent='📄 Extracting text from PDF...';text=await extractPDF(file);method='PDF';}
    else if(ext==='docx'||ext==='doc'){fpm.textContent='📝 Parsing DOCX...';text=await extractDOCX(file);method='DOCX';}
    else{fpm.textContent='📃 Reading text file...';text=await readTextFile(file);method='TXT';}
    if(!text||text.trim().length<50)throw new Error('Not enough text extracted. Please use Paste Text instead.');
    uploadedText=text;
    zone.classList.remove('processing');zone.classList.add('has-file');fpp.classList.remove('show');
    document.getElementById('uzIconWrap').textContent='✅';
    document.getElementById('uzTitle').textContent='File loaded successfully!';
    document.getElementById('uzSub').textContent=file.name;
    const words=text.split(/\s+/).filter(w=>w.length>1).length;
    document.getElementById('fpName').textContent=file.name;
    document.getElementById('fpSize').textContent='📦 '+Math.round(file.size/1024)+' KB';
    document.getElementById('fpType').textContent='📋 '+method;
    document.getElementById('fpWords').textContent='📝 ~'+words+' words extracted';
    document.getElementById('fpPreviewText').textContent=text.substring(0,200).replace(/\s+/g,' ').trim()+'...';
    fpr.classList.add('show');
    const btn=document.getElementById('analyzeBtn');btn.classList.add('ready-pulse');
    setTimeout(()=>btn.scrollIntoView({behavior:'smooth',block:'center'}),400);
  }catch(err){
    zone.classList.remove('processing','has-file');fpp.classList.remove('show');
    document.getElementById('uzIconWrap').textContent='⚠️';
    document.getElementById('uzTitle').textContent='Parsing failed';
    document.getElementById('uzSub').textContent=err.message;
    showErr(err.message+' — Use "Paste Text" as a fallback.');
  }
}

async function extractPDF(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=async e=>{try{if(typeof pdfjsLib==='undefined')throw new Error('PDF library not ready. Retry in a moment.');const pdf=await pdfjsLib.getDocument({data:new Uint8Array(e.target.result)}).promise;let t='';for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i);const c=await p.getTextContent();t+=c.items.map(x=>x.str).join(' ')+'\n';}res(t.replace(/\s{3,}/g,' ').trim().substring(0,8000));}catch(e){rej(e);}};r.onerror=()=>rej(new Error('Failed to read file'));r.readAsArrayBuffer(file);});}
async function extractDOCX(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=async e=>{try{if(typeof mammoth==='undefined')throw new Error('DOCX library not ready.');const x=await mammoth.extractRawText({arrayBuffer:e.target.result});res(x.value.replace(/\s{3,}/g,' ').trim().substring(0,8000));}catch(e){rej(e);}};r.onerror=()=>rej(new Error('Failed to read file'));r.readAsArrayBuffer(file);});}
async function readTextFile(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=e=>res(e.target.result.substring(0,8000));r.onerror=()=>rej(new Error('Failed to read'));r.readAsText(file);});}

function updateChar(){const v=document.getElementById('resumeText').value;document.getElementById('charFill').style.width=Math.min(100,v.length/50)+'%';document.getElementById('charLbl').textContent=v.length.toLocaleString()+' / 5000';}
document.getElementById('resumeText').addEventListener('input',updateChar);
