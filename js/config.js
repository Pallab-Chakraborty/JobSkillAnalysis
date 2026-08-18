// ─── API KEY MANAGEMENT ─────────────────────────────────────────────────
// SkillForge runs entirely in the browser (GitHub Pages has no server), so
// each visitor supplies their own Anthropic API key. It is stored only in
// their browser's localStorage and sent directly from their browser to
// Anthropic — it never touches any server of ours.
const KEY_STORAGE = 'skillforge_anthropic_key';

function getApiKey(){
  return localStorage.getItem(KEY_STORAGE) || '';
}

function setApiKey(key){
  if(key) localStorage.setItem(KEY_STORAGE, key.trim());
  else localStorage.removeItem(KEY_STORAGE);
  updateKeyBadge();
}

function updateKeyBadge(){
  const badge = document.getElementById('keyBadge');
  if(!badge) return;
  const has = !!getApiKey();
  badge.textContent = has ? '🔑 Key added' : '🔑 Add API key';
  badge.classList.toggle('key-ok', has);
}

function openKeyModal(){
  const modal = document.getElementById('keyModal');
  document.getElementById('keyInput').value = getApiKey();
  modal.classList.add('active');
}

function closeKeyModal(){
  document.getElementById('keyModal').classList.remove('active');
}

function saveKeyFromModal(){
  const val = document.getElementById('keyInput').value.trim();
  if(val && !val.startsWith('sk-ant-')){
    document.getElementById('keyModalErr').textContent = 'That doesn\'t look like an Anthropic key — it should start with "sk-ant-".';
    document.getElementById('keyModalErr').style.display = 'block';
    return;
  }
  setApiKey(val);
  closeKeyModal();
}

function clearKeyFromModal(){
  setApiKey('');
  document.getElementById('keyInput').value = '';
}

document.addEventListener('DOMContentLoaded', updateKeyBadge);
