const DB_KEY = "novelAtelier_v1";
const categories = {
  works:{title:"내 작품",desc:"여러 장르와 작품을 한곳에서 관리해요.",icon:"▤",fields:[
    ["title","작품명","text",true],["genre","장르","text"],["status","진행 상태","select",false,["기획 중","설정 중","집필 중","연재 중","휴재","완결"]],
    ["progress","진행률 (%)","number"],["summary","한 줄 소개","textarea"],["goal","목표 또는 메모","textarea"]
  ]},
  characters:{title:"캐릭터",desc:"주인공부터 조연까지, 인물의 이야기를 기록해요.",icon:"♙",fields:[
    ["title","이름","text",true],["role","역할","text"],["affiliation","소속 / 직업","text"],["traits","성격 및 특징","text"],
    ["goal","목표와 욕망","textarea"],["secret","비밀 / 과거","textarea"],["growth","성장 과정","textarea"],["profile","프로필 이미지 URL (선택)","url"],["notes","기타 메모","textarea"]
  ]},
  world:{title:"세계관 & 설정",desc:"이야기의 무대와 규칙, 자료를 정리해요.",icon:"⌘",fields:[
    ["title","설정 이름","text",true],["kind","분류","select",false,["장소","역사","문화","정치·사회","종족·생물","마법·능력·기술","규칙·제도","용어","기타"]],
    ["status","확정 여부","select",false,["아이디어","임시 설정","확정","폐기"]],["summary","한 줄 설명","text"],["detail","상세 설정","textarea"],["related","관련 인물 / 회차","text"]
  ]},
  plot:{title:"스토리 & 플롯",desc:"이야기의 큰 흐름과 사건을 설계해요.",icon:"⌁",fields:[
    ["title","사건 / 플롯 이름","text",true],["stage","이야기 단계","select",false,["도입","전개","중반","위기","절정","결말","외전"]],
    ["status","진행 상태","select",false,["구상","예정","작성 중","완료","보류"]],["viewpoint","관점 인물","text"],["summary","사건 요약","textarea"],["change","사건 이후 달라지는 점","textarea"]
  ]},
  episodes:{title:"회차 관리",desc:"회차별 개요와 집필 진행 상황을 추적해요.",icon:"✎",fields:[
    ["title","회차 제목","text",true],["number","회차 번호","number"],["status","집필 상태","select",false,["아이디어","개요","초고","수정","퇴고","발행"]],
    ["wordcount","글자 수","number"],["due","마감일","date"],["summary","회차 내용 / 장면 구성","textarea"],["body","원고 본문","textarea"],["hook","엔딩 후킹 / 다음 회차 메모","textarea"]
  ]},
  ideas:{title:"아이디어 보관함",desc:"스쳐 지나가는 영감도 놓치지 말고 모아 둬요.",icon:"✧",fields:[
    ["title","아이디어 제목","text",true],["kind","종류","select",false,["장면","대사","인물","설정","반전","소재","제목","기타"]],
    ["status","상태","select",false,["보관","검토","채택","보류","폐기"]],["summary","아이디어 내용","textarea"],["use","활용 메모","textarea"]
  ]},
  clues:{title:"복선 & 떡밥",desc:"심어 둔 단서와 회수 시점을 잊지 않도록 관리해요.",icon:"◇",fields:[
    ["title","복선 이름 / 내용","text",true],["kind","종류","text"],["planted","최초 등장","text"],["payoff","회수 예정","text"],
    ["status","회수 상태","select",false,["구상","설치 완료","진행 중","회수 완료","미회수 유지"]],["meaning","실제 의미 / 회수 메모","textarea"]
  ]},
  relations:{title:"인물 관계",desc:"인물 사이의 관계와 변화 과정을 기록해요.",icon:"♡",fields:[
    ["title","관계 이름 (예: A ↔ B)","text",true],["personA","인물 A","text"],["personB","인물 B","text"],
    ["aToB","A가 B를 생각하는 방식","textarea"],["bToA","B가 A를 생각하는 방식","textarea"],["change","관계 변화 계기","textarea"]
  ]},
  resources:{title:"자료 보관함",desc:"참고 링크, 이미지, 자료 출처를 모아 둬요.",icon:"▧",fields:[
    ["title","자료 이름","text",true],["kind","자료 유형","select",false,["이미지","링크","문서","영상","음악·분위기","기타"]],
    ["url","자료 링크","url"],["source","출처 / 제작자","text"],["notes","참고할 부분 / 이용 조건","textarea"]
  ]}

  ,snippets:{title:"문장 & 대사 보관함",desc:"마음에 드는 문장과 대사를 모아 둬요.",icon:"❝",fields:[
    ["title","문장 / 대사","textarea",true],["speaker","말한 인물","text"],["scene","상황 / 장면","text"]
  ]},
  places:{title:"지도 & 장소",desc:"이야기 속 장소와 지역 정보를 정리해요.",icon:"⌖",fields:[
    ["title","장소 이름","text",true],["region","소속 지역 / 국가","text"],["kind","장소 유형","text"],["description","설명","textarea"],["landmarks","주요 특징","textarea"],["coordinates","지도 메모 / 좌표","text"]
  ]},
  nations:{title:"국가 & 종족 도감",desc:"국가, 종족, 문화와 특징을 정리해요.",icon:"♜",fields:[
    ["title","국가 / 종족 이름","text",true],["kind","분류","select",false,["국가","종족","세력","문화권","기타"]],["leader","지도자 / 대표","text"],["traits","특징","textarea"],["culture","문화와 관습","textarea"],["relations","주요 관계","textarea"]
  ]},
  powers:{title:"마법 & 능력 도감",desc:"마법, 기술, 능력의 규칙과 한계를 기록해요.",icon:"✧",fields:[
    ["title","능력 이름","text",true],["kind","분류","text"],["user","사용자 / 종족","text"],["effect","효과","textarea"],["limits","대가와 한계","textarea"],["origin","기원 / 획득 방법","textarea"]
  ]},
  timeline:{title:"세계관 연표",desc:"세계의 역사와 주요 사건을 시간순으로 정리해요.",icon:"⌁",fields:[
    ["title","사건 이름","text",true],["date","시기 / 연도","text"],["place","장소","text"],["people","관련 인물","text"],["detail","사건 내용","textarea"]
  ]},
  tasks:{title:"집필 일정 & 체크리스트",desc:"마감일과 오늘의 집필 목표를 관리해요.",icon:"☑",fields:[
    ["title","할 일","text",true],["due","마감일","date"],["kind","분류","select",false,["집필","퇴고","설정","조사","기타"]],["status","상태","select",false,["할 일","진행 중","완료"]],["notes","메모","textarea"]
  ]},
  moodboard:{title:"작품 무드보드",desc:"작품의 분위기를 이미지와 메모로 모아 둬요.",icon:"▧",fields:[
    ["title","자료 제목","text",true],["caption","설명 / 분위기","textarea"],["tags","태그","text"]
  ]}
};
let db = loadDB(), currentView="home", editing=null, writerEpisodeId=null, writerTimer=null, editingImageData=null;

let supabaseClient=null, currentUser=null, isSignup=false, cloudReady=false, saveTimer=null, cloudChannel=null;
const cloudConfig=window.NOVEL_ATELIER_CONFIG||{};
if(window.supabase?.createClient && cloudConfig.url && cloudConfig.anonKey && !cloudConfig.url.includes("YOUR_") && !cloudConfig.anonKey.includes("YOUR_")) {
  supabaseClient=window.supabase.createClient(cloudConfig.url,cloudConfig.anonKey);
}
function loadDB(){try{return JSON.parse(localStorage.getItem(DB_KEY))||{}}catch{return {}}}
function saveDB(){
  localStorage.setItem(DB_KEY,JSON.stringify(db));
  if(currentUser && cloudReady) scheduleCloudSave();
}
function setSyncStatus(message){const el=document.getElementById("syncStatus");if(el)el.textContent=message}
function scheduleCloudSave(){clearTimeout(saveTimer);setSyncStatus("저장 대기 중…");saveTimer=setTimeout(saveCloud,650)}
async function saveCloud(){
  if(!supabaseClient||!currentUser||!cloudReady)return;
  setSyncStatus("클라우드 저장 중…");
  const {error}=await supabaseClient.from("novel_workspaces").upsert({user_id:currentUser.id,data:db,updated_at:new Date().toISOString()},{onConflict:"user_id"});
  if(error){setSyncStatus("동기화 오류");toast("클라우드 저장에 실패했어요. 인터넷과 설정을 확인해 주세요.");console.error(error)}else setSyncStatus("동기화 완료 ✓");
}
async function loadCloud(){
  if(!supabaseClient||!currentUser)return;
  cloudReady=false;setSyncStatus("클라우드 불러오는 중…");
  const {data,error}=await supabaseClient.from("novel_workspaces").select("data").eq("user_id",currentUser.id).maybeSingle();
  if(error){setSyncStatus("동기화 오류");toast("클라우드 데이터를 불러오지 못했어요.");console.error(error);return}
  if(data?.data && typeof data.data==="object"){db=data.data;localStorage.setItem(DB_KEY,JSON.stringify(db))}
  else {const {error:insertError}=await supabaseClient.from("novel_workspaces").insert({user_id:currentUser.id,data:db});if(insertError)console.error(insertError)}
  cloudReady=true;setSyncStatus("동기화 완료 ✓");render();
  if(cloudChannel)await supabaseClient.removeChannel(cloudChannel);
  cloudChannel=supabaseClient.channel("workspace-"+currentUser.id).on("postgres_changes",{event:"UPDATE",schema:"public",table:"novel_workspaces",filter:"user_id=eq."+currentUser.id},payload=>{
    const remote=payload.new?.data;
    if(remote && JSON.stringify(remote)!==JSON.stringify(db)){db=remote;localStorage.setItem(DB_KEY,JSON.stringify(db));render();setSyncStatus("다른 기기 변경사항 동기화 ✓")}
  }).subscribe();
}
function updateAuthUI(){const b=document.getElementById("authButton");if(!b)return;b.textContent=currentUser?"로그아웃":"로그인";setSyncStatus(currentUser?"클라우드 연결됨":"로그인 필요")}
async function initCloud(){
  const b=document.getElementById("authButton");
  if(!supabaseClient){setSyncStatus("클라우드 설정 필요");if(b)b.title="config.js에 Supabase 설정을 입력해 주세요.";return}
  const {data:{session}}=await supabaseClient.auth.getSession();currentUser=session?.user||null;updateAuthUI();
  if(currentUser)await loadCloud();
  supabaseClient.auth.onAuthStateChange(async(_event,session)=>{currentUser=session?.user||null;updateAuthUI();if(currentUser)await loadCloud();else{cloudReady=false;db=loadDB();render()}});
}
function items(key){return (db[key]||[]).filter(x=>!x.deletedAt)}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function dateLabel(){return new Intl.DateTimeFormat("ko-KR",{year:"numeric",month:"long",day:"numeric",weekday:"long"}).format(new Date())}
function setView(view){currentView=view;document.addEventListener("input",e=>{if(e.target.id==="manuscript"){clearTimeout(writerTimer);const st=document.getElementById("writerSaveState");if(st)st.textContent="저장 중…";writerTimer=setTimeout(saveWriterBody,500)}});
document.querySelectorAll(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));document.getElementById("sidebar").classList.remove("open");render();window.scrollTo(0,0)}
function pageTitle(title,desc,button=""){return `<div class="page-title"><div><h1>${title}</h1><p>${desc}</p></div>${button}</div>`}
function addButton(key,label="새 항목 추가"){return `<button class="btn primary" onclick="openEditor('${key}')">＋ ${label}</button>`}
function tagClass(i){return ["","mint","lav","peach"][i%4]}
function card(key,item,index){const meta=[item.genre,item.status,item.kind,item.stage].filter(Boolean).join(" · ");return `<article class="entry-card"><div class="card-top"><span class="tag ${tagClass(index)}">${esc(meta||categories[key].title)}</span><span style="color:#c8b9c3;font-size:15px">${categories[key].icon}</span></div>${key==="characters"&&(item.profileImage||item.profile)?`<img class="card-avatar" src="${item.profileImage||esc(item.profile)}" alt="${esc(item.title)} 프로필">`:""}<h3>${esc(item.title)}</h3><p>${esc(item.summary||item.detail||item.notes||item.goal||"기록된 설명이 없어요.")}</p>${key==="characters"?`<small class="appearance-count">등장 회차 ${items("episodes").filter(e=>(e.body||"").includes(item.title)||(e.summary||"").includes(item.title)).map(e=>e.number?e.number+"화":e.title).join(", ")||"아직 확인된 회차 없음"}</small>`:""}${key==="works"?`<div class="progress-track"><span style="width:${Math.max(0,Math.min(100,Number(item.progress)||0))}%"></span></div>`:""}<div class="card-foot"><span>${esc(item.updated||"방금 기록")} ${item.favorite?" · ★ 즐겨찾기":""}</span><div class="card-actions"><button class="text-btn" onclick="toggleFavorite('${key}','${item.id}')">☆</button><button class="text-btn" onclick="openEditor('${key}','${item.id}')">수정</button><button class="text-btn" onclick="removeItem('${key}','${item.id}')">삭제</button></div></div>${item.tags?`<small class="card-tags">#${esc(item.tags).replace(/[, ]+/g," #")}</small>`:""}</article>`}
function renderHome(){const work=items("works"),ep=items("episodes"),idea=items("ideas"),clue=items("clues");return `<div class="hero"><span class="eyebrow">A LITTLE SPACE FOR BIG STORIES</span><h1>상상한 이야기가<br>머무는 나만의 작업실</h1><p>장르에 구애받지 않고, 떠오른 세계와 인물과 이야기를 자유롭게 기록해 보세요.<br>당신의 속도로 한 페이지씩 완성하면 돼요.</p><div class="hero-date">${dateLabel()}</div></div>
<div class="stats"><div class="stat"><span class="dot"></span><div class="label">내 작품</div><strong>${work.length}</strong><small>기록된 작품</small></div><div class="stat"><span class="dot" style="background:#d8d1ee"></span><div class="label">집필 회차</div><strong>${ep.length}</strong><small>작성한 회차 기록</small></div><div class="stat"><span class="dot" style="background:#d5e7dc"></span><div class="label">아이디어</div><strong>${idea.length}</strong><small>보관 중인 영감</small></div><div class="stat"><span class="dot" style="background:#f0ddc9"></span><div class="label">미회수 복선</div><strong>${clue.filter(x=>x.status!=="회수 완료").length}</strong><small>확인할 이야기 조각</small></div></div>
<div class="section-head"><div><h2>✿ 빠른 기록</h2><p>생각이 떠오르면 바로 추가해 보세요.</p></div></div><div class="panel"><div class="quick-grid">${[["works","▤","새 작품"],["characters","♙","캐릭터"],["world","⌘","세계관"],["episodes","✎","회차"],["ideas","✧","아이디어"],["clues","◇","복선"],["relations","♡","관계"],["resources","▧","자료"]].map(([k,i,l])=>`<button class="quick" onclick="openEditor('${k}')"><i>${i}</i><b>${l}</b></button>`).join("")}</div></div>
<div class="section-head"><div><h2>📚 최근 작업</h2><p>최근에 추가한 항목을 모아봤어요.</p></div><button class="text-btn" onclick="setView('works')">작품 전체 보기 →</button></div>
<div class="dashboard-grid"><div class="panel"><div class="panel-title"><h3>내 작품</h3><span>${work.length} WORKS</span></div>${work.slice(-4).reverse().map((x,i)=>`<div class="list-row"><div class="mini-icon">▤</div><div><b>${esc(x.title)}</b><small>${esc(x.genre||"장르 미지정")} · ${esc(x.status||"기획 중")}</small></div><span class="row-end">${Number(x.progress)||0}%</span></div>`).join("")||`<div class="empty-card"><b>첫 작품을 등록해 보세요.</b><p>어떤 장르든 괜찮아요. 이야기의 시작을 기록해요.</p>${addButton("works","작품 등록")}</div>`}</div>
<div class="panel"><div class="panel-title"><h3>보관한 아이디어</h3><span>${idea.length} IDEAS</span></div>${idea.slice(-4).reverse().map(x=>`<div class="list-row"><div class="mini-icon" style="background:#f0edf8;color:#8e83ae">✧</div><div><b>${esc(x.title)}</b><small>${esc(x.kind||"아이디어")} · ${esc(x.status||"보관")}</small></div></div>`).join("")||`<div class="empty-card"><b>영감을 모아 보세요.</b><p>짧은 문장 하나도 좋은 시작이에요.</p>${addButton("ideas","아이디어 추가")}</div>`}</div></div>`}
function renderCollection(key,filter=""){const c=categories[key],arr=items(key).filter(x=>JSON.stringify(x).toLowerCase().includes(filter.toLowerCase()));let body=key==="episodes"?`<div class="table-wrap"><table class="data-table"><thead><tr><th>회차</th><th>제목</th><th>상태</th><th>글자 수</th><th> </th></tr></thead><tbody>${arr.sort((a,b)=>(+a.number||0)-(+b.number||0)).map(x=>`<tr><td>${esc(x.number||"-")}</td><td>${esc(x.title)}</td><td><span class="status ${x.status==="발행"?"done":x.status==="초고"?"progress":""}">${esc(x.status||"아이디어")}</span></td><td>${esc(x.wordcount||"-")}</td><td><button class="text-btn" onclick="openEditor('${key}','${x.id}')">열기 / 수정</button></td></tr>`).join("")||`<tr><td colspan="5" style="text-align:center;padding:35px;color:#aaa">아직 등록된 회차가 없어요.</td></tr>`}</tbody></table></div>`:`<div class="cards-grid">${arr.map((x,i)=>card(key,x,i)).join("")||`<div class="empty-card"><div style="font-size:28px;color:#d4b7c5">${c.icon}</div><b>아직 등록된 항목이 없어요.</b><p>첫 기록을 추가해 작업실을 채워 보세요.</p>${addButton(key)}</div>`}</div>`;
return `${pageTitle(c.title,c.desc,addButton(key))}<div class="toolbar"><input id="collectionSearch" placeholder="이 목록에서 검색..." value="${esc(filter)}" oninput="refreshCollection('${key}',this.value)"><span style="font-size:10px;color:#aaa">${arr.length}개 항목</span></div>${body}`}

function toggleFavorite(key,id){const x=(db[key]||[]).find(v=>v.id===id);if(!x)return;x.favorite=!x.favorite;saveDB();render();toast(x.favorite?"즐겨찾기에 추가했어요.":"즐겨찾기에서 뺐어요.")}
function allEntries(){return Object.entries(db).filter(([k,v])=>Array.isArray(v)).flatMap(([key,v])=>v.map(x=>({...x,_key:key})))}
function renderWriter(){
 const eps=items("episodes").slice().sort((a,b)=>(+a.number||0)-(+b.number||0));
 const chosen=eps.find(x=>x.id===writerEpisodeId)||eps[0];
 if(!chosen)return `${pageTitle("집필실","회차를 먼저 추가하면 원고를 작성할 수 있어요.",addButton("episodes","회차 추가"))}<div class="empty-card">등록된 회차가 없어요.</div>`;
 writerEpisodeId=chosen.id;
 const body=chosen.body||"", chars=body.length, noSpace=body.replace(/\s/g,"").length, words=body.trim()?body.trim().split(/\s+/).length:0;
 const versions=chosen.versions||[];
 return `${pageTitle("전문 집필실","원고는 입력할 때마다 자동 저장돼요.")}<div class="writer-toolbar"><select id="writerEpisode" onchange="writerEpisodeId=this.value;render()">${eps.map(e=>`<option value="${e.id}" ${e.id===chosen.id?"selected":""}>${esc(e.number?e.number+"화 · ":"")}${esc(e.title)}</option>`).join("")}</select><span id="writerSaveState">자동 저장 사용 중</span></div><div class="writer-stats"><span>공백 포함 <b>${chars.toLocaleString("ko-KR")}</b>자</span><span>공백 제외 <b>${noSpace.toLocaleString("ko-KR")}</b>자</span><span>어절 <b>${words.toLocaleString("ko-KR")}</b>개</span><span>버전 <b>${versions.length}</b>개</span></div><textarea class="manuscript" id="manuscript" placeholder="이곳에 이야기를 써 내려가세요. 입력한 내용은 자동 저장됩니다.">${esc(body)}</textarea><div class="writer-bottom"><button class="btn ghost" onclick="saveVersion('${chosen.id}')">현재 원고 버전 보관</button><span>자동 저장은 이 브라우저에 우선 저장되고, 로그인 상태라면 클라우드에도 동기화돼요.</span></div><div class="panel version-panel"><div class="panel-title"><h3>원고 버전 기록</h3><span>최대 최근 30개</span></div>${versions.slice().reverse().map((v,i)=>`<div class="list-row"><div><b>${new Date(v.at).toLocaleString("ko-KR")}</b><small>${(v.body||"").length.toLocaleString("ko-KR")}자</small></div><button class="text-btn" onclick="restoreVersion('${chosen.id}',${versions.length-1-i})">이 버전 복구</button></div>`).join("")||`<p class="muted">아직 보관한 버전이 없어요.</p>`}</div>`;
}
function saveWriterBody(){
 const area=document.getElementById("manuscript");if(!area||!writerEpisodeId)return;
 const ep=items("episodes").find(x=>x.id===writerEpisodeId);if(!ep)return;
 ep.body=area.value;ep.wordcount=area.value.length;ep.lastWrittenDate=new Date().toISOString().slice(0,10);ep.updated=new Date().toLocaleString("ko-KR");saveDB();
 const state=document.getElementById("writerSaveState");if(state)state.textContent="저장 완료 · "+new Date().toLocaleTimeString("ko-KR");
 const stats=document.querySelector(".writer-stats");if(stats){const b=area.value;stats.innerHTML=`<span>공백 포함 <b>${b.length.toLocaleString("ko-KR")}</b>자</span><span>공백 제외 <b>${b.replace(/\s/g,"").length.toLocaleString("ko-KR")}</b>자</span><span>어절 <b>${(b.trim()?b.trim().split(/\s+/).length:0).toLocaleString("ko-KR")}</b>개</span><span>버전 <b>${(ep.versions||[]).length}</b>개</span>`}
}
function saveVersion(id){const ep=items("episodes").find(x=>x.id===id);if(!ep)return;ep.versions=ep.versions||[];ep.versions.push({at:new Date().toISOString(),body:ep.body||""});ep.versions=ep.versions.slice(-30);saveDB();render();toast("원고 버전을 보관했어요.")}
function restoreVersion(id,index){const ep=items("episodes").find(x=>x.id===id);const v=ep?.versions?.[index];if(!v||!confirm("이 버전의 원고로 복구할까요? 현재 내용은 덮어써집니다."))return;ep.body=v.body;ep.wordcount=v.body.length;saveDB();render();toast("원고를 복구했어요.")}
function renderRelations(){
 const chars=items("characters"), rel=items("relations");
 return `${pageTitle("시각적 인물 관계도","인물 관계 기록을 카드 형태로 한눈에 확인해요.",addButton("relations","관계 추가"))}<div class="relation-map">${chars.map(c=>`<div class="relation-node"><b>${esc(c.title)}</b><small>${esc(c.role||c.affiliation||"인물")}</small>${c.secret?`<span>비밀 설정 있음</span>`:""}</div>`).join("")||`<p>캐릭터를 먼저 등록해 주세요.</p>`}</div><div class="panel"><div class="panel-title"><h3>관계 연결 목록</h3><span>${rel.length}개 관계</span></div>${rel.map(r=>`<div class="relation-line"><b>${esc(r.personA||"?")} ↔ ${esc(r.personB||"?")}</b><span>${esc(r.title)}</span><small>${esc(r.change||"관계 설명을 추가해 보세요.")}</small></div>`).join("")||`<p class="muted">관계를 추가하면 이곳에 표시돼요.</p>`}</div>`;
}
function renderCalendar(){
 const tasks=items("tasks"), eps=items("episodes").filter(e=>e.due);
 const rows=[...tasks.map(x=>({...x,source:"일정"})),...eps.map(x=>({...x,title:(x.number?x.number+"화 · ":"")+x.title,source:"회차 마감"}))].filter(x=>x.due).sort((a,b)=>a.due.localeCompare(b.due));
 const today=new Date().toISOString().slice(0,10);
 return `${pageTitle("집필 달력","마감일과 예정된 작업을 날짜순으로 확인해요.",addButton("tasks","일정 추가"))}<div class="calendar-grid">${rows.map(x=>`<div class="calendar-item ${x.due<today&&x.status!=="완료"?"overdue":""}"><b>${esc(x.due)}</b><span>${esc(x.title)}</span><small>${esc(x.source)} · ${esc(x.status||"예정")}</small></div>`).join("")||`<div class="empty-card">아직 등록된 일정이 없어요. 할 일이나 회차에 마감일을 추가해 보세요.</div>`}</div><div class="panel goal-panel"><h3>오늘의 집필 목표</h3><p>오늘 작성한 글자 수 목표를 설정하고 진행 상황을 확인해요.</p><div class="goal-row"><input id="dailyGoal" type="number" min="1" value="${Number(db.dailyGoal)||1000}" aria-label="일일 목표 글자 수"><button class="btn primary" onclick="setDailyGoal()">목표 저장</button></div><p>목표는 ${(Number(db.dailyGoal)||1000).toLocaleString("ko-KR")}자예요. 오늘 수정한 회차 원고의 글자 수 합계는 ${todayWords().toLocaleString("ko-KR")}자입니다.</p><div class="progress-track"><span style="width:${Math.min(100,Math.round(todayWords()/(Number(db.dailyGoal)||1000)*100))}%"></span></div></div>`;
}
function todayWords(){const today=new Date().toISOString().slice(0,10);return items("episodes").reduce((n,e)=>n+(e.lastWrittenDate===today?Number(e.wordcount)||0:0),0)}
function setDailyGoal(){db.dailyGoal=Math.max(1,Number(document.getElementById("dailyGoal").value)||1000);saveDB();render();toast("일일 목표를 저장했어요.")}
function renderStats(){const eps=items("episodes"), total=eps.reduce((n,e)=>n+(Number(e.wordcount)||((e.body||"").length)),0), done=eps.filter(e=>e.status==="발행").length, tasks=items("tasks");return `${pageTitle("집필 통계","작업실에 쌓인 기록을 숫자로 돌아봐요.")}<div class="stats"><div class="stat"><div class="label">전체 작품</div><strong>${items("works").length}</strong><small>등록한 작품</small></div><div class="stat"><div class="label">회차</div><strong>${eps.length}</strong><small>등록한 회차</small></div><div class="stat"><div class="label">누적 글자 수</div><strong>${total.toLocaleString("ko-KR")}</strong><small>원고 기준</small></div><div class="stat"><div class="label">발행 회차</div><strong>${done}</strong><small>상태가 발행인 회차</small></div></div><div class="panel"><h3>체크리스트 진행 상황</h3><p>완료 ${tasks.filter(t=>t.status==="완료").length} / 전체 ${tasks.length}개</p></div>`}
function renderTrash(){const deleted=Object.entries(db).filter(([k,v])=>Array.isArray(v)).flatMap(([key,v])=>v.filter(x=>x.deletedAt).map(x=>({...x,_key:key})));return `${pageTitle("휴지통","삭제한 항목을 복구하거나 영구 삭제할 수 있어요.")}<div class="cards-grid">${deleted.map(x=>`<article class="entry-card"><span class="tag">${esc(categories[x._key]?.title||x._key)}</span><h3>${esc(x.title||"제목 없음")}</h3><p>삭제일: ${esc(x.deletedAt)}</p><div class="card-actions"><button class="text-btn" onclick="restoreDeleted('${x._key}','${x.id}')">복구</button><button class="text-btn" onclick="purgeDeleted('${x._key}','${x.id}')">영구 삭제</button></div></article>`).join("")||`<div class="empty-card">휴지통이 비어 있어요.</div>`}</div>`}
function restoreDeleted(k,id){const x=(db[k]||[]).find(v=>v.id===id);if(x){delete x.deletedAt;saveDB();render();toast("항목을 복구했어요.")}}
function purgeDeleted(k,id){if(!confirm("영구 삭제할까요? 되돌릴 수 없어요."))return;db[k]=(db[k]||[]).filter(v=>v.id!==id);saveDB();render()}
function renderFavorites(){const list=allEntries().filter(x=>x.favorite);return `${pageTitle("즐겨찾기","중요한 설정과 기록을 빠르게 찾아요.")}<div class="cards-grid">${list.map((x,i)=>card(x._key,x,i)).join("")||`<div class="empty-card">즐겨찾기한 항목이 없어요.</div>`}</div>`}

function readCharacterImage(e){const file=e.target.files?.[0];if(!file)return;if(file.size>1500000){alert("이미지는 1.5MB 이하로 선택해 주세요.");e.target.value="";return}const r=new FileReader();r.onload=()=>{editingImageData=r.result;toast("프로필 이미지를 불러왔어요.")};r.readAsDataURL(file)}
function renderMoodboard(){return `${pageTitle("이미지 & 무드보드","작품 분위기, 참고 이미지, 지도 이미지를 모아 둬요.")}<div class="panel upload-panel"><h3>이미지 추가</h3><form id="moodForm" onsubmit="addMoodImage(event)"><div class="field"><label>이미지 제목</label><input name="title" required placeholder="예: 왕궁의 분위기"></div><div class="field"><label>설명 / 태그</label><input name="caption" placeholder="예: 새벽, 은은한 금빛, 고요함"></div><div class="field"><label>이미지 파일 (1.5MB 이하)</label><input type="file" name="image" accept="image/*" required></div><button class="btn primary" type="submit">무드보드에 추가</button></form><p class="muted">업로드 이미지는 현재 작업실 데이터에 포함되어 저장돼요. 큰 파일을 많이 올리면 동기화 및 백업 용량이 커질 수 있어요.</p></div><div class="mood-grid">${items("moodboard").slice().reverse().map(x=>`<article class="mood-card"><img src="${x.image||""}" alt="${esc(x.title)}"><div><b>${esc(x.title)}</b><p>${esc(x.caption||"")}</p><button class="text-btn" onclick="removeItem('moodboard','${x.id}')">휴지통으로</button></div></article>`).join("")||`<div class="empty-card">아직 이미지가 없어요.</div>`}</div>`}
function addMoodImage(e){e.preventDefault();const form=e.currentTarget,file=form.image.files?.[0];if(!file)return;if(file.size>1500000){alert("이미지는 1.5MB 이하로 선택해 주세요.");return}const r=new FileReader();r.onload=()=>{db.moodboard=db.moodboard||[];db.moodboard.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title:form.title.value.trim(),caption:form.caption.value.trim(),image:r.result,createdAt:new Date().toISOString()});saveDB();render();toast("무드보드에 이미지를 추가했어요.")};r.readAsDataURL(file)}
function renderSettings(){return `${pageTitle("백업 & 설정","소중한 창작 기록을 안전하게 보관하세요.")}<div class="notice">${supabaseClient?"클라우드 로그인 후에는 같은 계정으로 접속한 기기 사이에 기록이 자동 동기화됩니다. 중요한 원고는 JSON으로도 정기 백업해 주세요.":"클라우드 동기화를 사용하려면 config.js에 Supabase 프로젝트 URL과 공개 키를 설정해야 합니다. 설정 전에는 이 브라우저에만 저장됩니다."}</div><div class="settings-grid"><div class="settings-card"><h3>⇩ 전체 데이터 백업</h3><p>작품, 캐릭터, 세계관, 회차 등 모든 기록을 JSON 파일로 저장합니다.</p><button class="btn primary" onclick="exportData()">백업 파일 다운로드</button></div><div class="settings-card"><h3>⇧ 백업 불러오기</h3><p>이전에 내보낸 JSON 백업 파일을 불러옵니다. 현재 데이터에 합치는 대신 전체 교체됩니다.</p><label class="btn ghost file-label">파일 선택<input type="file" accept="application/json,.json" onchange="importData(event)"></label></div><div class="settings-card"><h3>☁ 클라우드 동기화</h3><p>현재 상태: ${currentUser?"로그인됨":"로그아웃"}. 같은 계정으로 로그인하면 기기 간 기록을 동기화합니다. Supabase 설정과 데이터베이스 정책이 필요합니다.</p><button class="btn ghost" onclick="document.getElementById('authButton').click()">${currentUser?"계정 로그아웃":"로그인 / 회원가입"}</button></div><div class="settings-card"><h3>⌁ GitHub Pages 배포</h3><p>이 폴더의 index.html, style.css, app.js를 GitHub 저장소 최상위에 올린 뒤 Settings → Pages → Deploy from a branch → main / root를 선택하세요.</p><button class="btn ghost" onclick="copyDeploy()">배포 순서 복사</button></div><div class="settings-card"><h3>♡ 기록 초기화</h3><p>현재 브라우저에 저장된 모든 작업실 데이터를 삭제합니다. 먼저 백업하는 것을 권장해요.</p><button class="btn ghost" onclick="resetData()">모든 데이터 초기화</button></div></div>`}
function render(){const content=document.getElementById("content");const titles={home:"대시보드",settings:"백업 & 설정"};document.getElementById("breadcrumb").innerHTML=`나의 작업실 <span>/</span> ${titles[currentView]||categories[currentView]?.title||""}`;if(currentView==="home")content.innerHTML=renderHome();else if(currentView==="settings")content.innerHTML=renderSettings();else if(currentView==="writer")content.innerHTML=renderWriter();else if(currentView==="relations")content.innerHTML=renderRelations();else if(currentView==="calendar")content.innerHTML=renderCalendar();else if(currentView==="stats")content.innerHTML=renderStats();else if(currentView==="trash")content.innerHTML=renderTrash();else if(currentView==="favorites")content.innerHTML=renderFavorites();else content.innerHTML=renderCollection(currentView)}
function refreshCollection(key,q){const y=window.scrollY;document.getElementById("content").innerHTML=renderCollection(key,q);const input=document.getElementById("collectionSearch");input?.focus();input?.setSelectionRange(q.length,q.length);window.scrollTo(0,y)}
function openEditor(key,id=null){editing={key,id};const c=categories[key],item=id?items(key).find(x=>x.id===id)||{}:{};document.getElementById("modalEyebrow").textContent=id?"EDIT ENTRY":"NEW ENTRY";document.getElementById("modalTitle").textContent=id?"항목 수정":`${c.title} 추가`;editingImageData=null;document.getElementById("formFields").innerHTML=c.fields.map(([name,label,type,required,opts])=>{let val=item[name]??"";let control=type==="textarea"?`<textarea name="${name}" placeholder="${label}을(를) 입력하세요.">${esc(val)}</textarea>`:type==="select"?`<select name="${name}"><option value="">선택하세요</option>${opts.map(o=>`<option ${val===o?"selected":""}>${o}</option>`).join("")}</select>`:`<input name="${name}" type="${type}" value="${esc(val)}" ${required?"required":""} placeholder="${label}">`;return `<div class="field ${type==="textarea"?"full":""}"><label>${label}${required?" *":""}</label>${control}</div>`}).join("")+`<div class="field"><label>태그 (쉼표로 구분)</label><input name="tags" value="${esc(item.tags||"")}" placeholder="예: 주인공, 왕국, 비밀"></div><div class="field"><label><input name="favorite" type="checkbox" value="true" ${item.favorite?"checked":""}> 즐겨찾기에 추가</label></div>`+(key==="characters"?`<div class="field full"><label>프로필 이미지 업로드</label><input type="file" accept="image/*" id="characterImageFile" onchange="readCharacterImage(event)">${item.profileImage?`<img class="upload-preview" src="${item.profileImage}" alt="현재 프로필 이미지">`:""}</div>`:"");document.getElementById("editor").showModal()}
document.getElementById("editorForm").addEventListener("submit",e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();if(!editing)return;const data=Object.fromEntries(new FormData(e.currentTarget).entries());data.favorite=data.favorite==="true";if(data.tags)data.tags=data.tags.trim();if(editingImageData)data.profileImage=editingImageData;const {key,id}=editing;if(key==="episodes"&&data.body!==undefined){data.wordcount=data.body.length;data.lastWrittenDate=new Date().toISOString().slice(0,10)}db[key]=db[key]||[];if(id){const idx=db[key].findIndex(x=>x.id===id);if(idx>=0)db[key][idx]={...db[key][idx],...data,updated:"수정됨"};}else db[key].push({...data,id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),updated:"방금 추가"});saveDB();document.getElementById("editor").close();toast("작업실에 저장했어요 ✿");render()});
function removeItem(key,id){if(!confirm("이 항목을 삭제할까요?"))return;const target=(db[key]||[]).find(x=>x.id===id);if(target)target.deletedAt=new Date().toLocaleString("ko-KR");saveDB();render();toast("휴지통으로 이동했어요.")}
function exportData(){const blob=new Blob([JSON.stringify({app:"Novel Atelier",version:1,exportedAt:new Date().toISOString(),data:db},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="novel-atelier-backup.json";a.click();URL.revokeObjectURL(a.href);toast("백업 파일을 만들었어요.")}
function importData(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const parsed=JSON.parse(r.result);const data=parsed.data||parsed;if(!confirm("현재 데이터를 백업 파일의 내용으로 교체할까요?"))return;db=data;saveDB();render();toast("백업을 불러왔어요.")}catch{alert("올바른 백업 JSON 파일이 아니에요.")}};r.readAsText(f);e.target.value=""}
function resetData(){if(!confirm("정말 모든 기록을 삭제할까요? 이 작업은 되돌릴 수 없어요."))return;db={};saveDB();render();toast("작업실을 초기화했어요.")}
function copyDeploy(){const s="1. GitHub에서 새 Public repository를 만듭니다.\\n2. index.html, style.css, app.js 세 파일을 저장소 최상위에 업로드합니다.\\n3. Settings → Pages로 이동합니다.\\n4. Build and deployment에서 Deploy from a branch를 선택합니다.\\n5. Branch: main, Folder: / (root)를 선택하고 Save를 누릅니다.\\n6. 잠시 기다린 뒤 표시되는 github.io 주소로 접속합니다.";navigator.clipboard?.writeText(s).then(()=>toast("배포 순서를 복사했어요."),()=>alert(s))}
document.querySelectorAll(".nav-item[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("exportQuick").addEventListener("click",exportData);
document.getElementById("globalSearch").addEventListener("keydown",e=>{if(e.key!=="Enter")return;const q=e.target.value.trim();if(!q)return;const matches=Object.keys(categories).filter(k=>items(k).some(x=>JSON.stringify(x).toLowerCase().includes(q.toLowerCase())));if(matches.length){setView(matches[0]);document.getElementById("collectionSearch").value=q;refreshCollection(matches[0],q)}else toast("검색 결과가 없어요.")});
render();
setTimeout(()=>{const today=new Date().toISOString().slice(0,10);const due=[...items("tasks"),...items("episodes")].filter(t=>t.due===today&&t.status!=="완료"&&t.status!=="발행");if(due.length)toast(`오늘 마감인 일정이 ${due.length}개 있어요.`)},500);
const authDialog=document.getElementById("authDialog");
document.getElementById("authButton")?.addEventListener("click",async()=>{
  if(currentUser){if(confirm("로그아웃할까요?")){await supabaseClient?.auth.signOut();toast("로그아웃했어요.")}return}
  if(!supabaseClient){alert("아직 Supabase 설정이 완료되지 않았어요. ZIP 안의 설정 안내를 먼저 확인해 주세요.");return}
  document.getElementById("authError").textContent="";authDialog.showModal();
});
document.getElementById("closeAuth")?.addEventListener("click",()=>authDialog.close());
document.getElementById("toggleAuthMode")?.addEventListener("click",()=>{isSignup=!isSignup;document.getElementById("authTitle").textContent=isSignup?"새 계정 만들기":"작업실 로그인";document.getElementById("authSubmit").textContent=isSignup?"회원가입":"로그인";document.getElementById("toggleAuthMode").textContent=isSignup?"로그인으로 전환":"회원가입으로 전환";document.getElementById("authPassword").autocomplete=isSignup?"new-password":"current-password";document.getElementById("authError").textContent=""});
document.getElementById("authForm")?.addEventListener("submit",async e=>{e.preventDefault();const email=document.getElementById("authEmail").value.trim(),password=document.getElementById("authPassword").value;const submit=document.getElementById("authSubmit"),err=document.getElementById("authError");submit.disabled=true;err.textContent="처리 중…";const result=isSignup?await supabaseClient.auth.signUp({email,password}):await supabaseClient.auth.signInWithPassword({email,password});submit.disabled=false;if(result.error){err.textContent=result.error.message;return}if(isSignup&&!result.data.session){err.textContent="확인 이메일을 보냈어요. 이메일 인증을 마친 뒤 로그인해 주세요.";return}authDialog.close();toast(isSignup?"계정을 만들었어요.":"로그인했어요.")});
initCloud();
