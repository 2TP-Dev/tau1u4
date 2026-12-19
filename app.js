// Web Game Ôn Thi Tiếng Anh CB1 (Units 1–4)
// Chạy hoàn toàn trên trình duyệt (static HTML/CSS/JS) — sẵn sàng deploy GitHub Pages

const state = {
  view: 'home', // 'home' | 'exam' | 'listening' | 'knowledge'
  soundOn: true,
  xp: 0,
  streak: 0,
  bestScore: 0,
  completedExams: 0,
  // Exam state
  activeExamId: 'exam1',
  examSection: 'sec1', // sec1..sec5 | result
  examSubmitted: false,
  instantCheck: true,
  timerSec: 0,
  timerId: null,
  answers: {},
  // Listening lab state
  listenFilter: 'All',
  activeTrackId: 'u3_t19',
  listenAnswers: {},
  listenChecked: {},
  // Knowledge state
  knowledgeFilter: 'all',
  knowledgeSearch: '',
  // UI
  showDeployModal: false,
  toastTimer: null
};

// Safe localStorage wrapper
function loadSaved() {
  try {
    const raw = localStorage.getItem('cb1_exam_game_v1');
    if (!raw) return;
    const d = JSON.parse(raw);
    if (typeof d.xp === 'number') state.xp = d.xp;
    if (typeof d.bestScore === 'number') state.bestScore = d.bestScore;
    if (typeof d.completedExams === 'number') state.completedExams = d.completedExams;
    if (typeof d.soundOn === 'boolean') state.soundOn = d.soundOn;
  } catch (e) {}
}

function saveProgress() {
  try {
    localStorage.setItem('cb1_exam_game_v1', JSON.stringify({
      xp: state.xp,
      bestScore: state.bestScore,
      completedExams: state.completedExams,
      soundOn: state.soundOn
    }));
  } catch (e) {}
}

// Synthesized Web Audio sound effects
let audioCtx = null;
function playTone(type) {
  if (!state.soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === 'wrong') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.18);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.24);
    } else if (type === 'finish') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g);
        g.connect(audioCtx.destination);
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + i * 0.08);
        g.gain.setValueAtTime(0.1, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.35);
        o.start(now + i * 0.08);
        o.stop(now + i * 0.08 + 0.36);
      });
    }
  } catch (e) {}
}

function showToast(msg) {
  const existing = document.getElementById('app-toast');
  if (existing) existing.remove();
  if (state.toastTimer) clearTimeout(state.toastTimer);
  const el = document.createElement('div');
  el.id = 'app-toast';
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  state.toastTimer = setTimeout(() => el.remove(), 2600);
}

function norm(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[.?!,]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shuffleDeterministic(arr, seedStr) {
  const copy = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) % 999983;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getActiveExam() {
  return EXAMS.find(e => e.id === state.activeExamId) || EXAMS[0];
}

function initExamAnswers(exam) {
  const shuffledOrder = shuffleDeterministic(exam.conversationOrder.items.map(x => x.id), exam.id + '_ord');
  // Guarantee not already solved
  if (shuffledOrder.join(',') === exam.conversationOrder.items.map(x => x.id).join(',')) {
    [shuffledOrder[0], shuffledOrder[1]] = [shuffledOrder[1], shuffledOrder[0]];
  }
  state.answers[exam.id] = {
    convOrder: shuffledOrder,
    convOrderChecked: false,
    convFill: new Array(exam.conversationFill.answers.length).fill(''),
    convFillChecked: false,
    gv: {},
    reading: {},
    writeRearrange: exam.writingRearrange.map(() => ''),
    writeRearrangeTiles: exam.writingRearrange.map(() => []),
    writeRearrangeChecked: {},
    writePrompt: exam.writingPrompts.map(() => ''),
    writePromptChecked: {},
    listenA: new Array(exam.listeningA.answers.length).fill(''),
    listenAChecked: false,
    listenB: {}
  };
}

function getExamAns(exam) {
  if (!state.answers[exam.id]) initExamAnswers(exam);
  return state.answers[exam.id];
}

function startTimer(minutes) {
  if (state.timerId) clearInterval(state.timerId);
  state.timerSec = minutes * 60;
  state.timerId = setInterval(() => {
    if (state.view !== 'exam' || state.examSubmitted) return;
    if (state.timerSec > 0) {
      state.timerSec--;
      const el = document.getElementById('exam-timer');
      if (el) el.textContent = formatTime(state.timerSec);
    }
  }, 1000);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function startExam(examId) {
  state.activeExamId = examId;
  const exam = getActiveExam();
  state.examSubmitted = false;
  state.examSection = 'sec1';
  if (!state.answers[examId]) initExamAnswers(exam);
  state.view = 'exam';
  startTimer(exam.durationMin);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetCurrentExam() {
  const exam = getActiveExam();
  initExamAnswers(exam);
  state.examSubmitted = false;
  state.examSection = 'sec1';
  startTimer(exam.durationMin);
  showToast('Đã làm mới đề thi!');
  render();
}

function calculateScore(exam) {
  const a = getExamAns(exam);
  // I. Conversation (2.0 pts = 1.0 order + 1.0 fill)
  const expectedOrder = exam.conversationOrder.items.map(x => x.id);
  let orderHits = 0;
  a.convOrder.forEach((id, i) => { if (id === expectedOrder[i]) orderHits++; });
  const sec1OrderPt = (orderHits / expectedOrder.length) * 1.0;

  let fillHits = 0;
  exam.conversationFill.answers.forEach((ans, i) => {
    if (norm(a.convFill[i]) === norm(ans)) fillHits++;
  });
  const sec1FillPt = (fillHits / exam.conversationFill.answers.length) * 1.0;
  const s1 = sec1OrderPt + sec1FillPt;

  // II. Grammar & Vocab (2.0 pts = 10 questions * 0.2)
  let gvHits = 0;
  exam.grammarVocab.forEach((item, i) => { if (a.gv[i] === item.answer) gvHits++; });
  const s2 = (gvHits / exam.grammarVocab.length) * 2.0;

  // III. Reading (2.0 pts = 10 questions * 0.2)
  let readTotal = 0, readHits = 0;
  exam.reading.forEach((p, pi) => {
    p.questions.forEach((q, qi) => {
      readTotal++;
      if (a.reading[`${pi}_${qi}`] === q.answer) readHits++;
    });
  });
  const s3 = (readHits / (readTotal || 1)) * 2.0;

  // IV. Writing (2.0 pts = 1.0 rearrange + 1.0 prompt)
  let wrHits = 0;
  exam.writingRearrange.forEach((w, i) => {
    if (norm(a.writeRearrange[i]) === norm(w.answer)) wrHits++;
  });
  let wpHits = 0;
  exam.writingPrompts.forEach((w, i) => {
    const userVal = norm(a.writePrompt[i]);
    const valid = [w.answer, ...(w.alt || [])].map(norm);
    if (valid.includes(userVal)) wpHits++;
  });
  const s4 = (wrHits / exam.writingRearrange.length) * 1.0 + (wpHits / exam.writingPrompts.length) * 1.0;

  // V. Listening (2.0 pts = 1.0 A + 1.0 B)
  let laHits = 0;
  exam.listeningA.answers.forEach((ans, i) => {
    const userVal = norm(a.listenA[i]);
    const valid = [ans, ...(exam.listeningA.alt?.[i] || [])].map(norm);
    if (valid.includes(userVal)) laHits++;
  });
  let lbHits = 0;
  exam.listeningB.questions.forEach((q, i) => {
    if (a.listenB[i] === q.answer) lbHits++;
  });
  const s5 = (laHits / exam.listeningA.answers.length) * 1.0 + (lbHits / exam.listeningB.questions.length) * 1.0;

  const total = s1 + s2 + s3 + s4 + s5;
  return { s1, s2, s3, s4, s5, total, orderHits, fillHits, gvHits, readHits, readTotal, wrHits, wpHits, laHits, lbHits };
}

function submitExam() {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.convOrderChecked = true;
  a.convFillChecked = true;
  a.listenAChecked = true;
  exam.writingRearrange.forEach((_, i) => a.writeRearrangeChecked[i] = true);
  exam.writingPrompts.forEach((_, i) => a.writePromptChecked[i] = true);
  state.examSubmitted = true;
  state.examSection = 'result';
  if (state.timerId) clearInterval(state.timerId);
  const score = calculateScore(exam);
  const rounded = Math.round(score.total * 100) / 100;
  if (rounded > state.bestScore) state.bestScore = rounded;
  state.completedExams++;
  state.xp += Math.round(score.total * 15);
  saveProgress();
  playTone('finish');
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setAudioSpeed(playerId, rate) {
  const el = document.getElementById(playerId);
  if (el) {
    el.playbackRate = rate;
    showToast(`Tốc độ phát: ${rate}x`);
  }
}

function speakFallback(text) {
  try {
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt không hỗ trợ đọc giọng nói dự phòng.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-GB';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
    showToast('Đang đọc bản tóm tắt tiếng Anh (dự phòng)...');
  } catch (e) {}
}

function buildAudioPlayer(id, src, fallbackText) {
  return `
    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mb-4">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div class="text-xs font-bold text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
          <span>🎧</span> Audio gốc trích từ bài học (${esc(src)})
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="setAudioSpeed('${id}', 0.8)" class="px-2 py-0.5 text-xs font-semibold rounded-md bg-white border border-slate-300 hover:bg-indigo-50">0.8x</button>
          <button type="button" onclick="setAudioSpeed('${id}', 1)" class="px-2 py-0.5 text-xs font-semibold rounded-md bg-white border border-slate-300 hover:bg-indigo-50">1x</button>
          <button type="button" onclick="setAudioSpeed('${id}', 1.2)" class="px-2 py-0.5 text-xs font-semibold rounded-md bg-white border border-slate-300 hover:bg-indigo-50">1.2x</button>
        </div>
      </div>
      <audio id="${id}" controls preload="metadata" src="${esc(src)}" onerror="this.nextElementSibling.classList.remove('hidden')"></audio>
      <div class="hidden mt-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800 flex flex-wrap items-center justify-between gap-2">
        <span>⚠️ Chế độ xem trước nhanh chưa tải tệp MP3 cục bộ. Giải nén file <strong>.zip</strong> (có sẵn thư mục <code>audio/</code>) để nghe file MP3 gốc 100%!</span>
        ${fallbackText ? `<button type="button" onclick="speakFallback(${JSON.stringify(fallbackText).replace(/"/g, '&quot;')})" class="px-2.5 py-1 rounded-md bg-amber-600 text-white font-semibold hover:bg-amber-700">🔊 Nghe thử TTS</button>` : ''}
      </div>
    </div>
  `;
}

// Render Header
function renderHeader() {
  return `
    <header class="topbar">
      <div class="app-container py-3 flex items-center justify-between gap-3 flex-wrap">
        <div class="flex items-center gap-2.5 cursor-pointer" onclick="state.view='home'; render();">
          <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white font-extrabold flex items-center justify-center shadow-sm">CB1</div>
          <div>
            <div class="font-extrabold text-sm sm:text-base leading-tight text-slate-900">Ôn Thi Tiếng Anh CB1</div>
            <div class="text-[11px] font-medium text-slate-500">Units 1–4 • Audio gốc • Giải thích Tiếng Việt</div>
          </div>
        </div>
        <nav class="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <button onclick="state.view='home'; render();" class="nav-pill px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold ${state.view === 'home' ? 'active' : 'text-slate-600 hover:bg-slate-100'}">🏠 Trang chủ</button>
          <button onclick="startExam(state.activeExamId)" class="nav-pill px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold ${state.view === 'exam' ? 'active' : 'text-slate-600 hover:bg-slate-100'}">📝 Thi thử</button>
          <button onclick="state.view='listening'; render();" class="nav-pill px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold ${state.view === 'listening' ? 'active' : 'text-slate-600 hover:bg-slate-100'}">🎧 Luyện nghe (${LISTENING_BANK.length})</button>
          <button onclick="state.view='knowledge'; render();" class="nav-pill px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold ${state.view === 'knowledge' ? 'active' : 'text-slate-600 hover:bg-slate-100'}">📚 Tổng kết</button>
          <button onclick="state.soundOn=!state.soundOn; saveProgress(); render();" title="Bật/tắt âm thanh hiệu ứng" class="px-2.5 py-1.5 rounded-xl text-sm border border-slate-200 hover:bg-slate-100">${state.soundOn ? '🔊' : '🔇'}</button>
        </nav>
      </div>
    </header>
  `;
}

// Render Home View
function renderHome() {
  return `
    <main class="app-container py-6 sm:py-8 space-y-6">
      <section class="rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 text-white p-6 sm:p-8 shadow-lg">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-3 max-w-2xl">
            <span class="badge bg-white/20 text-white">Bám sát đề Test 1 Ôn Tập • Units 1–4</span>
            <h1 class="text-2xl sm:text-3xl font-extrabold leading-tight">Web Game Ôn Thi Tiếng Anh CB1</h1>
            <p class="text-indigo-100 text-sm sm:text-base leading-relaxed">
              Đủ <strong>5 phần chuẩn cấu trúc file Word</strong> (Conversation, Grammar &amp; Vocab, Reading, Writing, Listening = 10 điểm).
              Tất cả câu hỏi đều có <strong>giải thích lý do chọn đáp án + dịch tiếng Việt</strong> và kèm <strong>13 tệp âm thanh MP3 gốc</strong> trích xuất từ 4 bài PowerPoint của bạn.
            </p>
            <div class="flex flex-wrap gap-2.5 pt-2">
              <button onclick="startExam('exam1')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm shadow transition">🚀 Bắt đầu Đề 1 (Chuẩn Word)</button>
              <button onclick="state.view='listening'; render();" class="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/25 transition">🎧 Vào phòng Luyện nghe</button>
              <button onclick="state.showDeployModal=true; render();" class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-indigo-100 font-semibold text-sm border border-white/20 transition">☁️ Hướng dẫn up GitHub</button>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3 min-w-[210px]">
            <div class="rounded-xl bg-white/15 p-3 text-center backdrop-blur">
              <div class="text-2xl font-extrabold">${state.xp}</div>
              <div class="text-[11px] text-indigo-100">Điểm XP</div>
            </div>
            <div class="rounded-xl bg-white/15 p-3 text-center backdrop-blur">
              <div class="text-2xl font-extrabold">${state.bestScore.toFixed(1)}/10</div>
              <div class="text-[11px] text-indigo-100">Điểm cao nhất</div>
            </div>
            <div class="rounded-xl bg-white/15 p-3 text-center backdrop-blur">
              <div class="text-2xl font-extrabold">${LISTENING_BANK.length}</div>
              <div class="text-[11px] text-indigo-100">Track nghe gốc</div>
            </div>
            <div class="rounded-xl bg-white/15 p-3 text-center backdrop-blur">
              <div class="text-2xl font-extrabold">${state.completedExams}</div>
              <div class="text-[11px] text-indigo-100">Lượt thi xong</div>
            </div>
          </div>
        </div>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-extrabold text-slate-900">Chọn đề thi thử (Cấu trúc 5 phần × 2 điểm = 10 điểm)</h2>
        <div class="grid md:grid-cols-3 gap-4">
          ${EXAMS.map(e => `
            <div class="card card-hover p-5 flex flex-col justify-between gap-4">
              <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="badge ${e.badgeClass}">${esc(e.badge)}</span>
                  <span class="text-xs font-semibold text-slate-500">⏱ ${e.durationMin} phút</span>
                </div>
                <h3 class="font-bold text-base text-slate-900 leading-snug">${esc(e.title)}</h3>
                <p class="text-xs text-slate-600 leading-relaxed">${esc(e.subtitle)}</p>
              </div>
              <button onclick="startExam('${e.id}')" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition">Làm đề này →</button>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="grid md:grid-cols-2 gap-4">
        <div class="card card-hover p-5 flex items-start gap-4 cursor-pointer" onclick="state.view='listening'; render();">
          <div class="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center text-2xl shrink-0">🎧</div>
          <div>
            <h3 class="font-bold text-slate-900">Phòng Luyện Nghe 4 Unit (13 Track MP3 gốc)</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">Luyện nghe trực tiếp toàn bộ Track chính của Unit 1, 2, 3, 4 có chỉnh tốc độ 0.8x/1x/1.2x, tóm tắt tiếng Việt, từ vựng trọng tâm và câu hỏi trắc nghiệm có giải thích chi tiết.</p>
          </div>
        </div>
        <div class="card card-hover p-5 flex items-start gap-4 cursor-pointer" onclick="state.view='knowledge'; render();">
          <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl shrink-0">📚</div>
          <div>
            <h3 class="font-bold text-slate-900">Tổng Kết Kiến Thức Chi Tiết (Units 1–4)</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">Hệ thống hóa toàn bộ Ngữ pháp, Từ vựng, Wordbuilding, Mẫu câu giao tiếp, Phát âm (-s/-ed/âm câm/trọng âm) và 5 bẫy hay sai nhất trong đề thi Word.</p>
          </div>
        </div>
      </section>
    </main>
  `;
}

// Render Exam View
function renderExam() {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  const secs = [
    { id: 'sec1', label: 'I. Conversation (2đ)' },
    { id: 'sec2', label: 'II. Grammar & Vocab (2đ)' },
    { id: 'sec3', label: 'III. Reading (2đ)' },
    { id: 'sec4', label: 'IV. Writing (2đ)' },
    { id: 'sec5', label: 'V. Listening (2đ)' },
    ...(state.examSubmitted ? [{ id: 'result', label: '🏆 Bảng điểm' }] : [])
  ];

  let bodyHtml = '';
  if (state.examSection === 'sec1') bodyHtml = renderSec1(exam, a);
  if (state.examSection === 'sec2') bodyHtml = renderSec2(exam, a);
  if (state.examSection === 'sec3') bodyHtml = renderSec3(exam, a);
  if (state.examSection === 'sec4') bodyHtml = renderSec4(exam, a);
  if (state.examSection === 'sec5') bodyHtml = renderSec5(exam, a);
  if (state.examSection === 'result') bodyHtml = renderResult(exam);

  return `
    <main class="app-container py-5 space-y-4">
      <div class="card p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <span class="badge ${exam.badgeClass}">${esc(exam.badge)}</span>
            <span id="exam-timer" class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">⏱ ${formatTime(state.timerSec)}</span>
          </div>
          <h1 class="font-extrabold text-base sm:text-lg text-slate-900 mt-1">${esc(exam.title)}</h1>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <label class="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 cursor-pointer">
            <input type="checkbox" ${state.instantCheck ? 'checked' : ''} onchange="state.instantCheck=this.checked; render();">
            Hiện giải thích ngay
          </label>
          <button onclick="resetCurrentExam()" class="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200 hover:bg-slate-100">↺ Làm lại</button>
          <button onclick="submitExam()" class="px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm">✅ Nộp bài &amp; Chấm điểm</button>
        </div>
      </div>

      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        ${secs.map(s => `
          <button onclick="state.examSection='${s.id}'; render();" class="sec-tab px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 ${state.examSection === s.id ? 'active' : ''}">${s.label}</button>
        `).join('')}
      </div>

      ${bodyHtml}
    </main>
  `;
}

function renderSec1(exam, a) {
  const ord = exam.conversationOrder;
  const expected = ord.items.map(x => x.id);
  const showOrd = state.examSubmitted || a.convOrderChecked;
  let ordCorrectCount = 0;
  a.convOrder.forEach((id, i) => { if (id === expected[i]) ordCorrectCount++; });

  const fill = exam.conversationFill;
  const showFill = state.examSubmitted || a.convFillChecked;

  return `
    <div class="space-y-5">
      <!-- I.1 Order -->
      <section class="card p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-extrabold text-slate-900">${esc(ord.title)}</h2>
            <p class="text-xs text-slate-500 mt-0.5">${esc(ord.subtitle)}</p>
          </div>
          <button onclick="checkConvOrder()" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">Kiểm tra phần I.1</button>
        </div>
        <div class="space-y-2">
          ${a.convOrder.map((id, idx) => {
            const item = ord.items.find(x => x.id === id);
            const isRight = id === expected[idx];
            const cls = showOrd ? (isRight ? 'correct' : 'wrong') : '';
            return `
              <div class="order-item ${cls}">
                <span class="w-7 h-7 rounded-lg bg-slate-100 font-extrabold text-xs flex items-center justify-center shrink-0">${idx + 1}</span>
                <span class="flex-1 text-sm text-slate-800">${esc(item.text)}</span>
                <div class="flex items-center gap-1 shrink-0">
                  <button onclick="moveOrderItem(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="w-7 h-7 rounded-lg border border-slate-300 bg-white text-xs font-bold hover:bg-slate-50 disabled:opacity-30">▲</button>
                  <button onclick="moveOrderItem(${idx}, 1)" ${idx === a.convOrder.length - 1 ? 'disabled' : ''} class="w-7 h-7 rounded-lg border border-slate-300 bg-white text-xs font-bold hover:bg-slate-50 disabled:opacity-30">▼</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        ${showOrd ? `
          <div class="explain-box ${ordCorrectCount === expected.length ? 'is-correct' : 'is-wrong'}">
            <div class="font-bold mb-1">${ordCorrectCount === expected.length ? '🎉 Chính xác hoàn toàn!' : `Bạn đúng ${ordCorrectCount}/${expected.length} vị trí.`}</div>
            <div><strong>💡 Giải thích:</strong> ${esc(ord.explain)}</div>
            <div class="mt-1.5"><strong>🇻🇳 Dịch hội thoại chuẩn:</strong> ${esc(ord.vi)}</div>
            ${ordCorrectCount < expected.length ? `<button onclick="solveConvOrder()" class="mt-2 px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">Xếp về thứ tự đúng</button>` : ''}
          </div>
        ` : ''}
      </section>

      <!-- I.2 Fill -->
      <section class="card p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-extrabold text-slate-900">${esc(fill.title)}</h2>
            <div class="flex flex-wrap gap-1.5 mt-2">
              ${fill.wordBank.map(w => `<span class="badge bg-indigo-50 text-indigo-700 border border-indigo-200">${esc(w)}</span>`).join('')}
            </div>
          </div>
          <button onclick="checkConvFill()" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">Kiểm tra phần I.2</button>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-sm leading-relaxed">
          ${fill.lines.map(line => {
            let rendered = esc(line.text).replace(/\{(\d+)\}/g, (_, n) => {
              const idx = Number(n);
              const val = a.convFill[idx] || '';
              const ok = norm(val) === norm(fill.answers[idx]);
              const cls = showFill ? (ok ? 'blank-correct' : 'blank-wrong') : '';
              return `<select class="blank-select ${cls}" onchange="setConvFill(${idx}, this.value)">
                <option value="">-- chọn --</option>
                ${fill.wordBank.map(w => `<option value="${esc(w)}" ${val === w ? 'selected' : ''}>${esc(w)}</option>`).join('')}
              </select>`;
            });
            return `<div><strong class="text-indigo-700">${esc(line.speaker)}:</strong> ${rendered}</div>`;
          }).join('')}
        </div>
        ${showFill ? `
          <div class="explain-box">
            <div class="font-bold mb-1.5">💡 Đáp án đúng &amp; Giải thích từng chỗ trống:</div>
            <ul class="list-disc pl-5 space-y-1">
              ${fill.answers.map((ans, i) => `<li><strong>(${i + 1}) ${esc(ans)}:</strong> ${esc(fill.explain[i])}</li>`).join('')}
            </ul>
            <div class="mt-2 pt-2 border-t border-slate-200"><strong>🇻🇳 Dịch toàn bộ hội thoại:</strong> ${esc(fill.vi)}</div>
          </div>
        ` : ''}
      </section>
      <div class="flex justify-end">
        <button onclick="state.examSection='sec2'; render(); window.scrollTo({top:0,behavior:'smooth'});" class="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold">Sang phần II: Grammar &amp; Vocab →</button>
      </div>
    </div>
  `;
}

function renderMcqCard(item, idx, selected, showFeedback, onPickFnName, extraKey) {
  const keys = ['A', 'B', 'C', 'D'];
  const isRight = selected === item.answer;
  return `
    <div class="card p-4 sm:p-5 space-y-3">
      <div class="font-semibold text-slate-900 text-sm sm:text-base leading-snug">
        <span class="text-indigo-600 font-extrabold mr-1">${idx + 1}.</span> ${esc(item.q)}
      </div>
      <div class="grid sm:grid-cols-2 gap-2">
        ${item.options.map((opt, oi) => {
          let cls = '';
          if (showFeedback) {
            if (oi === item.answer) cls = 'correct';
            else if (oi === selected) cls = 'wrong';
          } else if (oi === selected) {
            cls = 'selected';
          }
          const call = extraKey !== undefined ? `${onPickFnName}(${extraKey}, ${idx}, ${oi})` : `${onPickFnName}(${idx}, ${oi})`;
          return `
            <button type="button" onclick="${call}" class="opt-btn ${cls}">
              <span class="opt-key">${keys[oi] || oi + 1}</span>
              <span class="leading-snug">${esc(opt)}</span>
            </button>
          `;
        }).join('')}
      </div>
      ${showFeedback ? `
        <div class="explain-box ${selected !== undefined ? (isRight ? 'is-correct' : 'is-wrong') : ''}">
          <div class="font-bold mb-0.5">${selected === undefined ? `Đáp án đúng: ${keys[item.answer]}` : (isRight ? `✅ Chính xác! (${keys[item.answer]})` : `❌ Chưa đúng. Đáp án đúng là ${keys[item.answer]}`)}</div>
          <div><strong>💡 Tại sao chọn:</strong> ${esc(item.explain)}</div>
          <div class="mt-1"><strong>🇻🇳 Dịch nghĩa:</strong> ${esc(item.vi)}</div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderSec2(exam, a) {
  return `
    <div class="space-y-4">
      ${exam.grammarVocab.map((item, i) => {
        const sel = a.gv[i];
        const show = state.examSubmitted || (state.instantCheck && sel !== undefined);
        return renderMcqCard(item, i, sel, show, 'pickGV');
      }).join('')}
      <div class="flex justify-between">
        <button onclick="state.examSection='sec1'; render(); window.scrollTo({top:0,behavior:'smooth'});" class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold">← Phần I</button>
        <button onclick="state.examSection='sec3'; render(); window.scrollTo({top:0,behavior:'smooth'});" class="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold">Sang phần III: Reading →</button>
      </div>
    </div>
  `;
}

function renderSec3(exam, a) {
  return `
    <div class="space-y-6">
      ${exam.reading.map((p, pi) => `
        <div class="space-y-3">
          <div class="card p-5 bg-slate-50 border-indigo-100">
            <h2 class="font-extrabold text-indigo-900 text-base mb-2">${esc(p.title)}</h2>
            <p class="text-sm text-slate-800 leading-relaxed">${esc(p.text)}</p>
          </div>
          ${p.questions.map((q, qi) => {
            const sel = a.reading[`${pi}_${qi}`];
            const show = state.examSubmitted || (state.instantCheck && sel !== undefined);
            return renderMcqCard(q, qi, sel, show, 'pickReading', pi);
          }).join('')}
        </div>
      `).join('')}
      <div class="flex justify-between">
        <button onclick="state.examSection='sec2'; render(); window.scrollTo({top:0,behavior:'smooth'});" class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold">← Phần II</button>
        <button onclick="state.examSection='sec4'; render(); window.scrollTo({top:0,behavior:'smooth'});" class="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold">Sang phần IV: Writing →</button>
      </div>
    </div>
  `;
}

function renderSec4(exam, a) {
  return `
    <div class="space-y-5">
      <div class="card p-5 space-y-4">
        <h2 class="font-extrabold text-slate-900">IV.1 Rearrange the words to make meaningful sentences (1 điểm)</h2>
        ${exam.writingRearrange.map((w, i) => {
          const val = a.writeRearrange[i] || '';
          const placed = a.writeRearrangeTiles[i] || [];
          const show = state.examSubmitted || a.writeRearrangeChecked[i];
          const ok = norm(val) === norm(w.answer);
          const tiles = shuffleDeterministic(w.words.map((word, wi) => ({ word, wi })), `${exam.id}_wr_${i}`);
          return `
            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
              <div class="text-xs font-bold text-slate-500">Câu ${i + 1} — Bấm chọn các thẻ từ theo thứ tự hoặc gõ trực tiếp bên dưới:</div>
              <div class="flex flex-wrap gap-1.5">
                ${tiles.map(t => {
                  const used = placed.includes(t.wi);
                  return `<button type="button" onclick="toggleWordTile(${i}, ${t.wi})" class="word-tile ${used ? 'used' : ''}">${esc(t.word)}</button>`;
                }).join('')}
              </div>
              <div class="flex flex-wrap gap-2 items-center">
                <input type="text" class="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium ${show ? (ok ? 'blank-correct' : 'blank-wrong') : ''}" value="${esc(val)}" placeholder="Nhập hoặc ghép câu hoàn chỉnh..." oninput="setWriteRearrange(${i}, this.value)">
                <button type="button" onclick="clearWriteTiles(${i})" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold">Xóa</button>
                <button type="button" onclick="checkWriteRearrange(${i})" class="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Kiểm tra</button>
              </div>
              ${show ? `
                <div class="explain-box ${ok ? 'is-correct' : 'is-wrong'}">
                  <div class="font-bold">${ok ? '✅ Chính xác!' : '❌ Chưa khớp hoàn toàn.'} Đáp án: <span class="underline">${esc(w.answer)}</span></div>
                  <div class="mt-1"><strong>💡 Giải thích:</strong> ${esc(w.explain)}</div>
                  <div class="mt-1"><strong>🇻🇳 Dịch nghĩa:</strong> ${esc(w.vi)}</div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="card p-5 space-y-4">
        <h2 class="font-extrabold text-slate-900">IV.2 Make meaningful sentences from the given words (1 điểm)</h2>
        ${exam.writingPrompts.map((w, i) => {
          const val = a.writePrompt[i] || '';
          const show = state.examSubmitted || a.writePromptChecked[i];
          const valid = [w.answer, ...(w.alt || [])].map(norm);
          const ok = valid.includes(norm(val));
          return `
            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
              <div class="text-sm font-bold text-indigo-900">${i + 6}. ${esc(w.prompt)}</div>
              <div class="flex flex-wrap gap-2 items-center">
                <input type="text" class="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium ${show ? (ok ? 'blank-correct' : 'blank-wrong') : ''}" value="${esc(val)}" placeholder="Viết câu hoàn chỉnh..." oninput="setWritePrompt(${i}, this.value)">
                <button type="button" onclick="checkWritePrompt(${i})" class="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Kiểm tra</button>
              </div>
              ${show ? `
                <div class="explain-box ${ok ? 'is-correct' : 'is-wrong'}">
                  <div class="font-bold">${ok ? '✅ Tuyệt vời!' : '❌ Đáp án chuẩn:'} <span class="underline">${esc(w.answer)}</span></div>
                  <div class="mt-1"><strong>💡 Giải thích:</strong> ${esc(w.explain)}</div>
                  <div class="mt-1"><strong>🇻🇳 Dịch nghĩa:</strong> ${esc(w.vi)}</div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="flex justify-between">
        <button onclick="state.examSection='sec3'; render(); window.scrollTo({top:0,behavior:'smooth'});" class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold">← Phần III</button>
        <button onclick="state.examSection='sec5'; render(); window.scrollTo({top:0,behavior:'smooth'});" class="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold">Sang phần V: Listening →</button>
      </div>
    </div>
  `;
}

function renderSec5(exam, a) {
  const la = exam.listeningA;
  const lb = exam.listeningB;
  const showLA = state.examSubmitted || a.listenAChecked;
  const laRendered = esc(la.text).replace(/\n/g, '<br>').replace(/\{(\d+)\}/g, (_, n) => {
    const idx = Number(n);
    const val = a.listenA[idx] || '';
    const valid = [la.answers[idx], ...(la.alt?.[idx] || [])].map(norm);
    const ok = valid.includes(norm(val));
    const cls = showLA ? (ok ? 'blank-correct' : 'blank-wrong') : '';
    return `<input type="text" class="blank-input ${cls}" placeholder="(${idx + 1})" value="${esc(val)}" oninput="setListenA(${idx}, this.value)">`;
  });

  return `
    <div class="space-y-5">
      <section class="card p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-extrabold text-slate-900">${esc(la.title)}</h2>
          <button onclick="checkListenA()" class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">Kiểm tra V.A</button>
        </div>
        ${buildAudioPlayer('exam_la_audio', la.audio, la.text.replace(/\{(\d+)\}/g, (_, n) => la.answers[Number(n)]))}
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-loose">${laRendered}</div>
        ${showLA ? `
          <div class="explain-box">
            <div class="font-bold mb-1">💡 Đáp án &amp; Giải thích từng chỗ trống:</div>
            <ul class="list-disc pl-5 space-y-1">
              ${la.answers.map((ans, i) => `<li><strong>(${i + 1}) ${esc(ans)}:</strong> ${esc(la.explain[i])}</li>`).join('')}
            </ul>
            <div class="mt-2 pt-2 border-t border-slate-200"><strong>🇻🇳 Dịch nghĩa:</strong> ${esc(la.vi)}</div>
          </div>
        ` : ''}
      </section>

      <section class="space-y-3">
        <div class="card p-5">
          <h2 class="font-extrabold text-slate-900 mb-3">${esc(lb.title)}</h2>
          ${buildAudioPlayer('exam_lb_audio', lb.audio, '')}
        </div>
        ${lb.questions.map((q, i) => {
          const sel = a.listenB[i];
          const show = state.examSubmitted || (state.instantCheck && sel !== undefined);
          return renderMcqCard(q, i, sel, show, 'pickListenB');
        }).join('')}
      </section>

      <div class="flex justify-between">
        <button onclick="state.examSection='sec4'; render(); window.scrollTo({top:0,behavior:'smooth'});" class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold">← Phần IV</button>
        <button onclick="submitExam()" class="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow">✅ Nộp bài &amp; Xem điểm</button>
      </div>
    </div>
  `;
}

function renderResult(exam) {
  const s = calculateScore(exam);
  const grade = s.total >= 8.5 ? 'Xuất sắc! 🏆' : s.total >= 7 ? 'Khá tốt! 🌟' : s.total >= 5 ? 'Đạt yêu cầu! 💪' : 'Cần ôn thêm nhé! 📚';
  const rows = [
    { label: 'I. Conversation', val: s.s1, max: 2, detail: `Sắp xếp ${s.orderHits}/${exam.conversationOrder.items.length} • Điền từ ${s.fillHits}/${exam.conversationFill.answers.length}`, sec: 'sec1' },
    { label: 'II. Grammar & Vocab', val: s.s2, max: 2, detail: `Đúng ${s.gvHits}/${exam.grammarVocab.length} câu`, sec: 'sec2' },
    { label: 'III. Reading', val: s.s3, max: 2, detail: `Đúng ${s.readHits}/${s.readTotal} câu`, sec: 'sec3' },
    { label: 'IV. Writing', val: s.s4, max: 2, detail: `Sắp xếp ${s.wrHits}/${exam.writingRearrange.length} • Viết câu ${s.wpHits}/${exam.writingPrompts.length}`, sec: 'sec4' },
    { label: 'V. Listening', val: s.s5, max: 2, detail: `Điền từ ${s.laHits}/${exam.listeningA.answers.length} • Trắc nghiệm ${s.lbHits}/${exam.listeningB.questions.length}`, sec: 'sec5' }
  ];
  return `
    <div class="card p-6 space-y-5">
      <div class="text-center space-y-2 py-2">
        <div class="text-sm font-bold uppercase tracking-wider text-indigo-600">Kết quả bài làm</div>
        <div class="text-5xl font-extrabold text-slate-900">${s.total.toFixed(2)} <span class="text-2xl text-slate-400">/ 10</span></div>
        <div class="text-lg font-bold text-emerald-700">${grade}</div>
      </div>
      <div class="space-y-3">
        ${rows.map(r => `
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-bold text-slate-900 text-sm">${r.label}</div>
              <div class="text-xs text-slate-500">${r.detail}</div>
            </div>
            <div class="flex items-center gap-3">
              <div class="font-extrabold text-indigo-700">${r.val.toFixed(2)} / ${r.max}đ</div>
              <button onclick="state.examSection='${r.sec}'; render();" class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-xs font-bold hover:bg-indigo-50">Xem giải thích</button>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="flex flex-wrap justify-center gap-3 pt-2">
        <button onclick="resetCurrentExam()" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold">↺ Làm lại đề này</button>
        <button onclick="state.view='home'; render();" class="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-bold">🏠 Về trang chủ</button>
      </div>
    </div>
  `;
}

// Render Listening Lab
function renderListening() {
  const units = ['All', 'Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'];
  const filtered = state.listenFilter === 'All' ? LISTENING_BANK : LISTENING_BANK.filter(t => t.unit === state.listenFilter);
  const track = filtered.find(t => t.id === state.activeTrackId) || filtered[0] || LISTENING_BANK[0];
  state.activeTrackId = track.id;

  return `
    <main class="app-container py-6 space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 class="text-2xl font-extrabold text-slate-900">🎧 Phòng Luyện Nghe 4 Unit</h1>
          <p class="text-sm text-slate-600">Toàn bộ 13 Track MP3 gốc trích xuất trực tiếp từ 4 slide bài học của bạn, có câu hỏi kiểm tra &amp; giải thích tiếng Việt.</p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${units.map(u => `
            <button onclick="state.listenFilter='${u}'; render();" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${state.listenFilter === u ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${u === 'All' ? 'Tất cả (13)' : u}</button>
          `).join('')}
        </div>
      </div>

      <div class="grid lg:grid-cols-3 gap-5">
        <div class="space-y-2 lg:col-span-1">
          ${filtered.map(t => `
            <button onclick="state.activeTrackId='${t.id}'; render();" class="w-full text-left p-3.5 rounded-xl border transition ${t.id === track.id ? 'bg-indigo-50 border-indigo-400 shadow-sm' : 'bg-white border-slate-200 hover:bg-slate-50'}">
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="badge bg-slate-100 text-slate-700">${esc(t.unit)} • ${esc(t.track)}</span>
                ${t.id === 'u3_t19' ? `<span class="badge bg-amber-100 text-amber-800">Có trong đề Word!</span>` : ''}
              </div>
              <div class="font-bold text-sm text-slate-900 leading-snug">${esc(t.title)}</div>
            </button>
          `).join('')}
        </div>

        <div class="lg:col-span-2 space-y-4">
          <div class="card p-5 space-y-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="badge bg-indigo-100 text-indigo-700">${esc(track.unit)} • ${esc(track.track)}</span>
              <span class="text-xs font-semibold text-slate-500">${esc(track.topic)}</span>
            </div>
            <h2 class="text-lg font-extrabold text-slate-900">${esc(track.title)}</h2>
            ${buildAudioPlayer('lab_audio', track.audio, track.summaryVi)}

            <details class="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <summary class="cursor-pointer text-xs font-bold text-indigo-700">📖 Xem tóm tắt nội dung tiếng Việt &amp; từ vựng trọng tâm (bấm để mở)</summary>
              <p class="text-sm text-slate-700 mt-2 leading-relaxed">${esc(track.summaryVi)}</p>
              <div class="flex flex-wrap gap-1.5 mt-3">
                ${track.keyVocab.map(v => `<span class="text-xs px-2.5 py-1 rounded-lg bg-white border border-slate-200"><strong>${esc(v.en)}</strong>: ${esc(v.vi)}</span>`).join('')}
              </div>
            </details>
          </div>

          <div class="space-y-3">
            ${track.questions.map((q, qi) => {
              const key = `${track.id}_${qi}`;
              const sel = state.listenAnswers[key];
              const show = sel !== undefined;
              return renderMcqCard(q, qi, sel, show, 'pickLabQ', `'${track.id}'`);
            }).join('')}
          </div>
        </div>
      </div>
    </main>
  `;
}

// Render Knowledge Summary
function renderKnowledge() {
  const q = state.knowledgeSearch.toLowerCase().trim();
  const list = KNOWLEDGE_BASE.filter(u => state.knowledgeFilter === 'all' || u.id === state.knowledgeFilter);

  return `
    <main class="app-container py-6 space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 class="text-2xl font-extrabold text-slate-900">📚 Tổng Kết Kiến Thức Chi Tiết (Units 1–4)</h1>
          <p class="text-sm text-slate-600">Toàn bộ Ngữ pháp, Từ vựng, Wordbuilding, Phát âm và các bẫy hay gặp trong đề thi CB1.</p>
        </div>
        <input type="text" value="${esc(state.knowledgeSearch)}" oninput="state.knowledgeSearch=this.value; render();" placeholder="🔎 Tìm nhanh (vd: -ed, pick up, mustn't...)" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm w-full sm:w-64">
      </div>

      <div class="flex flex-wrap gap-1.5">
        <button onclick="state.knowledgeFilter='all'; render();" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${state.knowledgeFilter === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'}">Tất cả</button>
        ${KNOWLEDGE_BASE.map(u => `
          <button onclick="state.knowledgeFilter='${u.id}'; render();" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${state.knowledgeFilter === u.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'}">${esc(u.unit)}</button>
        `).join('')}
      </div>

      <div class="space-y-5">
        ${list.map(u => {
          const matchedSections = q
            ? u.sections.filter(s => (s.title + ' ' + s.html).toLowerCase().includes(q))
            : u.sections;
          if (matchedSections.length === 0) return '';
          return `
            <section class="card p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 class="text-lg font-extrabold text-slate-900">${esc(u.unit)}</h2>
                <span class="badge bg-${u.color}-100 text-${u.color}-700">${esc(u.badge)}</span>
              </div>
              <div class="space-y-4">
                ${matchedSections.map(s => `
                  <div>
                    <h3 class="font-bold text-indigo-900 text-sm sm:text-base mb-2">${esc(s.title)}</h3>
                    <div class="overflow-x-auto">${s.html}</div>
                  </div>
                `).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>
    </main>
  `;
}

// Deploy modal
function renderDeployModal() {
  if (!state.showDeployModal) return '';
  return `
    <div class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4" onclick="state.showDeployModal=false; render();">
      <div class="card max-w-lg w-full p-6 space-y-4" onclick="event.stopPropagation()">
        <div class="flex items-center justify-between">
          <h3 class="font-extrabold text-lg text-slate-900">☁️ Hướng dẫn up lên GitHub Pages</h3>
          <button onclick="state.showDeployModal=false; render();" class="w-8 h-8 rounded-lg hover:bg-slate-100 font-bold">✕</button>
        </div>
        <ol class="list-decimal pl-5 text-sm text-slate-700 space-y-2 leading-relaxed">
          <li><strong>Giải nén file zip</strong> <code>on-thi-tieng-anh-cb1-github.zip</code> ra máy tính. Đảm bảo thấy đủ <code>index.html</code>, <code>styles.css</code>, <code>data.js</code>, <code>app.js</code> và thư mục <code>audio/</code>.</li>
          <li>Lên <strong>GitHub.com</strong> → bấm <strong>New repository</strong> → đặt tên (vd: <code>on-thi-cb1</code>) → chọn <strong>Public</strong> → bấm <strong>Create repository</strong>.</li>
          <li>Bấm <strong>uploading an existing file</strong> → kéo thả toàn bộ các file &amp; thư mục <code>audio/</code> vào → bấm <strong>Commit changes</strong>.</li>
          <li>Vào tab <strong>Settings → Pages</strong> → ở mục Branch chọn <strong>main</strong> + <strong>/(root)</strong> → bấm <strong>Save</strong>. Sau khoảng 1 phút bạn sẽ có link web để mở trên điện thoại &amp; chia sẻ cho cả lớp!</li>
        </ol>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
          💡 Vì mỗi file MP3 đều nhỏ hơn 3MB (tổng ~20MB), bạn up trực tiếp qua web GitHub hoàn toàn mượt mà!
        </div>
      </div>
    </div>
  `;
}

// Event handlers (global for inline onclick)
window.moveOrderItem = function(idx, delta) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  const next = idx + delta;
  if (next < 0 || next >= a.convOrder.length) return;
  [a.convOrder[idx], a.convOrder[next]] = [a.convOrder[next], a.convOrder[idx]];
  a.convOrderChecked = false;
  render();
};

window.checkConvOrder = function() {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.convOrderChecked = true;
  const expected = exam.conversationOrder.items.map(x => x.id);
  const ok = a.convOrder.every((id, i) => id === expected[i]);
  playTone(ok ? 'correct' : 'wrong');
  render();
};

window.solveConvOrder = function() {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.convOrder = exam.conversationOrder.items.map(x => x.id);
  a.convOrderChecked = true;
  render();
};

window.setConvFill = function(idx, val) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.convFill[idx] = val;
};

window.checkConvFill = function() {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.convFillChecked = true;
  const ok = exam.conversationFill.answers.every((ans, i) => norm(a.convFill[i]) === norm(ans));
  playTone(ok ? 'correct' : 'wrong');
  render();
};

window.pickGV = function(i, oi) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.gv[i] = oi;
  if (state.instantCheck) {
    const ok = oi === exam.grammarVocab[i].answer;
    if (ok) { state.xp += 10; state.streak++; saveProgress(); } else { state.streak = 0; }
    playTone(ok ? 'correct' : 'wrong');
  }
  render();
};

window.pickReading = function(pi, qi, oi) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.reading[`${pi}_${qi}`] = oi;
  if (state.instantCheck) {
    const ok = oi === exam.reading[pi].questions[qi].answer;
    if (ok) { state.xp += 10; saveProgress(); }
    playTone(ok ? 'correct' : 'wrong');
  }
  render();
};

window.toggleWordTile = function(i, wi) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  const placed = a.writeRearrangeTiles[i];
  const pos = placed.indexOf(wi);
  if (pos >= 0) placed.splice(pos, 1);
  else placed.push(wi);
  a.writeRearrange[i] = placed.map(k => exam.writingRearrange[i].words[k]).join(' ');
  a.writeRearrangeChecked[i] = false;
  render();
};

window.clearWriteTiles = function(i) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.writeRearrangeTiles[i] = [];
  a.writeRearrange[i] = '';
  a.writeRearrangeChecked[i] = false;
  render();
};

window.setWriteRearrange = function(i, val) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.writeRearrange[i] = val;
};

window.checkWriteRearrange = function(i) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.writeRearrangeChecked[i] = true;
  const ok = norm(a.writeRearrange[i]) === norm(exam.writingRearrange[i].answer);
  playTone(ok ? 'correct' : 'wrong');
  render();
};

window.setWritePrompt = function(i, val) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.writePrompt[i] = val;
};

window.checkWritePrompt = function(i) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.writePromptChecked[i] = true;
  const w = exam.writingPrompts[i];
  const valid = [w.answer, ...(w.alt || [])].map(norm);
  const ok = valid.includes(norm(a.writePrompt[i]));
  playTone(ok ? 'correct' : 'wrong');
  render();
};

window.setListenA = function(idx, val) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.listenA[idx] = val;
};

window.checkListenA = function() {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.listenAChecked = true;
  const ok = exam.listeningA.answers.every((ans, i) => {
    const valid = [ans, ...(exam.listeningA.alt?.[i] || [])].map(norm);
    return valid.includes(norm(a.listenA[i]));
  });
  playTone(ok ? 'correct' : 'wrong');
  render();
};

window.pickListenB = function(i, oi) {
  const exam = getActiveExam();
  const a = getExamAns(exam);
  a.listenB[i] = oi;
  if (state.instantCheck) {
    const ok = oi === exam.listeningB.questions[i].answer;
    if (ok) { state.xp += 10; saveProgress(); }
    playTone(ok ? 'correct' : 'wrong');
  }
  render();
};

window.pickLabQ = function(trackId, qi, oi) {
  const track = LISTENING_BANK.find(t => t.id === trackId);
  if (!track) return;
  state.listenAnswers[`${trackId}_${qi}`] = oi;
  const ok = oi === track.questions[qi].answer;
  if (ok) { state.xp += 10; saveProgress(); }
  playTone(ok ? 'correct' : 'wrong');
  render();
};

function render() {
  const root = document.getElementById('app');
  if (!root) return;
  let mainHtml = '';
  if (state.view === 'home') mainHtml = renderHome();
  else if (state.view === 'exam') mainHtml = renderExam();
  else if (state.view === 'listening') mainHtml = renderListening();
  else if (state.view === 'knowledge') mainHtml = renderKnowledge();

  root.innerHTML = renderHeader() + mainHtml + `
    <footer class="app-container py-6 text-center text-xs text-slate-400">
      Web Game Ôn Thi Tiếng Anh CB1 • Units 1–4 • Tích hợp 13 Track Audio gốc • Giải thích &amp; dịch Tiếng Việt đầy đủ
    </footer>
  ` + renderDeployModal();
}

window.addEventListener('DOMContentLoaded', () => {
  loadSaved();
  render();
});
