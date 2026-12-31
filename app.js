const $ = (id) => document.getElementById(id);
let currentScenes = [];
let toastTimer;
$('year').textContent = new Date().getFullYear();

const sample = `आधी रात को अजीत अपनी बाइक से सुनसान गाँव की सड़क से घर लौट रहा था। अचानक पुराने कुएँ के पास उसे किसी बच्चे के रोने की आवाज़ सुनाई दी। उसने बाइक रोकी और टॉर्च जलाकर कुएँ की तरफ बढ़ा। कुएँ के अंदर से एक धीमी आवाज़ आई — "अजीत... वापस मत जाना।" वह घबराकर पीछे मुड़ा, लेकिन सड़क पर उसकी बाइक के पास कोई लंबा साया खड़ा था। तभी उसकी जेब में रखा फोन बजा। स्क्रीन पर उसी का नंबर था।`;

function showToast(message) {
  const toast = $('toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}
function splitStory(text) {
  const clean = text.trim().replace(/\s+/g, ' ');
  const chunks = clean.split(/(?<=[।!?])\s+/).filter(Boolean);
  if (chunks.length <= 1) {
    const words = clean.split(' '); const count = Math.min(6, Math.max(3, Math.ceil(words.length / 16)));
    const size = Math.ceil(words.length / count); const out = [];
    for (let i = 0; i < words.length; i += size) out.push(words.slice(i, i + size).join(' '));
    return out;
  }
  const desired = Math.min(8, Math.max(4, Math.round(Number($('duration').value) / 8)));
  const out = []; const per = Math.ceil(chunks.length / desired);
  for (let i = 0; i < chunks.length; i += per) out.push(chunks.slice(i, i + per).join(' '));
  return out;
}
function makeScenePrompt(description, character, mood, index, total) {
  const camera = ['wide establishing shot','slow cinematic dolly-in','over-the-shoulder suspense shot','low-angle dramatic shot','close-up with shallow depth of field','slow tracking shot'][index % 6];
  return `Premium cinematic 3D cartoon horror animation, ${mood}. Scene ${index + 1} of ${total}: ${description}. Main character: ${character}. Keep the exact same face, hairstyle, outfit, body proportions and colors in every scene. ${camera}, expressive character acting, detailed Indian environment, physically based materials, global illumination, ambient occlusion, volumetric fog, floating dust, cinematic key light, rim light, realistic contact shadows, filmic color grading, subtle film grain, high detail, smooth animation. Vertical 9:16, 1080x1920 composition, no captions, no watermark.`;
}
function makeVideoPrompt(description, character, mood, index) {
  const motion = ['slow camera push-in, leaves moving gently in the wind','subtle handheld camera movement, character looks around nervously','slow pan revealing the dark background, fog drifting across frame','character takes one cautious step, camera tracks smoothly'][index % 4];
  return `Animate this scene as a 4–6 second cinematic 3D cartoon horror shot. Action: ${description}. Character consistency: ${character}. Environment and mood: ${mood}. Motion: ${motion}. Natural body movement, subtle facial animation, atmospheric fog, controlled cinematic lighting, smooth 24–30 fps motion. Preserve composition and character design. No text, no watermark.`;
}
function voiceLine(description, language) {
  if (language === 'English') return description;
  if (language === 'Hinglish') return description.replace(/आधी रात/g, 'aadhi raat').replace(/अचानक/g, 'achanak').replace(/डर/g, 'fear');
  return description;
}
function generate() {
  const story = $('story').value.trim();
  if (story.length < 25) { showToast('कम से कम 25 अक्षरों की कहानी लिखो।'); $('story').focus(); return; }
  const pieces = splitStory(story); const duration = Number($('duration').value);
  const character = $('character').value.trim() || 'A young Indian protagonist';
  const mood = $('mood').value; const language = $('language').value;
  const seconds = Math.max(4, Math.floor(duration / pieces.length));
  currentScenes = pieces.map((description, index) => ({
    number: index + 1, duration: seconds, description,
    imagePrompt: makeScenePrompt(description, character, mood, index, pieces.length),
    videoPrompt: makeVideoPrompt(description, character, mood, index),
    voiceover: voiceLine(description, language)
  }));
  renderScenes(); $('results').hidden = false; $('results').scrollIntoView({behavior:'smooth', block:'start'});
  try { localStorage.setItem('suryaToonDraft', JSON.stringify({story, duration, mood, character, language})); } catch (error) { console.warn('Draft could not be saved in this browser:', error); }
  showToast(`${currentScenes.length} scenes तैयार हैं!`);
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function renderScenes() {
  $('summary').textContent = `${currentScenes.length} scenes · लगभग ${$('duration').value} सेकंड · 9:16 vertical · Hindi voiceover`;
  $('sceneList').innerHTML = currentScenes.map(s => `<article class="scene-card"><div class="scene-number">${String(s.number).padStart(2,'0')}</div><div class="scene-content"><div class="scene-meta">SCENE ${s.number} · ${s.duration} SEC</div><h3>${escapeHtml(s.description)}</h3><p><b>IMAGE PROMPT</b><br/>${escapeHtml(s.imagePrompt)}</p><p><b>VIDEO PROMPT</b><br/>${escapeHtml(s.videoPrompt)}</p><p><b>VOICEOVER</b><br/>${escapeHtml(s.voiceover)}</p><div class="scene-buttons"><button class="button-secondary" data-copy="image" data-index="${s.number-1}">Copy image prompt</button><button class="button-secondary" data-copy="video" data-index="${s.number-1}">Copy video prompt</button></div></div></article>`).join('');
}
function allText() {
  const header = `SURYA TOON AI STUDIO\nDuration: ${$('duration').value}s\nAspect: 9:16 / 1080x1920 / 30 FPS\n\n`;
  return header + currentScenes.map(s => `SCENE ${s.number} (${s.duration}s)\nSTORY: ${s.description}\n\nIMAGE PROMPT:\n${s.imagePrompt}\n\nVIDEO PROMPT:\n${s.videoPrompt}\n\nVOICEOVER:\n${s.voiceover}\n\n------------------------------\n`).join('\n');
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); showToast('Copied to clipboard!'); }
  catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); showToast('Copied!'); }
}
$('generate').addEventListener('click', generate);
$('sample').addEventListener('click', () => { $('story').value = sample; $('character').value = 'Ajeet, 22-year-old Indian man in a blue shirt'; showToast('Sample story added.'); });
$('copyAll').addEventListener('click', () => currentScenes.length ? copyText(allText()) : showToast('पहले storyboard बनाओ।'));
$('download').addEventListener('click', () => {
  if (!currentScenes.length) return showToast('पहले storyboard बनाओ।');
  const blob = new Blob([allText()], {type:'text/plain;charset=utf-8'}); const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'Surya-Toon-Storyboard.txt'; a.click(); URL.revokeObjectURL(url); showToast('Storyboard file डाउनलोड हो गई।');
});
$('sceneList').addEventListener('click', e => {
  const btn = e.target.closest('button[data-copy]'); if (!btn) return;
  const scene = currentScenes[Number(btn.dataset.index)]; copyText(scene[btn.dataset.copy === 'image' ? 'imagePrompt' : 'videoPrompt']);
});
try { const saved = JSON.parse(localStorage.getItem('suryaToonDraft') || 'null'); if (saved) { $('story').value=saved.story||''; $('duration').value=saved.duration||'55'; $('mood').value=saved.mood||'haunted village'; $('character').value=saved.character||''; $('language').value=saved.language||'Hindi'; } } catch (error) { console.warn('Saved draft could not be restored:', error); }
