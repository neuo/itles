// 界面层。只读数据、提交作答；判定和记录以教练复核为准。

const view = document.getElementById('view');
const ICON = { ok: '✅', wrong: '❌', warn: '⚠️' };
let overview = null;
let bootBuild = null; // 这个页面加载时的网页版本；版本变了就自己刷新

// ---------- 小工具 ----------

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === 'onclick') e.onclick = v;
    else if (k === 'html') e.innerHTML = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) if (kid !== null && kid !== undefined && kid !== false) e.append(kid);
  return e;
}
async function api(path, opts) {
  const r = await fetch(path, opts);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || '请求失败 ' + r.status);
  return j;
}
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
const showIpa = (ipa) => '/' + ipa.replace(/\./g, '') + '/';

// ---------- 发音 ----------

const player = new Audio();
// onFail：这个地址放不出来时改走的后路。没给就什么都不做。
function playUrl(url, rate = 1, onFail) {
  speechSynthesis.cancel();
  player.onerror = () => { player.onerror = null; if (onFail) onFail(); };
  player.src = url;
  player.preservesPitch = true;
  player.playbackRate = rate;
  player.play().catch(() => {});
}
function ttsUrl(ipa, { stress, slow } = {}) {
  const q = new URLSearchParams({ ipa });
  if (stress) q.set('stress', stress);
  if (slow) q.set('slow', '1');
  return '/api/tts?' + q;
}
function speakText(word, rate = 1) {
  player.pause();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(word);
  u.lang = 'en-US';
  const vs = speechSynthesis.getVoices().filter((v) => v.lang === 'en-US');
  const v = vs.find((x) => /Samantha/.test(x.name)) || vs[0];
  if (v) u.voice = v;
  u.rate = rate;
  speechSynthesis.speak(u);
}
// 真词：真人录音 → 放不出来就系统合成音 → 再不行按音标合成。假词、同形不同读的词（ipaAudio）：按音标合成。
// label：一个小标签，写上刚才放的是哪一种声音。
async function playItem(it, slow, label) {
  const say = (t) => { if (label) label.textContent = t; };
  const byIpa = () => { say('按音标合成'); playUrl(ttsUrl(it.ipa, { slow })); };
  if (it.pseudo || it.ipaAudio) return byIpa(); // record 名 / 动这类词，录音可能是另一个读法
  const synth = () => {
    if (speechSynthesis.getVoices().some((v) => v.lang === 'en-US')) { say('系统合成音'); speakText(it.word, slow ? 0.6 : 1); }
    else if (it.ipa) byIpa();
    else say('放不出来');
  };
  say('…');
  const d = await api('/api/word?w=' + encodeURIComponent(it.word.toLowerCase())).catch(() => ({}));
  if (d.us) { say('真人录音'); playUrl(d.us, slow ? 0.6 : 1, synth); }
  else synth();
}

// ---------- 迷你 Markdown ----------

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function inline(s) {
  return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
function mdTable(rows) {
  const cells = (r) => r.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
  const head = cells(rows[0]);
  const body = rows.slice(/^\|[\s:|-]+\|?\s*$/.test(rows[1] || '') ? 2 : 1).map(cells);
  const blankHead = head.every((c) => !c);
  return '<table>' + (blankHead ? '' : '<thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead>') +
    '<tbody>' + body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
}
function md(text) {
  const lines = text.split('\n');
  const lists = [];
  let html = '';
  const closeLists = (to = -1) => {
    while (lists.length && lists[lists.length - 1].indent > to) html += '</li></' + lists.pop().type + '>';
  };
  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    let m;
    if (/^\s*$/.test(line)) { closeLists(); i++; continue; }
    if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      closeLists();
      const idm = m[2].match(/^([SP]\d+)\s*·/);
      html += `<h${m[1].length}${idm ? ` id="rule-${idm[1]}"` : ''}>${inline(m[2])}</h${m[1].length}>`;
      i++; continue;
    }
    if (/^---+\s*$/.test(line)) { closeLists(); html += '<hr>'; i++; continue; }
    if (line.startsWith('|')) {
      closeLists();
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      html += mdTable(rows); continue;
    }
    if (line.startsWith('>')) {
      closeLists();
      const buf = [];
      while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, ''));
      html += '<blockquote>' + buf.map(inline).join('<br>') + '</blockquote>'; continue;
    }
    if ((m = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/))) {
      const indent = m[1].length;
      const type = /\d/.test(m[2]) ? 'ol' : 'ul';
      closeLists(indent);
      const top = lists[lists.length - 1];
      if (top && top.indent === indent) html += '</li><li>' + inline(m[3]);
      else { html += `<${type}><li>` + inline(m[3]); lists.push({ indent, type }); }
      i++; continue;
    }
    if (lists.length && /^\s+\S/.test(line)) { html += '<br>' + inline(line.trim()); i++; continue; }
    closeLists();
    const buf = [lines[i++]];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,4}\s|\||>|---|\s*([-*]|\d+\.)\s)/.test(lines[i])) buf.push(lines[i++]);
    html += '<p>' + buf.map(inline).join('<br>') + '</p>';
  }
  closeLists();
  return html;
}
// 不缓存：教练随时会往 rules.md 里加新规则，缓存住就会显示旧的
const loadRules = () => api('/api/rules');
function ruleSection(markdown, id) {
  const lines = markdown.split('\n');
  const start = lines.findIndex((l) => l.startsWith(`### ${id} ·`));
  if (start < 0) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) if (/^#{1,3}\s/.test(lines[i])) { end = i; break; }
  return lines.slice(start, end).join('\n');
}
const whereTag = (it) => h('span', { class: 'tag' }, it.n ? `第 ${it.n} 次 · ${it.partLabel}` : it.partLabel);
const ruleTag = (id) => id ? h('button', { class: 'tag rule', title: overview?.titles?.[id] || '', onclick: () => { location.hash = '#/rules/' + id; } }, id) : null;

// ---------- 题目：作答 ----------

// 读音题的选项是音标：显示时和 ipa 一样，去掉音节之间的点、套上斜杠
const optsOf = (it) => (it.type === 'stress' ? it.syllables : it.type === 'read' ? it.options.map(showIpa) : it.options);
const TYPE_HINT = { stress: '点重读的那个音节', read: '选读音', spell: '选拼写' };

function itemForm(it, no, draft, onChange) {
  const choices = h('div', { class: 'choices' });
  const dunno = h('button', { class: 'ghost mini' }, '不知道');
  const cb = h('input', { type: 'checkbox' });
  const paint = () => {
    const d = draft[it.id];
    [...choices.children].forEach((b, i) => b.classList.toggle('on', !!d && d.choice === i + 1));
    dunno.classList.toggle('on', !!d && d.choice === null);
    cb.checked = !!d?.unsure;
  };
  optsOf(it).forEach((txt, i) => {
    choices.append(h('button', {
      class: 'chip' + (it.type === 'stress' ? ' syl' : ''),
      onclick: () => { draft[it.id] = { choice: i + 1, unsure: !!draft[it.id]?.unsure }; paint(); onChange(); },
    }, txt));
  });
  dunno.onclick = () => { draft[it.id] = { choice: null, unsure: false }; paint(); onChange(); };
  cb.onchange = () => { if (draft[it.id]) { draft[it.id].unsure = cb.checked; onChange(); } else cb.checked = false; };
  paint();
  const head = h('div', { class: 'item-head' },
    h('span', { class: 'no' }, no + '.'),
    h('span', { class: 'word' }, it.prompt || it.word || '听音，选拼写'),
    it.pseudo && h('span', { class: 'tag' }, '假词'),
    it.promptAudio && h('button', { class: 'mini', onclick: () => playUrl(`/api/session/${it.session}/audio/${it.id}`) }, '▶ 听'),
    h('span', { class: 'muted small' }, TYPE_HINT[it.type] || ''));
  return h('div', { class: 'item' }, head, choices,
    h('div', { class: 'under' }, h('label', {}, cb, '没把握'), dunno));
}

function partForm(s, part, onDone) {
  const key = 'phonics-draft-' + s.n;
  const draft = store.get(key, {});
  const counter = h('span', { class: 'muted small' });
  const btn = h('button', { class: 'primary' }, '提交' + part.label);
  const msg = h('span', { class: 'err small' });
  const refresh = () => {
    const done = part.items.filter((it) => draft[it.id]).length;
    counter.textContent = `已答 ${done} / ${part.items.length}`;
    btn.disabled = done < part.items.length;
    store.set(key, draft);
  };
  btn.onclick = async () => {
    btn.disabled = true;
    const answers = {};
    for (const it of part.items) answers[it.id] = draft[it.id];
    try {
      await api(`/api/session/${s.n}/submit`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ part: part.key, answers }),
      });
      store.del(key);
      scrollTarget = 'part-' + part.key;
      onDone();
    } catch (e) { msg.textContent = e.message; btn.disabled = false; }
  };
  const box = h('section', {},
    h('h2', {}, `${part.label}（${part.items.length} 题）`),
    h('p', { class: 'muted small' }, '每个词先出声读一遍，再选。不查词典。'),
    part.items.map((it, i) => itemForm({ ...it, session: s.n }, i + 1, draft, refresh)),
    h('div', { class: 'row' }, btn, counter, msg));
  refresh();
  return box;
}

// ---------- 题目：结果 ----------

function itemResult(it, no, extraTags = []) {
  const opts = optsOf(it);
  const mine = it.my?.choice ?? null;
  const cells = opts.map((txt, i) => h('span', {
    class: i + 1 === it.answer ? 'good' : (i + 1 === mine ? 'bad' : ''),
  }, txt));
  const mineText = !it.my ? '（没有作答）' : mine === null ? '不知道' : opts[mine - 1];
  const src = h('span', { class: 'muted small' });
  const audio = h('div', { class: 'row audio' },
    h('button', { class: 'mini', onclick: () => playItem(it, false, src) }, '▶ 听'),
    h('button', { class: 'mini', onclick: () => playItem(it, true, src) }, '▶ 慢速'),
    src);
  if (it.type === 'stress' && it.ipa && it.verdict === 'wrong' && mine) {
    audio.append(
      h('span', { class: 'muted small' }, '对比（合成音）：'),
      h('button', { class: 'mini', onclick: () => playUrl(ttsUrl(it.ipa, { stress: mine })) }, `▶ 你选的：重读 ${opts[mine - 1]}`),
      h('button', { class: 'mini', onclick: () => playUrl(ttsUrl(it.ipa)) }, `▶ 正确的：重读 ${opts[it.answer - 1]}`));
  }
  if (it.type === 'read' && it.verdict === 'wrong' && mine) {
    audio.append(
      h('span', { class: 'muted small' }, '对比（合成音）：'),
      h('button', { class: 'mini', onclick: () => playUrl(ttsUrl(it.options[mine - 1])) }, `▶ 你选的 ${opts[mine - 1]}`),
      h('button', { class: 'mini', onclick: () => playUrl(ttsUrl(it.options[it.answer - 1])) }, `▶ 正确的 ${opts[it.answer - 1]}`));
  }
  return h('div', { class: 'item ' + (it.verdict || '') },
    h('div', { class: 'item-head' },
      h('span', {}, ICON[it.verdict] || ''),
      no && h('span', { class: 'no' }, no + '.'),
      h('span', { class: 'word' }, it.prompt || it.word),
      it.pseudo && h('span', { class: 'tag' }, '假词'),
      ruleTag(it.rule),
      it.my?.unsure && h('span', { class: 'tag warn' }, '没把握'),
      it.verdict && !it.final && h('span', { class: 'tag warn' }, '待教练复核'),
      extraTags),
    h('div', { class: 'syls' }, cells),
    h('div', { class: 'small muted' },
      `你选：${mineText}`,
      it.my?.raw ? `（对话里写的「${it.my.raw}」）` : '',
      ` · 正确：${opts[it.answer - 1]}`,
      it.ipa && it.type !== 'read' ? h('span', { class: 'ipa' }, '　' + showIpa(it.ipa)) : ''), // 读音题的「正确」已经是音标
    it.trap && h('div', { class: 'trap' }, h('strong', {}, `你选的 ${opts[mine - 1]} 为什么不对：`), it.trap),
    it.explain && h('div', { class: 'explain' }, it.trap ? h('strong', {}, `正确的是 ${opts[it.answer - 1]}：`) : null, it.explain),
    it.note && h('div', { class: 'coach' }, '教练：' + it.note),
    audio);
}
function partResult(part) {
  const ok = part.items.filter((it) => it.verdict !== 'wrong').length;
  return h('section', { id: 'part-' + part.key },
    h('h2', {}, `${part.label}：${ok} / ${part.items.length}`),
    part.items.map((it, i) => itemResult(it, i + 1)));
}

// ---------- 规则池 ----------

function poolPanel() {
  const p = overview.pool;
  const ladder = p.ladder || [1, 2, 4, 8];
  const rows = (p.rules || []).map((r) => h('tr', {},
    h('td', {}, ruleTag(r.id), ' ', overview.titles[r.id] || ''),
    h('td', {}, h('span', { class: 'boxes' }, ladder.map((b) => h('i', { class: b <= r.box ? 'on' : '' }))), ` 第 ${r.box} 格`),
    h('td', {}, `第 ${r.nextDue} 次`),
    h('td', {}, (r.log || []).map((l) => `第${l.n}次${l.kind === 'recheck' ? '复检' : '练习'}${{ ok: '✅', hold: '➖', wrong: '❌' }[l.result]}`).join(' ') || '—')));
  return h('section', {},
    h('h2', {}, '规则池'),
    h('p', { class: 'muted small' }, `已复核 ${p.session} 次。格子 ${ladder.join(' → ')} 是距离下次复检的最少次数；最后一格再对一次就毕业。✅ 升一格 · ➖ 全对但有没把握的，原地不动 · ❌ 回第 1 格。`),
    rows.length
      ? h('table', {}, h('thead', {}, h('tr', {}, ['规则', '在第几格', '下次最早', '记录'].map((t) => h('th', {}, t)))), h('tbody', {}, rows))
      : h('p', { class: 'muted' }, '池里还没有规则。'),
    (p.graduated || []).length ? h('p', { class: 'small' }, '已毕业：' + p.graduated.map((g) => `${g.id} ${overview.titles[g.id] || ''}`).join('、')) : null);
}

// ---------- 页面：练习 ----------

function reviewBlock(s) {
  if (!s.review) return null;
  const list = (title, arr) => arr.length ? [h('h3', {}, title), h('ul', {}, arr.map((t) => h('li', {}, t)))] : [];
  return h('section', { class: 'card' },
    h('h2', { style: 'margin-top:0' }, '教练复核'),
    list('小结', s.review.summary),
    list('规则池的变化', s.review.pool),
    s.review.qa.length ? [h('h3', {}, '你问的问题'), s.review.qa.map((x) => h('p', {}, h('strong', {}, x.q), h('br'), x.a))] : null);
}

async function sessionBody(s, { live }) {
  const out = [];
  const rerender = () => render();
  const recheck = s.parts.find((p) => p.key === 'recheck');
  const practice = s.parts.find((p) => p.key === 'practice');

  if (recheck) out.push(recheck.submitted ? partResult(recheck) : partForm(s, recheck, rerender));

  if (s.gate === 'hold') {
    out.push(h('div', { class: 'banner warn' },
      '复检错了一半以上，这次先不讲新规则。回对话告诉教练：', h('strong', {}, `「第 ${s.n} 次复检做完了」`), '，教练会把错的规则重讲一遍。'));
  }

  const canGoOn = !recheck || (recheck.submitted && s.gate !== 'hold');
  const teach = s.gate === 'reteach' ? s.reteach : (s.newRule ? [s.newRule] : []);
  if (canGoOn && teach.length) {
    const { markdown } = await loadRules();
    const missing = teach.filter((id) => !ruleSection(markdown, id));
    const readKey = `phonics-read-${s.n}`;
    const seen = !missing.length && (!live || practice?.submitted || store.get(readKey, false));
    out.push(h('section', {},
      h('h2', {}, s.gate === 'reteach' ? '重讲' : '新规则'),
      s.gate === 'reteach' && h('p', { class: 'muted' }, '复检错了一半以上，这次不讲新规则。把下面的规则再看一遍，然后做针对它们的练习。'),
      teach.map((id) => {
        const sec = ruleSection(markdown, id);
        return sec ? h('div', { class: 'card md', html: md(sec) })
          : h('div', { class: 'banner warn' }, `${id} 的规则正文没取到。先刷新页面；还是没有，回对话告诉教练。练习要等正文出来再做。`);
      }),
      !seen && !missing.length && h('div', { class: 'row' },
        h('button', { class: 'primary', onclick: () => { store.set(readKey, true); rerender(); } }, '看完了，开始练习'),
        h('span', { class: 'muted small' }, '有疑问可以先回对话问教练。'))));
    if (!seen) return out;
  }

  if (canGoOn && practice && !practice.locked) {
    out.push(practice.submitted ? partResult(practice) : partForm(s, practice, rerender));
  }
  return out;
}

async function viewPractice() {
  const out = [];
  const waiting = overview.waiting;
  const target = overview.open ?? waiting[waiting.length - 1] ?? null;
  for (const n of waiting) {
    out.push(h('div', { class: 'banner good' },
      `第 ${n} 次已经做完，等教练复核。回对话说一句：`, h('strong', {}, `「第 ${n} 次做完了」`),
      n !== target ? [' ', h('a', { href: `#/log/${n}` }, '看我的作答')] : null));
  }
  if (target === null) {
    out.push(h('div', { class: 'card' },
      h('h1', {}, '现在没有待做的练习'),
      h('p', { class: 'muted' }, '回对话说「开始下一次」，教练出好题，这里就会出现。也可以直接在对话里作答，结果一样会记到这里。'),
      h('p', { class: 'muted' }, '想多练几道讲过的规则，去 ', h('a', { href: '#/drill' }, '加练'), '：一次一题，答完当场讲对错。')));
    out.push(poolPanel());
    return out;
  }
  const s = await api('/api/session/' + target);
  out.push(h('h1', {}, `第 ${s.n} 次`), s.note && h('p', { class: 'muted' }, s.note));
  out.push(...await sessionBody(s, { live: true }));
  out.push(poolPanel());
  return out;
}

// ---------- 页面：加练 ----------
// 一次一题：选 → 确定 → 当场看对错和错因 → 下一题。键盘：数字键选，回车确定 / 下一题。

let drillLast = null; // 刚答完、正在看结果的那道题

function drillStatsLine(d) {
  const per = Object.entries(d.byRule).filter(([, r]) => r.done)
    .map(([id, r]) => h('span', { title: d.titles[id] || '' }, ruleTag(id), ` ${r.ok} / ${r.done}`));
  return h('div', { class: 'card' },
    h('div', { class: 'stats' },
      h('strong', {}, `已做 ${d.done} / ${d.total}`),
      d.done ? h('span', {}, `✅ ${d.ok}　❌ ${d.wrong}`) : null,
      per.length ? [h('span', { class: 'muted small' }, '按规则（对 / 做过）'), per] : null),
    h('div', { class: 'meter' }, h('i', { style: `width:${d.total ? Math.round(d.done / d.total * 100) : 0}%` })),
    h('div', { class: 'muted small' }, '只出讲过的规则，混着出，不提示是哪一条。每道题只做一次，对错都记下来，教练出下一次题时会看。加练不改规则池。'));
}

function drillQuestion(it, no) {
  const draft = { choice: undefined, unsure: false };
  const opts = optsOf(it);
  const choices = h('div', { class: 'choices' });
  const dunno = h('button', { class: 'ghost mini' }, '不知道');
  const cb = h('input', { type: 'checkbox' });
  const go = h('button', { class: 'primary', disabled: true }, '确定');
  const msg = h('span', { class: 'err small' });
  const paint = () => {
    [...choices.children].forEach((b, i) => b.classList.toggle('on', draft.choice === i + 1));
    dunno.classList.toggle('on', draft.choice === null);
    go.disabled = draft.choice === undefined;
  };
  const pick = (c) => { draft.choice = c; paint(); };
  opts.forEach((txt, i) => choices.append(h('button', { class: 'chip' + (it.type === 'stress' ? ' syl' : ''), onclick: () => pick(i + 1) }, txt)));
  dunno.onclick = () => pick(null);
  let sending = false;
  const submit = async () => {
    if (draft.choice === undefined || sending) return;
    sending = true;
    go.disabled = true;
    try {
      const r = await api('/api/drill/answer', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: it.id, choice: draft.choice, unsure: cb.checked }),
      });
      drillLast = r.result;
      render();
    } catch (e) { msg.textContent = e.message; sending = false; paint(); }
  };
  go.onclick = submit;
  document.onkeydown = (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = Number(e.key);
    if (Number.isInteger(k) && k >= 1 && k <= opts.length) pick(k);
    else if (e.key === 'Enter') { e.preventDefault(); submit(); }
  };
  return h('div', { class: 'item' },
    h('div', { class: 'item-head' },
      h('span', { class: 'no' }, `第 ${no} 题`),
      h('span', { class: 'word' }, it.prompt || it.word || '听音，选拼写'),
      it.pseudo && h('span', { class: 'tag' }, '假词'),
      it.promptAudio && h('button', { class: 'mini', onclick: () => playUrl(`/api/drill/audio/${it.id}`) }, '▶ 听'),
      h('span', { class: 'muted small' }, TYPE_HINT[it.type] || '')),
    h('p', { class: 'muted small' }, '先出声读一遍，再选。'),
    choices,
    h('div', { class: 'under' }, h('label', {}, cb, '没把握'), dunno),
    h('div', { class: 'row', style: 'margin-top:12px' }, go, msg,
      h('span', { class: 'muted small' }, '键盘：', h('kbd', {}, '1'), '–', h('kbd', {}, String(opts.length)), ' 选，', h('kbd', {}, '回车'), ' 确定')));
}

async function viewDrill() {
  const d = await api('/api/drill');
  const out = [h('h1', {}, '加练'), drillStatsLine(d)];
  if (!d.total) {
    out.push(h('p', { class: 'muted' }, '题库还是空的。回对话让教练出一批。'));
    return out;
  }
  if (drillLast) {
    const r = drillLast;
    const next = () => { drillLast = null; render(); };
    const btn = d.item ? h('button', { class: 'primary', onclick: next }, '下一题 →') : null;
    out.push(
      h('p', { class: 'verdict ' + r.verdict }, r.verdict === 'ok' ? (r.my.unsure ? '对了（你标了没把握）' : '对了') : (r.my.choice === null ? '这题你选了「不知道」' : '不对')),
      itemResult(r, null),
      btn && h('div', { class: 'row' }, btn, h('span', { class: 'muted small' }, h('kbd', {}, '回车'), ' 下一题')));
    document.onkeydown = (e) => { if (e.key === 'Enter' && btn && !e.repeat && !e.metaKey && !e.ctrlKey) { e.preventDefault(); next(); } };
  } else if (d.item) {
    out.push(drillQuestion(d.item, d.done + 1));
  }
  if (!d.item) {
    out.push(h('div', { class: 'banner good' }, '题库里的题都做完了。回对话说一句：', h('strong', {}, '「加练做完了，再出一批」'), '。'));
  }
  const past = d.history.filter((x) => x.id !== drillLast?.id);
  if (past.length) {
    out.push(h('details', {},
      h('summary', {}, `做过的题（${past.length}）`),
      past.map((x) => itemResult(x, null))));
  }
  return out;
}

// ---------- 页面：规则 ----------

// 音标、例词、整词美音。试听只传音标，例词仅供阅读。
const US_IPA = [
  ['短元音', 'ɪ sit sɪt|e bed bed|æ cat kæt|ʌ cup kʌp|ʊ put pʊt|ə about ə.ˈbaʊt'],
  ['长元音', 'iː see siː|uː too tuː|ɑː hot hɑːt|ɔː law lɔː|ɜː fur fɜːr'],
  ['双元音', 'eɪ say seɪ|aɪ my maɪ|ɔɪ boy bɔɪ|aʊ now naʊ|əʊ go ɡəʊ'],
  ['元音 + r', 'ɑːr car kɑːr|ɔːr door dɔːr|ɜːr bird bɜːrd|ər mother ˈmʌ.ðər|ɪr near nɪr|er hair her|ʊr pure pjʊr|aɪər fire ˈfaɪər'],
  ['辅音', 'p pen pen|b bad bæd|t tea tiː|d did dɪd|k cat kæt|ɡ get ɡet|f fall fɔːl|v van væn|θ thin θɪn|ð this ðɪs|s see siː|z zoo zuː|ʃ shoe ʃuː|ʒ vision ˈvɪ.ʒn|tʃ chain tʃeɪn|dʒ jam dʒæm|m man mæn|n now naʊ|ŋ sing sɪŋ|l leg leɡ|r red red|h hat hæt|j yes jes|w wet wet'],
  ['其他常用符号', 'i happy ˈhæ.pi|ˈ 主重音|ˌ 次重音|ː 长音'],
];
function americanIpaChart() {
  const status = h('span', { role: 'status', class: 'small' });
  let timer;
  async function copy(symbol) {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(symbol);
      status.textContent = '已复制 ' + symbol;
    } catch {
      status.textContent = '请手动复制 ' + symbol;
    }
    timer = setTimeout(() => { status.textContent = ''; }, 2400);
  }
  function entry(value) {
    const [symbol, word, ipa] = value.split(' ');
    const listen = () => playUrl(ttsUrl(symbol, { slow: true }), 1, () => {
      clearTimeout(timer);
      status.textContent = '暂时无法播放 /' + symbol + '/';
      timer = setTimeout(() => { status.textContent = ''; }, 2400);
    });
    return h('div', { class: 'ipa-cell' },
      ipa && h('button', { class: 'ipa-sound', 'aria-label': '听音标 ' + symbol,
        disabled: !overview.tts, onclick: listen }, symbol, h('small', {}, ' ▷')),
      ipa ? h('span', { class: 'ipa-example' }, word, h('small', {}, showIpa(ipa)))
        : h('span', { class: 'ipa-example' }, symbol + ' ' + word),
      h('button', { class: 'ipa-copy', 'aria-label': '复制 ' + symbol, title: '复制音标',
        onclick: () => copy(symbol) }, '⧉'));
  }
  return h('details', { class: 'card ipa-chart', open: true },
    h('summary', {}, '美音音标表', h('small', {}, 'Oxford · US')),
    h('p', { class: 'small muted' }, '点音标听单音，点 ⧉ 复制。例词仅供对照。'),
    !overview.tts && h('p', { class: 'err' }, '美音合成服务暂不可用。'),
    ...US_IPA.map(([label, values]) => h('section', {},
      h('h3', {}, label), h('div', { class: 'ipa-grid' }, values.split('|').map(entry)))),
    h('p', { class: 'small muted' }, '美音保留元音后的 r。ɜː 在这里和 r 一起读。go 的 /əʊ/ 也常写作 /oʊ/。'),
    h('div', { class: 'ipa-notice' }, status));
}

async function viewRules(arg) {
  const { markdown, titles } = await loadRules();
  const ids = Object.keys(titles);
  const active = ids.includes(arg) ? arg : '';
  const href = id => id ? '#/rules/' + id : '#/rules';
  const tabs = h('nav', { class: 'row rule-tabs', 'aria-label': '规则选择' },
    ['', ...ids].map(id => h('a', {
      href: href(id), 'aria-current': id === active ? 'page' : null,
    }, id ? `${id} ${titles[id]}` : '总览')));
  const content = active ? ruleSection(markdown, active)
    : markdown.split(/^### [SP]\d+ ·/m, 1)[0].replace(/^## 正文\s*$/m, '## 基础知识');
  const body = content ? h('article', { class: 'md rule-content', html: md(content) })
    : h('p', { class: 'err' }, '暂时没有这条规则的正文。');
  if (!active) return [tabs, americanIpaChart(), body];
  const index = ids.indexOf(active);
  const prev = ids[index - 1], next = ids[index + 1];
  return [tabs, body, h('nav', { class: 'rule-pager', 'aria-label': '切换规则' },
    prev && h('a', { href: href(prev) }, '← ' + prev),
    h('a', { href: href('') }, '总览'),
    next && h('a', { href: href(next) }, next + ' →'))];
}

// ---------- 页面：错题 ----------

async function viewMistakes() {
  const { items, titles } = await api('/api/mistakes');
  const wrong = items.filter((it) => it.verdict === 'wrong');
  const unsure = items.filter((it) => it.verdict !== 'wrong');
  if (!items.length) return [h('h1', {}, '错题'), h('p', { class: 'muted' }, '还没有错题。')];
  const out = [h('h1', {}, '错题'), h('p', { class: 'muted small' }, '按规则分组。进池复检的是规则，不是这些词；这里用来回看当时错在哪。')];
  const byRule = {};
  for (const it of wrong) (byRule[it.rule || '其他'] ||= []).push(it);
  for (const [rule, list] of Object.entries(byRule)) {
    out.push(h('h2', {}, `${rule} ${titles[rule] || ''}（${list.length}）`));
    out.push(...list.map((it) => itemResult(it, null, [whereTag(it)])));
  }
  if (unsure.length) {
    out.push(h('h2', {}, `答对但没把握（${unsure.length}）`));
    out.push(...unsure.map((it) => itemResult(it, null, [whereTag(it)])));
  }
  return out;
}

// ---------- 页面：发音 ----------

const PALETTE = [
  ['ɪ', 'e', 'æ', 'ʌ', 'ʊ', 'ə'], ['iː', 'uː', 'ɑː', 'ɔː', 'ɜː'], ['eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'əʊ'],
  ['ɑːr', 'ɔːr', 'ɜːr', 'ər', 'ɪr', 'er', 'ʊr', 'aɪər'], ['ʃ', 'tʃ', 'dʒ', 'θ', 'ð', 'ŋ', 'ʒ'], ['ˈ', 'ˌ', '.'],
];
async function viewComparison() {
  const groups = await api('/api/compare/index.json');
  const audio = new Audio();
  const status = h('span', { role: 'status', class: 'muted small' }, '选择单音或点下方连播');
  const slow = h('input', { type: 'checkbox' });
  let current, timer;
  function stop() {
    clearTimeout(timer);
    audio.onended = audio.onerror = null;
    audio.pause();
    current?.classList.remove('primary');
    current = null;
    status.textContent = '已停止';
  }
  window.addEventListener('hashchange', stop, { once: true });
  function play(queue) {
    stop();
    player.pause();
    speechSynthesis.cancel();
    function next() {
      current?.classList.remove('primary');
      const clip = queue.shift();
      if (!clip) { stop(); status.textContent = '播放完毕'; return; }
      current = clip.button;
      current.classList.add('primary');
      status.textContent = clip.label;
      const fail = () => {
        if (current !== clip.button) return;
        stop();
        status.textContent = '播放失败，请重试';
      };
      audio.onended = () => { timer = setTimeout(next, 280); };
      audio.onerror = fail;
      audio.src = clip.url;
      audio.playbackRate = slow.checked ? 0.75 : 1;
      audio.play().catch(fail);
    }
    next();
  }
  function card({category, items}) {
    const rows = items.map(item => {
      const clips = ['eSpeak NG', 'Kokoro'].map((engine, i) => {
        const label = engine + ' · ' + (item.word || showIpa(item.ipa));
        const url = i ? '/api/compare/' + item.id + '.wav' : ttsUrl(item.ipa);
        const button = h('button', { class: 'mini', 'aria-label': label,
          onclick: () => play([{ button, url, label }]) }, '▶ ' + engine);
        return { button, url, label };
      });
      return { clips, row: h('div', { class: 'compare-line' },
        h('div', {}, item.word && h('strong', {}, item.word + ' '), h('span', { class: 'ipa' }, showIpa(item.ipa))),
        clips.map(c => c.button)) };
    });
    return h('section', { class: 'card' },
      h('div', { class: 'row' }, h('strong', {}, category),
        h('button', { class: 'mini', onclick: () => play(rows.flatMap(r => r.clips)) }, '逐项对比'),
        h('button', { class: 'mini', onclick: () => play([0,1].flatMap(i => rows.map(r => r.clips[i]))) }, '按引擎连播')),
      rows.map(r => r.row));
  }
  return [h('h1', {}, '美音对比试听'),
    h('p', { class: 'muted small' }, '原版 eSpeak NG 与本机 Kokoro · af_heart。两边使用同一目标音标。合成单音可能失真，建议再听对应词。'),
    h('div', { class: 'row compare-controls' },
      h('button', { class: 'mini', onclick: stop }, '停止'), h('label', {}, slow, ' 慢速'), status),
    groups.map(card), h('a', { href: '#/audio' }, '返回发音页')];
}

async function viewAudio(arg) {
  if (arg === 'compare') return viewComparison();
  // 查词
  const input = h('input', { type: 'text', placeholder: '输入一个英文单词', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
  const result = h('div');
  const lookup = async () => {
    const w = input.value.trim().toLowerCase();
    if (!w) return;
    result.replaceChildren(h('p', { class: 'muted' }, '查询中…'));
    try {
      const d = await api('/api/word?w=' + encodeURIComponent(w));
      const card = h('div', { class: 'card' }, h('div', { class: 'word' }, w));
      const failMsg = h('p', { class: 'small err' });
      const recFail = () => { failMsg.textContent = '真人录音放不出来，改用合成音。'; speakText(w); };
      card.append(h('div', { class: 'row audio' },
        d.us
          ? [h('span', { class: 'small muted' }, '真人录音'), h('button', { class: 'mini primary', onclick: () => playUrl(d.us, 1, recFail) }, '▶ 正常'), h('button', { class: 'mini', onclick: () => playUrl(d.us, 0.6, recFail) }, '▶ 慢速')]
          : h('span', { class: 'small muted' }, '这个词没有美音真人录音'),
        h('span', { class: 'small muted' }, '合成音'),
        h('button', { class: 'mini' + (d.us ? '' : ' primary'), onclick: () => speakText(w) }, '▶ 正常'),
        h('button', { class: 'mini', onclick: () => speakText(w, 0.6) }, '▶ 慢速')));
      card.append(h('p', { class: 'small' }, h('a', { href: 'https://www.oxfordlearnersdictionaries.com/search/english/?q=' + encodeURIComponent(w), target: '_blank', rel: 'noopener' }, '在 Oxford 打开（看音标，点 US 喇叭）')));
      card.append(h('p', { class: 'small muted' }, '真人录音来自 Wikimedia Commons。合成音是电脑读的，重音一般对，偶尔会错；以真人录音和 Oxford 为准。'));
      const pseudo = d.seen.some((it) => it.pseudo);
      if (pseudo) card.append(h('div', { class: 'banner warn' }, '这是练习里的假词。上面的合成音是电脑乱猜的，别信；按下面练习记录里的「▶ 听」，那个是按音标读的。'));
      result.replaceChildren(card);
      card.append(failMsg);
      if (d.us) playUrl(d.us, 1, recFail); else if (!pseudo) speakText(w);
      if (d.seen.length) {
        result.append(h('h3', {}, '练习里出现过'), ...d.seen.map((it) => itemResult(it, null, [whereTag(it)])));
      }
    } catch (e) { result.replaceChildren(h('p', { class: 'err' }, e.message)); }
  };
  input.onkeydown = (e) => { if (e.key === 'Enter') lookup(); };

  // 按音标读
  const ipa = h('input', { type: 'text', class: 'ipa', placeholder: '例：fə.ˈtɑː.ɡrə.fi', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', style: 'flex:1' });
  const msg = h('span', { class: 'err small' });
  const say = async (slow) => {
    msg.textContent = '';
    const v = ipa.value.trim();
    if (!v) return;
    const r = await fetch(ttsUrl(v, { slow }));
    if (!r.ok) { msg.textContent = (await r.json().catch(() => ({}))).error || '读不了'; return; }
    playUrl(URL.createObjectURL(await r.blob()));
  };
  const palette = h('div', { class: 'palette' }, PALETTE.map((group) => [
    group.map((sym) => h('button', { class: 'ipa', onclick: () => { ipa.value += sym; ipa.focus(); } }, sym)), h('span', { class: 'sep' })]));

  return [
    h('a', { href: '#/audio/compare' }, '对比试听 · eSpeak NG 和 Kokoro →'),
    h('h2', {}, '查词 · 听真词'),
    h('div', { class: 'row' }, input, h('button', { class: 'primary', onclick: lookup }, '听')),
    result,
    h('h2', {}, '按音标读（假词也能读）'),
    overview.tts ? null : h('div', { class: 'banner warn' }, '这台电脑没装 espeak-ng，按音标读用不了。'),
    h('p', { class: 'muted small' }, '音节之间用 . 隔开，重读音节前加 ˈ。点下面的符号可以直接输入，普通辅音用键盘打。机器合成音可能有偏差。'),
    h('div', { class: 'row' }, ipa,
      h('button', { class: 'primary', onclick: () => say(false) }, '▶ 读'),
      h('button', { onclick: () => say(true) }, '▶ 慢速'),
      h('button', { class: 'ghost', onclick: () => { ipa.value = ''; msg.textContent = ''; } }, '清空')),
    msg, palette,
  ];
}

// ---------- 页面：记录 ----------

const STATUS = { open: '待做', answered: '等教练复核', reviewed: '已复核' };
async function viewLog(arg) {
  if (arg) {
    const s = await api('/api/session/' + Number(arg));
    return [
      h('p', {}, h('a', { href: '#/log' }, '← 所有记录')),
      h('h1', {}, `第 ${s.n} 次`, ' ', h('span', { class: 'tag' }, STATUS[s.status])),
      h('p', { class: 'muted' }, [s.date, s.note].filter(Boolean).join(' · ')),
      reviewBlock(s),
      ...await sessionBody({ ...s, parts: s.parts.filter((p) => p.submitted) }, { live: false }),
    ];
  }
  const rows = [...overview.sessions].reverse().map((s) => h('tr', {},
    h('td', {}, h('a', { href: `#/log/${s.n}` }, `第 ${s.n} 次`)),
    h('td', {}, s.date || '—'),
    h('td', {}, s.newRule ? [ruleTag(s.newRule), ' ', overview.titles[s.newRule] || ''] : '—'),
    h('td', {}, s.counts.total ? `✅ ${s.counts.ok + s.counts.warn}  ❌ ${s.counts.wrong}` : '—'),
    h('td', {}, STATUS[s.status])));
  return [h('h1', {}, '练习记录'),
    h('table', {}, h('thead', {}, h('tr', {}, ['', '日期', '新规则', '结果', '状态'].map((t) => h('th', {}, t)))), h('tbody', {}, rows))];
}

// ---------- 路由 ----------

const VIEWS = { practice: viewPractice, drill: viewDrill, rules: viewRules, mistakes: viewMistakes, audio: viewAudio, log: viewLog };
let renderSeq = 0;
let scrollTarget = null; // 下一次渲染完要滚到的元素 id
async function render() {
  const [, tab = 'practice', arg] = location.hash.split('/');
  const name = VIEWS[tab] ? tab : 'practice';
  document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === name));
  const seq = ++renderSeq;
  const keepScroll = view.dataset.tab === name + (arg || '') ? window.scrollY : 0;
  try {
    overview = await api('/api/overview');
    if (bootBuild && overview.build !== bootBuild) { location.reload(); return; }
    bootBuild = overview.build;
    document.onkeydown = null; // 键盘快捷键只在加练页有，由 viewDrill 自己挂
    const nodes = await VIEWS[name](arg);
    if (seq !== renderSeq) return;
    view.replaceChildren(...nodes.flat(Infinity).filter(Boolean));
    view.dataset.tab = name + (arg || '');
    const target = scrollTarget && document.getElementById(scrollTarget);
    scrollTarget = null;
    if (target) target.scrollIntoView({ block: 'start' });
    else if (name === 'rules' && arg && !keepScroll && nodes[0].offsetHeight > window.innerHeight / 2) {
      nodes[1].scrollIntoView({ block: 'start' });
    } else window.scrollTo(0, keepScroll);
  } catch (e) {
    if (seq === renderSeq) view.replaceChildren(h('p', { class: 'err' }, '出错了：' + e.message));
  }
}
window.addEventListener('hashchange', render);
speechSynthesis.getVoices();
render();
