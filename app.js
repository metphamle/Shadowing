"use strict";
// Mẹo phát âm cho người Việt
const TIPS = {
  de: [
    {k:"ü", re:/ü|y(?=[^aeiou]|$)/i, d:"Môi tròn như nói “u” nhưng lưỡi đặt như nói “i”. Giữ môi tròn suốt âm.", ex:"müssen, über, zurück"},
    {k:"ö", re:/ö|oe/i, d:"Môi tròn như “ô” nhưng lưỡi như “ê”. Không đọc thành “ơ”.", ex:"schön, können, großen"},
    {k:"ä", re:/ä/i, d:"Gần với “e” mở của tiếng Việt (như “e” trong “em”).", ex:"nächste, hätte, fährt"},
    {k:"ch (sau i, e, ü, ö, ä)", re:/[eiäöüy]ch|lch|nch|rch/i, d:"“Ich-Laut”: luồng hơi xì nhẹ giữa lưỡi và vòm miệng, như “h” rất mảnh. Không đọc thành “k” hay “s”.", ex:"ich, leider nicht, Milch"},
    {k:"ch (sau a, o, u)", re:/[aou]ch/i, d:"“Ach-Laut”: hơi cọ sát ở cuối cổ họng, gần “kh” tiếng Việt.", ex:"Buch, auch, acht"},
    {k:"z", re:/z/i, d:"Đọc là “ts”, chạm đầu lưỡi rồi bật hơi. Không đọc thành “d” hay “z” tiếng Việt.", ex:"zwei, Zug, zwölf"},
    {k:"w", re:/^w/i, d:"Chữ w tiếng Đức đọc như “v” tiếng Việt, răng trên chạm môi dưới.", ex:"wie, wo, wohne"},
    {k:"v", re:/^v/i, d:"Thường đọc như “f”.", ex:"Vietnam, Viktor, viel"},
    {k:"ei", re:/ei/i, d:"Đọc là “ai”.", ex:"heiße, leider, zwei"},
    {k:"ie", re:/ie/i, d:"Đọc là “i” dài, kéo hơi.", ex:"wie, wiederholen, die"},
    {k:"eu / äu", re:/eu|äu/i, d:"Đọc là “oi”.", ex:"freuen, heute, Häuser"},
    {k:"sch, sp-, st-", re:/sch|^sp|^st/i, d:"“sch” là âm “s” tròn môi (như “sh”). Đầu từ, sp- và st- đọc là “schp”, “scht”.", ex:"schwieriger, spazieren, Stadt"},
    {k:"r", re:/r/i, d:"R tiếng Đức rung nhẹ ở cuống lưỡi (gần “r” kiểu Pháp). Ở cuối từ “-er” đọc gần như “a” nhẹ.", ex:"Morgen, Berge, leider"},
    {k:"phụ âm cuối b/d/g", re:/[bdg]$/i, d:"Ở cuối từ, b/d/g đọc thành p/t/k và phải nghe rõ, đừng nuốt.", ex:"Tag → “tak”, und → “unt”"},
    {k:"h đầu từ", re:/^h/i, d:"Bật hơi rõ như “h” tiếng Việt. Không bỏ.", ex:"heiße, hätte, heute"}
  ],
  en: [
    {k:"th", re:/th/i, d:"Đặt đầu lưỡi nhẹ giữa hai hàm răng rồi thổi hơi. Không đọc thành “t”, “d” hay “s”.", ex:"three, thin, the, weather"},
    {k:"-s cuối", re:/[^s']s$|'s$|es$/i, d:"Người Việt hay nuốt âm “s/z” cuối. Kéo dài một chút tiếng xì hoặc rung ở cuối từ.", ex:"works, days, thoughts"},
    {k:"-ed cuối", re:/ed$/i, d:"Đọc /t/, /d/ hoặc /ɪd/ và phải nghe được. “walked” = “wokt”.", ex:"supposed, known → “nown”"},
    {k:"r (Mỹ)", re:/r/i, d:"R Mỹ: cong đầu lưỡi lên, không chạm vòm miệng, môi hơi tròn. Ở cuối từ vẫn đọc (car, store).", ex:"car, store, earlier"},
    {k:"t giữa hai nguyên âm", re:/[aeiouy]tt?[aeiouy]|[aeiou]t$/i, d:"Giọng Mỹ thường đọc t giữa hai nguyên âm thành âm “d” nhanh (flap t).", ex:"water → “wa-der”, get back"},
    {k:"v", re:/v/i, d:"Răng trên chạm môi dưới, rung dây thanh. Không đọc thành “w” hay “b”.", ex:"moving, have, very"},
    {k:"l cuối", re:/l$|ll$/i, d:"L cuối (dark L) đọc bằng cách nâng đầu lưỡi chạm lợi trên, đừng bỏ hay đọc thành “u”.", ex:"till, call, beautiful"},
    {k:"a /æ/", re:/^[^aeiou]*a[^aeiouyrw]/i, d:"Âm /æ/ như “e” mở rộng miệng, giữa “a” và “e”.", ex:"apartment, back, traffic"},
    {k:"i ngắn và ee dài", re:/i[^aeiou]|ee|ea/i, d:"“i” ngắn (sit) thả lỏng miệng; “ee” dài (seat) kéo căng môi. Hai âm làm đổi nghĩa từ.", ex:"thin / thieves, it / eat"},
    {k:"ng", re:/ng$/i, d:"Âm “ng” cuối, không thêm “g” bật ra và không đổi thành “n”.", ex:"thinking, moving, morning"},
    {k:"sh", re:/sh|ti(?=on)/i, d:"Môi tròn, đẩy hơi ra như suỵt.", ex:"she, should, nation"}
  ]
};
const GENERIC_TIP = {k:"phụ âm cuối", d:"Người Việt thường không bật phụ âm cuối. Hãy giữ và thả rõ âm cuối của từ này, rồi nối nhẹ sang từ sau.", ex:""};

// ---------- Tiện ích ----------
const $ = id => document.getElementById(id);
const store = {
  get(k, d){ try { const v = localStorage.getItem("shadow2:"+k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem("shadow2:"+k, JSON.stringify(v)); } catch {} }
};
const LANG_TAG = {de:"de-DE", en:"en-US"};
const LEVELS = ["B1","B2","C1","C2"];
const fmt = s => { s=Math.max(0,s||0); const m=Math.floor(s/60); return m+":"+(s%60).toFixed(1).padStart(4,"0"); };
const el = (tag, cls, text) => { const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; };

// ---------- Trạng thái ----------
let lang = store.get("lang","de");
let level = "Tất cả";
let clips = [];                 // tất cả clip (dữ liệu có sẵn + của người dùng)
let clip = null, segIdx = 0;
let overrides = store.get("overrides", {});   // {clipId: {i: {start,end}}}
let best = store.get("best", {});             // {clipId#i: %}
let userClips = store.get("userClips", []);

// ---------- Chuẩn hóa & so sánh ----------
function norm(w){ return w.toLowerCase().normalize("NFC").replace(/[’`]/g,"'").replace(/[^\p{L}\p{N}']/gu,"").replace(/^'+|'+$/g,""); }
const NUM = {de:{eins:"1",zwei:"2",drei:"3",vier:"4","fünf":"5",sechs:"6",sieben:"7",acht:"8",neun:"9",zehn:"10","zwölf":"12",hundert:"100"},
             en:{one:"1",two:"2",three:"3",four:"4",five:"5",six:"6",seven:"7",eight:"8",nine:"9",ten:"10",hundred:"100",thousand:"1000"}};
function canon(w){ return NUM[lang][w] || w.replace(/ß/g,"ss"); }
function lev(a,b){ const m=a.length,n=b.length; if(!m) return n; if(!n) return m;
  let prev=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){ const cur=[i]; for(let j=1;j<=n;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1)); prev=cur; }
  return prev[n]; }
function sim(a,b){ a=canon(a); b=canon(b); return a===b ? 1 : 1-lev(a,b)/Math.max(a.length,b.length); }
function align(T, H){
  const m=T.length,n=H.length;
  const D=Array.from({length:m+1},()=>new Array(n+1).fill(0)), B=Array.from({length:m+1},()=>new Array(n+1).fill(""));
  for(let i=1;i<=m;i++){D[i][0]=i;B[i][0]="del";} for(let j=1;j<=n;j++){D[0][j]=j;B[0][j]="ins";}
  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){
    const s=sim(T[i-1],H[j-1]); const sub=D[i-1][j-1]+(s===1?0:s>=0.6?0.5:1.2), del=D[i-1][j]+1, ins=D[i][j-1]+1;
    if(sub<=del&&sub<=ins){D[i][j]=sub;B[i][j]="sub";} else if(del<=ins){D[i][j]=del;B[i][j]="del";} else {D[i][j]=ins;B[i][j]="ins";}
  }
  const out=new Array(m), extra=[]; let i=m,j=n;
  while(i>0||j>0){ const b=B[i][j];
    if(b==="sub"){ const s=sim(T[i-1],H[j-1]); out[i-1]={got:H[j-1], st:s===1?"ok":s>=0.6?"near":"miss"}; i--; j--; }
    else if(b==="del"){ out[i-1]={got:null, st:"miss"}; i--; } else { extra.unshift(H[j-1]); j--; } }
  return {out, extra};
}

// ---------- Dữ liệu ----------
let vidOffset = store.get("vidOffset", {});   // {videoId: giây}
function vkey(c){ const s=c?.source||{}; return s.platform==="mp4" ? "mp4:"+(s.file||"").split("/").pop() : s.videoId; }
function segs(c){ const d=vidOffset[vkey(c)]||0, src=c.source?.platform||"youtube"; return c.segments.map((s,i)=>{ const o=(overrides[c.id]||{})[i]; if(o && (o.p||"youtube")===src) return {...s, start:o.start, end:o.end, edited:true}; return d ? {...s, start:Math.max(0,s.start+d), end:Math.max(0.5,s.end+d), edited:true} : s; }); }
function seg(){ return clip ? segs(clip)[segIdx] : null; }
async function loadClips(){
  let base=[];
  try { const r = await fetch("data/clips.json", {cache:"no-cache"}); if(r.ok){ const j=await r.json(); base = Array.isArray(j) ? j : (j.clips||[]); } } catch {}
  clips = base.concat(userClips.map(c=>({...c, user:true})));
}
function parseYouTubeId(url){
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null);
}
function parseTime(t){ const p=t.split(":").map(Number); return p.reduce((a,x)=>a*60+x,0); }

// ---------- Thư viện ----------
function renderLib(){
  ["de","en"].forEach(l=>$("lang-"+l).setAttribute("aria-pressed", String(l===lang)));
  const f=$("lvl-filter"); f.innerHTML="";
  ["Tất cả",...LEVELS].forEach(l=>{ const n=clips.filter(c=>c.lang===lang&&(l==="Tất cả"||c.level===l)).length; const b=el("button","chip",l); b.appendChild(el("span","n",String(n))); b.type="button"; b.setAttribute("aria-pressed",String(l===level)); b.onclick=()=>{level=l; renderLib();}; f.appendChild(b); });
  const list=$("clips"); list.innerHTML="";
  const vis=clips.filter(c=>c.lang===lang && (level==="Tất cả"||c.level===level))
    .sort((x,y)=>(LEVELS.indexOf(x.level)-LEVELS.indexOf(y.level)) || (x.user?1:0)-(y.user?1:0));
  $("lib-empty").hidden = vis.length>0;
  vis.forEach(c=>{
    const li=el("li"), b=el("button","clip"); b.type="button";
    if(clip && clip.id===c.id) b.setAttribute("aria-current","true");
    const scores=c.segments.map((_,i)=>best[c.id+"#"+i]).filter(v=>v!=null);
    const mid=el("span"); mid.append(el("span","t",c.source?.title||c.title||"Đoạn không tên"), el("span","s",[c.source?.speaker, c.segments.length+" câu"].filter(Boolean).join(" · ")));
    b.append(el("span","lv",c.level), mid, el("span","sc", scores.length ? scores.length+"/"+c.segments.length : ""));
    b.onclick=()=>openClip(c.id);
    li.appendChild(b); list.appendChild(li);
  });
}

// ---------- YouTube ----------
let yt=null, ytReady=false, ytPending=null, watchTimer=null, segEndAt=null, onSegEnd=null;
window.onYouTubeIframeAPIReady = () => { ytReady=true; if(ytPending){ const p=ytPending; ytPending=null; createPlayer(p); } };
(function(){ const s=document.createElement("script"); s.src="https://www.youtube.com/iframe_api"; s.onerror=()=>setStatus("Không tải được trình phát YouTube. Kiểm tra kết nối mạng."); document.head.appendChild(s); })();
let ytPlayer=null;
// Trình phát video gốc (mp4 của TED): cùng giao diện với trình phát YouTube.
const vEl=$("vplayer");
const mp4Player={ kind:"mp4",
  seekTo:s=>{ vEl.currentTime=s; }, playVideo:()=>{ const r=vEl.play(); r&&r.catch(()=>{}); }, pauseVideo:()=>vEl.pause(),
  getCurrentTime:()=>vEl.currentTime||0, getPlayerState:()=>vEl.ended?0:(vEl.paused?2:1),
  setPlaybackRate:r=>{ vEl.playbackRate=r; }, unloadModule:()=>{}, mute:()=>{ vEl.muted=true; },
  getVideoData:()=>({video_id:vEl.currentSrc}) };
function createPlayer(c){
  const src=c?.source||{};
  if(src.platform==="mp4" && src.file){
    try{ ytPlayer && ytPlayer.pauseVideo(); }catch{}
    $("player-ph").hidden=true; document.querySelector(".player-box iframe, #player")?.setAttribute("hidden","");
    vEl.hidden=false; if(vEl.getAttribute("src")!==src.file){ vEl.src=src.file; vEl.addEventListener("loadedmetadata",()=>{ vEl.currentTime=seg()?.start||0; },{once:true}); }
    else vEl.currentTime=seg()?.start||0;
    yt=mp4Player; applySpeed(); return;
  }
  vEl.pause(); vEl.hidden=true; document.querySelector(".player-box iframe, #player")?.removeAttribute("hidden");
  const videoId=src.videoId;
  if(!ytReady){ ytPending=c; return; }
  $("player-ph").hidden=true;
  if(ytPlayer){ yt=ytPlayer; ytPlayer.cueVideoById({videoId, startSeconds: seg()?.start||0}); return; }
  ytPlayer = yt = new YT.Player("player", {videoId, playerVars:{playsinline:1, rel:0, modestbranding:1, cc_load_policy:0, start:Math.floor(seg()?.start||0)},
    events:{ onReady:()=>{ applySpeed(); try{ ytPlayer.unloadModule("captions"); }catch{} }, onStateChange:e=>{ if(e.data===1) hideCaptions(); }, onError:e=>setStatus("YouTube báo lỗi "+e.data+". Video có thể đã bị gỡ hoặc không cho nhúng.") }});
}
// Ẩn phụ đề của YouTube để không nhìn chữ khi luyện nghe (bật lại bằng nút CC trên trình phát).
let captionsHidden=false;
function hideCaptions(){ if(captionsHidden) return; try{ ytPlayer.unloadModule("captions"); captionsHidden=true; }catch{} }
function applySpeed(){ try{ yt && yt.setPlaybackRate(parseFloat($("speed").value)); }catch{} }
function playSegment(then){
  const s=seg(); if(!yt||!s||!yt.seekTo) { setStatus("Trình phát chưa sẵn sàng, thử lại sau một giây."); return; }
  clearInterval(watchTimer); onSegEnd=then||null; segEndAt=s.end;
  applySpeed(); yt.seekTo(s.start, true); yt.playVideo();
  // Một số trình duyệt (nhất là điện thoại) bỏ qua lệnh tua khi video chưa chạy: kiểm tra và tua lại.
  let fixes=0; const t0=Date.now();
  watchTimer=setInterval(()=>{
    let t=0, st=-1; try{ t=yt.getCurrentTime(); st=yt.getPlayerState(); }catch{}
    if(st===1 && (t<s.start-1 || t>segEndAt+1.5) && fixes<8 && Date.now()-t0<8000){ fixes++; yt.seekTo(s.start,true); return; }
    if(t>segEndAt+1.5 && Date.now()-t0>=8000){ yt.pauseVideo(); clearInterval(watchTimer); return; }
    if(t>=segEndAt-0.05 && t<=segEndAt+1.5){
      if($("loop").checked && !rec.active && !onSegEnd){ yt.seekTo(seg().start,true); return; }
      yt.pauseVideo(); clearInterval(watchTimer); const cb=onSegEnd; onSegEnd=null; cb && cb();
    }
  }, 60);
}
function stopSegment(){ clearInterval(watchTimer); onSegEnd=null; try{ yt && yt.pauseVideo(); }catch{} }

// ---------- Mở clip & câu ----------
function openClip(id, i=0){
  clip = clips.find(c=>c.id===id); if(!clip) return;
  segIdx = Math.min(i, clip.segments.length-1);
  store.set("last", {id, i:segIdx});
  const meta=$("clip-meta"); meta.innerHTML="";
  const h=el("h2",null,clip.source?.title||clip.title||"Đoạn không tên"); meta.appendChild(h);
  const bits=[clip.level, clip.source?.speaker, clip.source?.channel].filter(Boolean).join(" · "); if(bits) meta.appendChild(el("span",null,bits));
  if(clip.source?.url && /^https:\/\//.test(clip.source.url)){ const a=el("a",null,clip.source.platform==="mp4"?"Mở trên TED":"Mở trên YouTube"); a.href=clip.source.url; a.target="_blank"; a.rel="noopener"; meta.appendChild(a); }
  if(clip.source?.license) meta.appendChild(el("span",null,"Giấy phép: "+clip.source.license));
  if(clip.user){ const d=el("button","btn small","Xóa đoạn này"); d.type="button"; d.onclick=()=>removeUserClip(clip.id); meta.appendChild(d); }
  createPlayer(clip);
  renderLib(); renderSegList(); renderSeg();
  $("practice").hidden=false;
  setLib(false); $("sync").hidden=true; syncShow();
}
function removeUserClip(id){
  if(!$("confirm-del")){ /* xác nhận ngay trong trang */ }
  userClips=userClips.filter(c=>c.id!==id); store.set("userClips",userClips);
  clips=clips.filter(c=>c.id!==id); clip=null; $("practice").hidden=true; $("clip-meta").innerHTML=""; $("seg-list").innerHTML="";
  stopSegment(); renderLib(); setStatus("Đã xóa đoạn.");
}
function renderSegList(){
  const box=$("seg-list"); box.innerHTML="";
  segs(clip).forEach((s,i)=>{
    const b=el("button","seg-line"); b.type="button"; if(i===segIdx) b.setAttribute("aria-current","true");
    const v=best[clip.id+"#"+i];
    b.append(el("span","tm",fmt(s.start)), el("span",null,s.text), el("span","sc"+(v==null?"":v>=90?" good":v>=60?" mid":" low"), v==null?"":v+"%"));
    b.onclick=()=>{ segIdx=i; store.set("last",{id:clip.id,i}); renderSegList(); renderSeg(); playSegment(); };
    box.appendChild(b);
  });
  const cur=box.children[segIdx]; if(cur) cur.scrollIntoView({block:"nearest"});
}

// Tách câu thành từ/cụm có thể bấm; ưu tiên cụm dài nhất có trong glossary.
function tokenize(text){
  const raw=text.split(/\s+/).filter(Boolean);
  const toks=raw.map(r=>{ const m=r.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u); return {pre:m[1], word:m[2], post:m[3], n:norm(m[2])}; });
  const g=clip?.glossary||{}; const out=[];
  for(let i=0;i<toks.length;){
    let span=1;
    for(let k=Math.min(5,toks.length-i);k>1;k--){ const key=toks.slice(i,i+k).map(t=>t.n).join(" "); if(g[key]){ span=k; break; } }
    out.push({toks:toks.slice(i,i+span), start:i}); i+=span;
  }
  return {toks, groups:out};
}
let wordEls=[];   // phần tử theo chỉ số từ
function renderSeg(){
  const s=seg(); if(!s) return;
  $("seg-pos").textContent="Câu "+(segIdx+1)+"/"+clip.segments.length;
  $("seg-unverified").hidden = !(s.verified===false && !s.edited);
  const box=$("sentence"); box.innerHTML=""; box.lang=LANG_TAG[clip.lang];
  const {toks, groups}=tokenize(s.text); wordEls=new Array(toks.length);
  const g=clip.glossary||{};
  groups.forEach(gr=>{
    const first=gr.toks[0], last=gr.toks[gr.toks.length-1];
    if(first.pre) box.appendChild(el("span","p pre",first.pre));
    const key=gr.toks.map(t=>t.n).join(" ");
    const b=el("button","w"+(g[key]?" has":""), gr.toks.map((t,k)=>k===0?t.word:(gr.toks[k-1].post+" "+t.pre+t.word)).join("")); b.type="button";
    b.onclick=e=>showWord(gr.toks.map(t=>t.word).join(" "), key, b);
    gr.toks.forEach((_,k)=>wordEls[gr.start+k]=b);
    box.appendChild(b);
    if(last.post) box.appendChild(el("span","p post",last.post));
  });
  $("trans").textContent=s.vi||"";
  $("t-start").textContent=s.start.toFixed(1); $("t-end").textContent=s.end.toFixed(1);
  $("result").hidden=true; $("live").textContent="";
  rec.blobUrl=null; $("play-mine").disabled=true; $("ab").disabled=true;
}

// ---------- Tra từ ----------
const pop=$("pop"); let popFor=null, lookupSeq=0;
function placePop(anchor){
  const r=anchor.getBoundingClientRect(); pop.hidden=false;
  const w=pop.offsetWidth, h=pop.offsetHeight;
  let left=Math.min(Math.max(16, r.left), window.innerWidth-w-16), top=r.bottom+8;
  if(top+h>window.innerHeight-16) top=Math.max(16, r.top-h-8);
  pop.style.left=left+"px"; pop.style.top=top+"px";
}
function closePop(){ pop.hidden=true; if(popFor){ popFor.focus({preventScroll:true}); popFor=null; } }
$("pop-close").onclick=closePop;
document.addEventListener("click", e=>{ if(!pop.hidden && !pop.contains(e.target) && !e.target.closest(".sentence .w")) closePop(); });
document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !pop.hidden) closePop(); });

function showWord(display, key, anchor){
  popFor=anchor; const seq=++lookupSeq;
  const L=clip.lang, entry=(clip.glossary||{})[key];
  $("pop-word").textContent=entry?.lemma||display; const sub=$("pop-sub"); sub.innerHTML="";
  const body=$("pop-body"); body.innerHTML="";
  if(entry){
    if(entry.pos) sub.append(entry.pos);
    if(entry.ipa){ if(entry.pos) sub.append(" · "); sub.appendChild(el("span","ipa",entry.ipa)); }
    if(entry.meaning_vi){ const d=el("div"); d.append(el("h4",null,"Nghĩa"), el("p",null,entry.meaning_vi)); body.appendChild(d); }
    if(entry.usage_vi){ const d=el("div"); d.append(el("h4",null,"Cách dùng trong câu"), el("p",null,entry.usage_vi)); body.appendChild(d); }
    if(entry.example){ const d=el("div","ex"); d.append(el("span",null,entry.example)); if(entry.example_vi) d.appendChild(el("i",null,entry.example_vi)); body.appendChild(d); }
  } else {
    body.appendChild(el("p",null,"Đang tra Wiktionary…"));
    wiktionary(display, L).then(res=>{
      if(seq!==lookupSeq) return; body.innerHTML="";
      if(!res.length){ body.appendChild(el("p",null,"Chưa có giải nghĩa sẵn cho từ này. Dùng các liên kết bên dưới để tra thêm.")); }
      else {
        body.appendChild(el("p","pop-sub","Nghĩa tiếng Anh từ Wiktionary (từ này chưa có giải nghĩa tiếng Việt):"));
        res.slice(0,3).forEach(p=>{ const d=el("div"); d.appendChild(el("h4",null,p.pos+(p.word!==display?" · "+p.word:""))); const ol=el("ol"); p.defs.slice(0,4).forEach(x=>ol.appendChild(el("li",null,x))); d.appendChild(ol); body.appendChild(d); });
      }
      placePop(anchor);
    });
  }
  const links=$("pop-links"); links.innerHTML="";
  const q=encodeURIComponent(display);
  const add=(t,u)=>{ const a=el("a",null,t); a.href=u; a.target="_blank"; a.rel="noopener"; links.appendChild(a); };
  add("Google Dịch", `https://translate.google.com/?sl=${L}&tl=vi&text=${q}&op=translate`);
  if(L==="de"){ add("DWDS", `https://www.dwds.de/wb/${q}`); add("Duden", `https://www.duden.de/suchen/dudenonline/${q}`); }
  else { add("Cambridge", `https://dictionary.cambridge.org/dictionary/english/${q}`); add("YouGlish", `https://youglish.com/pronounce/${q}/english/us`); }
  add("Wiktionary", `https://en.wiktionary.org/wiki/${q}`);
  placePop(anchor);
  $("pop-close").focus({preventScroll:true});
}
const wikiCache=new Map();
async function wiktionary(word, L){
  const tries=[...new Set([word, word.toLowerCase(), word.charAt(0).toUpperCase()+word.slice(1).toLowerCase()])];
  for(const w of tries){
    const k=L+":"+w; if(wikiCache.has(k)){ const v=wikiCache.get(k); if(v.length) return v; continue; }
    try{
      const r=await fetch("https://en.wiktionary.org/api/rest_v1/page/definition/"+encodeURIComponent(w));
      if(!r.ok){ wikiCache.set(k,[]); continue; }
      const j=await r.json(); const arr=(j[L]||[]).map(p=>({word:w, pos:p.partOfSpeech, defs:(p.definitions||[]).map(d=>strip(d.definition)).filter(Boolean)})).filter(p=>p.defs.length);
      wikiCache.set(k,arr); if(arr.length) return arr;
    }catch{ wikiCache.set(k,[]); }
  }
  return [];
}
function strip(html){ const d=new DOMParser().parseFromString(html||"","text/html"); return d.body.textContent.trim(); }

// ---------- Ghi âm & nhận dạng ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const rec = {active:false, media:null, chunks:[], blobUrl:null, sr:null, finalText:"", partial:"", stream:null, timer:null};
if(!SR) $("no-sr").hidden=false;
function mode(){ return document.querySelector('input[name="mode"]:checked').value; }
function setStatus(t,on){ $("status").textContent=t; $("dot").classList.toggle("on",!!on); }
function drawLive(){ const l=$("live"); l.innerHTML=""; l.append(rec.finalText.trim()); if(rec.partial){ const p=el("span","partial"," "+rec.partial); l.appendChild(p);} }

async function startRec(){
  if(rec.active) return stopRec();
  closePop();
  try{
    rec.stream = rec.stream && rec.stream.active ? rec.stream : await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true}});
  }catch(e){ setStatus("Không mở được micro. Hãy cho phép trang dùng micro trong cài đặt trình duyệt."); return; }
  rec.active=true; rec.chunks=[]; rec.finalText=""; rec.partial=""; drawLive();
  $("rec").classList.add("on"); $("rec-label").textContent="Dừng & chấm";
  try{
    rec.media=new MediaRecorder(rec.stream);
    rec.media.ondataavailable=e=>{ if(e.data.size) rec.chunks.push(e.data); };
    rec.media.onstop=()=>{ if(rec.blobUrl) URL.revokeObjectURL(rec.blobUrl); rec.blobUrl=URL.createObjectURL(new Blob(rec.chunks,{type:rec.media.mimeType})); $("play-mine").disabled=false; $("ab").disabled=false; };
    rec.media.start();
  }catch{ rec.media=null; }
  if(SR){
    const sr=new SR(); rec.sr=sr; sr.lang=LANG_TAG[clip.lang]; sr.continuous=true; sr.interimResults=true; sr.maxAlternatives=1;
    sr.onresult=e=>{ let fin="", part=""; for(let i=0;i<e.results.length;i++){ const r=e.results[i]; if(r.isFinal) fin+=r[0].transcript+" "; else part+=r[0].transcript; } rec.finalText=fin; rec.partial=part; drawLive(); };
    sr.onerror=e=>{ if(e.error==="not-allowed") setStatus("Trình duyệt chặn nhận dạng giọng nói."); };
    sr.onend=()=>{ if(rec.active && rec.sr===sr){ try{ sr.start(); }catch{} } };
    try{ sr.start(); }catch{}
  }
  const s=seg(); const dur=(s.end-s.start)/parseFloat($("speed").value);
  if(mode()==="shadow"){
    setStatus("Nói cùng lúc với câu gốc!", true);
    playSegment(()=>{ rec.timer=setTimeout(stopRec, 1200); });
  } else {
    stopSegment();
    setStatus("Đang ghi. Nói câu trên rồi bấm “Dừng & chấm” (Space).", true);
    rec.timer=setTimeout(stopRec, Math.min(30000, dur*2500+4000));
  }
}
function stopRec(){
  if(!rec.active) return;
  clearTimeout(rec.timer); rec.active=false;
  $("rec").classList.remove("on"); $("rec-label").textContent="Ghi âm";
  stopSegment();
  try{ rec.media && rec.media.state!=="inactive" && rec.media.stop(); }catch{}
  const sr=rec.sr; rec.sr=null;
  if(sr){ setStatus("Đang chấm…"); let done=false; const fin=()=>{ if(done) return; done=true; grade((rec.finalText+" "+rec.partial).trim()); };
    sr.onend=fin; try{ sr.stop(); }catch{ fin(); } setTimeout(fin, 1500); }
  else setStatus("Đã ghi xong. Bấm “Gốc rồi tôi” để so sánh.");
}
function playMine(){ return new Promise(res=>{ if(!rec.blobUrl) return res(); const a=new Audio(rec.blobUrl); a.onended=res; a.onerror=res; a.play().catch(res); }); }
$("play-mine").onclick=()=>{ stopSegment(); playMine(); };
$("ab").onclick=()=>{ setStatus("Câu gốc…"); playSegment(()=>{ setStatus("Giọng của bạn…"); setTimeout(()=>playMine().then(()=>setStatus("So xem chỗ nào khác: nhịp, trọng âm, âm cuối.")), 300); }); };

function grade(said){
  const s=seg(); rec.partial=""; drawLive();
  if(!said){ setStatus("Máy chưa nghe được gì. Nói to, gần micro hơn, hoặc kiểm tra micro."); return; }
  const {toks}=tokenize(s.text); const T=toks.map(t=>t.n).filter(Boolean); const idxMap=toks.map((t,i)=>t.n?i:-1).filter(i=>i>=0);
  const H=said.split(/\s+/).map(norm).filter(Boolean);
  const {out, extra}=align(T,H);
  const pts=out.reduce((a,o)=>a+(o.st==="ok"?1:o.st==="near"?0.5:0),0);
  const pct=Math.max(0,Math.round(100*(pts-extra.length*0.25)/T.length));
  $("score").innerHTML=""; $("score").append(String(pct)); $("score").appendChild(el("small",null,"%")); $("bar").style.width=pct+"%";
  // tô màu câu chính
  wordEls.forEach(b=>b&&b.classList.remove("ok","near","miss"));
  const cmp=$("cmp"); cmp.innerHTML="";
  out.forEach((o,k)=>{ const ti=idxMap[k], b=wordEls[ti]; if(b && !b.classList.contains("miss")){ b.classList.remove("ok","near"); b.classList.add(o.st); }
    const d=el("span","t "+o.st, toks[ti].word); if(o.st!=="ok") d.appendChild(el("small",null,o.got?"nghe thành: "+o.got:"bị bỏ sót")); cmp.appendChild(d); });
  const hl=$("heard-line"); hl.innerHTML=""; hl.append("Máy nghe được: "); hl.appendChild(el("b",null,"“"+said+"”")); if(extra.length) hl.append(" · Thừa: "+extra.join(", "));
  renderTips(out.map((o,k)=>({w:T[k],got:o.got||"",st:o.st})).filter(o=>o.st!=="ok"));
  $("result").hidden=false;
  const key=clip.id+"#"+segIdx; if(best[key]==null||pct>best[key]){ best[key]=pct; store.set("best",best); }
  renderSegList(); renderLib();
  setStatus(pct>=90?"Rất tốt! Bấm “Gốc rồi tôi” để so nhịp điệu, hoặc sang câu sau.":pct>=60?"Khá rồi. Xem các từ tô màu và gợi ý bên dưới, rồi nói lại.":"Nghe lại câu gốc ở tốc độ 0,75×, rồi nói lại từng cụm.");
}
function renderTips(bad){
  const box=$("tips"); box.innerHTML=""; if(!bad.length) return;
  const found=new Map(); const L=clip.lang;
  bad.forEach(({w,got})=>{ let hit=false;
    for(const t of TIPS[L]){ if(t.re.test(w) && !(got && t.re.test(got))){ hit=true; if(!found.has(t.k)) found.set(t.k,{t,ws:new Set()}); found.get(t.k).ws.add(w); } }
    if(!hit && /[^aeiouäöüy]$/i.test(w) && !(got && got.slice(-1)===w.slice(-1))){ if(!found.has(GENERIC_TIP.k)) found.set(GENERIC_TIP.k,{t:GENERIC_TIP,ws:new Set()}); found.get(GENERIC_TIP.k).ws.add(w); } });
  const notes=seg().notes||clip.notes||[];
  if(!found.size && !notes.length) return;
  box.appendChild(el("h3",null,"Gợi ý chỉnh phát âm"));
  [...found.values()].slice(0,4).forEach(({t,ws})=>{ const row=el("div","tip"); const b=el("div"); b.append(el("div",null,t.d), el("div","ex","Trong câu này: "+[...ws].join(", ")+(t.ex?" · Ví dụ khác: "+t.ex:""))); row.append(el("span","k",t.k), b); box.appendChild(row); });
  notes.slice(0,3).forEach(n=>{ const row=el("div","tip"); row.append(el("span","k","lưu ý"), el("div",null,typeof n==="string"?n:(n.text||""))); box.appendChild(row); });
}

// ---------- Chỉnh mốc ----------
function setOverride(patch){
  const s=seg(); const o={start:s.start, end:s.end, ...patch}; if(o.end<=o.start+0.2) return;
  (overrides[clip.id] ||= {})[segIdx]={start:+o.start.toFixed(2), end:+o.end.toFixed(2), p:clip.source?.platform||"youtube"}; store.set("overrides",overrides);
  $("t-start").textContent=o.start.toFixed(1); $("t-end").textContent=o.end.toFixed(1); $("seg-unverified").hidden=true; renderSegList();
}
document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{ const s=seg(); const k=b.dataset.t; setOverride({[k]: Math.max(0, s[k]+parseFloat(b.dataset.d))}); });
$("set-start").onclick=()=>{ try{ setOverride({start:yt.getCurrentTime()}); }catch{} };
$("set-end").onclick=()=>{ try{ setOverride({end:yt.getCurrentTime()}); }catch{} };
$("reset-time").onclick=()=>{ if(overrides[clip.id]){ delete overrides[clip.id][segIdx]; store.set("overrides",overrides); } renderSegList(); renderSeg(); };
$("export").onclick=()=>{
  const data=clips.filter(c=>overrides[c.id]).map(c=>({id:c.id, segments:segs(c).map(s=>({start:s.start,end:s.end,text:s.text}))}));
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"})); a.download="moc-thoi-gian.json"; a.click();
  setStatus(data.length ? "Đã tải file mốc thời gian." : "Chưa chỉnh mốc nào.");
};

// ---------- Thêm video ----------
const dlg=$("add-dlg");
$("open-add").onclick=()=>{ $("add-lang").value=lang; dlg.showModal(); };
$("add-form").addEventListener("submit", e=>{
  if(e.submitter && e.submitter.value==="cancel") return;
  const vid=parseYouTubeId($("add-url").value.trim());
  if(!vid){ e.preventDefault(); $("add-url").setCustomValidity("Link YouTube không hợp lệ"); $("add-url").reportValidity(); return; }
  const lines=$("add-text").value.split(/\n+/).map(x=>x.trim()).filter(Boolean);
  const re=/^\[?(\d+(?::\d+){0,2}(?:\.\d+)?)\s*[-–]\s*(\d+(?::\d+){0,2}(?:\.\d+)?)\]?\s+(.*)$/;
  let t=0; const segments=lines.map(l=>{ const m=l.match(re); if(m){ const s={start:parseTime(m[1]), end:parseTime(m[2]), text:m[3], verified:true}; t=s.end; return s; } const d=Math.max(2,l.split(/\s+/).length*0.4); const s={start:t,end:t+d,text:l,verified:false}; t+=d; return s; });
  if(!segments.length){ e.preventDefault(); return; }
  const c={id:"u"+Date.now().toString(36), lang:$("add-lang").value, level:$("add-level").value, title:$("add-title").value.trim()||"Video của tôi",
    source:{platform:"youtube", videoId:vid, url:"https://www.youtube.com/watch?v="+vid, title:$("add-title").value.trim()||"Video của tôi"}, segments, glossary:{}};
  userClips.push(c); store.set("userClips",userClips); clips.push({...c,user:true});
  lang=c.lang; level="Tất cả"; store.set("lang",lang); $("add-form").reset(); openClip(c.id);
});
$("add-url").addEventListener("input",()=>$("add-url").setCustomValidity(""));

// ---------- Sự kiện chung ----------
document.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{ if(rec.active) return; lang=b.dataset.lang; store.set("lang",lang); level="Tất cả"; renderLib(); });
$("play-seg").onclick=()=>{ setStatus("Đang phát câu gốc…"); playSegment(()=>setStatus(mode()==="repeat"?"Giờ bấm “Ghi âm” (Space) và nhắc lại.":"Bấm “Ghi âm” để nói đè cùng câu gốc.")); };
$("rec").onclick=startRec;
$("speed").onchange=applySpeed;
function go(d){ if(!clip) return; const n=clip.segments.length; segIdx=(segIdx+d+n)%n; store.set("last",{id:clip.id,i:segIdx}); renderSegList(); renderSeg(); }
$("prev").onclick=()=>go(-1); $("next").onclick=()=>go(1);
document.addEventListener("keydown", e=>{
  if(e.target.closest("input,textarea,select,dialog") || !clip) return;
  if(e.code==="Space"){ e.preventDefault(); startRec(); }
  else if(e.key==="ArrowRight") go(1); else if(e.key==="ArrowLeft") go(-1);
  else if(e.key==="p"||e.key==="P") $("play-seg").click();
});

(async()=>{
  await loadClips(); renderLib();
  const last=store.get("last",null);
  const first = (last && clips.find(c=>c.id===last.id)) ? last : (clips.find(c=>c.lang===lang) ? {id:clips.find(c=>c.lang===lang).id, i:0} : null);
  if(first){ const c=clips.find(x=>x.id===first.id); lang=c.lang; renderLib(); openClip(first.id, first.i); }
})();

// ---------- Ngăn thư viện trên màn hình nhỏ ----------
function setLib(open){
  document.body.classList.toggle("lib-open",open); $("scrim").hidden=!open;
  $("open-lib").setAttribute("aria-expanded",String(open));
  if(open){ const cur=document.querySelector('.clip[aria-current="true"]')||document.querySelector(".clip"); cur&&cur.focus({preventScroll:false}); }
}
$("open-lib").onclick=()=>setLib(!document.body.classList.contains("lib-open"));
$("close-lib").onclick=()=>setLib(false);
$("scrim").onclick=()=>setLib(false);
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&document.body.classList.contains("lib-open")) setLib(false); });

// ---------- Đồng bộ cả video (dời mọi câu cùng một khoảng) ----------
function syncShow(){ const d=vidOffset[vkey(clip)]||0; $("sync-val").textContent=(d>0?"+":"")+d.toFixed(1).replace(".",","); }
function setOffset(d){ const v=vkey(clip); if(Math.abs(d)<0.05) delete vidOffset[v]; else vidOffset[v]=+d.toFixed(2); store.set("vidOffset",vidOffset); syncShow(); renderSegList(); renderSeg(); }
$("sync-open").onclick=()=>{ $("sync").hidden=!$("sync").hidden; syncShow(); };
$("sync-close").onclick=()=>{ $("sync").hidden=true; };
$("sync-play").onclick=()=>{ if(!yt||!yt.seekTo) return; clearInterval(watchTimer); const raw=clip.segments[segIdx].start; yt.seekTo(Math.max(0,raw-30),true); try{ yt.setPlaybackRate(1);}catch{} yt.playVideo(); setStatus("Đang dò: nghe kỹ và bấm “Câu bắt đầu ở đây” khi câu này bắt đầu."); };
$("sync-mark").onclick=()=>{ let t; try{ t=yt.getCurrentTime(); }catch{ return; } const raw=clip.segments[segIdx].start; setOffset(t-0.35-raw); yt.pauseVideo(); setStatus("Đã đồng bộ. Bấm “Nghe thử câu” để kiểm tra, lệch thì chỉnh ±0,5."); };
document.querySelectorAll("[data-sync]").forEach(b=>b.onclick=()=>{ setOffset((vidOffset[vkey(clip)]||0)+parseFloat(b.dataset.sync)); playSegment(); });
$("sync-test").onclick=()=>playSegment();
$("sync-reset").onclick=()=>setOffset(0);
$("sync-copy").onclick=async()=>{ const txt="DONGBO "+Object.entries(vidOffset).map(([v,d])=>v+"="+d).join(" "); try{ await navigator.clipboard.writeText(txt); setStatus("Đã sao chép mã đồng bộ. Dán vào chat cho Claude."); }catch{ prompt("Sao chép mã này:",txt); } };
