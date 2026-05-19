const $ = id => document.getElementById(id);

const demoExams = [
  {
    "subject": "English Literature Comp 1",
    "date": "2026-05-11",
    "start": "09:00",
    "end": "11:00",
    "room": "Y7 DR",
    "teacher": "English teachers",
    "warmup": "11.6.26 – 8:15am",
    "icon": "📖",
    "done": false
  },
  {
    "subject": "Biology Paper 1",
    "date": "2026-05-12",
    "start": "13:00",
    "end": "14:45",
    "room": "Teams / Y7 DR",
    "teacher": "Science teachers",
    "warmup": "11.5.26 – 12:30pm",
    "icon": "🔬",
    "done": false
  },
  {
    "subject": "Geography Paper 1",
    "date": "2026-05-13",
    "start": "09:00",
    "end": "10:30",
    "room": "Teams / Y7 DR",
    "teacher": "Mr Iddon",
    "warmup": "12–13.5.26 – 8:15am",
    "icon": "🌍",
    "done": false
  },
  {
    "subject": "Maths Paper 1",
    "date": "2026-05-14",
    "start": "09:00",
    "end": "10:30",
    "room": "Maths Classroom / Y7 DR",
    "teacher": "Maths teachers",
    "warmup": "13–14.5.26 – 8:15am",
    "icon": "➗",
    "done": false
  },
  {
    "subject": "Chemistry Paper 1",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:45",
    "room": "B201 / B203 / Y7 DR",
    "teacher": "Science teachers",
    "warmup": "18.5.26 – 8:15am",
    "icon": "⚗️",
    "done": false
  },
  {
    "subject": "English Literature Comp 2",
    "date": "2026-05-19",
    "start": "09:00",
    "end": "11:30",
    "room": "Y7 DR",
    "teacher": "English teachers",
    "warmup": "19.5.26 – 8:15am",
    "icon": "📖",
    "done": false
  },
  {
    "subject": "English Language Comp 1",
    "date": "2026-05-21",
    "start": "09:00",
    "end": "10:45",
    "room": "Y7 DR",
    "teacher": "English teachers",
    "warmup": "21.5.26 – 8:15am",
    "icon": "✏️",
    "done": false
  },
  {
    "subject": "Physics Paper 1",
    "date": "2026-06-02",
    "start": "09:00",
    "end": "10:45",
    "room": "Y7 DR",
    "teacher": "Mr Hurst",
    "warmup": "1.6.26 – 8:15am",
    "icon": "⚛️",
    "done": false
  },
  {
    "subject": "Maths Paper 2",
    "date": "2026-06-03",
    "start": "09:00",
    "end": "10:30",
    "room": "Maths Classroom / Y7 DR",
    "teacher": "Maths teachers",
    "warmup": "2–3.6.26 – 8:15am",
    "icon": "➗",
    "done": false
  },
  {
    "subject": "Geography Paper 2",
    "date": "2026-06-03",
    "start": "13:00",
    "end": "14:30",
    "room": "Teams / Y7 DR",
    "teacher": "Mr Iddon",
    "warmup": "2–3.6.26 – 12:30pm",
    "icon": "🌍",
    "done": false
  },
  {
    "subject": "English Language Comp 2",
    "date": "2026-06-05",
    "start": "09:00",
    "end": "11:00",
    "room": "Y7 DR",
    "teacher": "English teachers",
    "warmup": "5.6.26 – 8:15am",
    "icon": "✏️",
    "done": false
  },
  {
    "subject": "*** STUDY LEAVE STARTS ***",
    "date": "2026-06-07",
    "start": "",
    "end": "",
    "room": "",
    "teacher": "",
    "warmup": "",
    "icon": "⭐",
    "done": false,
    "note": true
  },
  {
    "subject": "Biology Paper 2",
    "date": "2026-06-08",
    "start": "09:00",
    "end": "10:45",
    "room": "B201 / Y7 DR",
    "teacher": "Dr Gordon",
    "warmup": "8.6.26 – 8:15am",
    "icon": "🔬",
    "done": false
  },
  {
    "subject": "Spanish Listening",
    "date": "2026-06-09",
    "start": "09:00",
    "end": "10:45",
    "room": "E105",
    "teacher": "Miss D’Anna",
    "warmup": "9.6.26 – 8:15am",
    "icon": "🇪🇸",
    "done": false
  },
  {
    "subject": "Maths Paper 3",
    "date": "2026-06-10",
    "start": "09:00",
    "end": "10:30",
    "room": "Y7 DR",
    "teacher": "Maths teachers",
    "warmup": "10.6.26 – 8:15am",
    "icon": "➗",
    "done": false
  },
  {
    "subject": "Geography Paper 3",
    "date": "2026-06-11",
    "start": "09:00",
    "end": "10:30",
    "room": "Teams / Y7 DR",
    "teacher": "Mr Iddon",
    "warmup": "11.6.26 – 8:15am",
    "icon": "🌍",
    "done": false
  },
  {
    "subject": "Chemistry Paper 2",
    "date": "2026-06-12",
    "start": "09:00",
    "end": "10:45",
    "room": "Teams",
    "teacher": "Dr Gordon",
    "warmup": "11.6.26 – 3pm",
    "icon": "⚗️",
    "done": false
  },
  {
    "subject": "Physics Paper 2",
    "date": "2026-06-15",
    "start": "09:00",
    "end": "10:45",
    "room": "Y7 DR",
    "teacher": "Mr Hurst",
    "warmup": "15.6.26 – 8:15am",
    "icon": "⚛️",
    "done": false
  },
  {
    "subject": "Spanish Reading",
    "date": "2026-06-16",
    "start": "09:00",
    "end": "10:00",
    "room": "Teams / Y7 DR",
    "teacher": "Miss D’Anna",
    "warmup": "15–16.6.26 – 8:15am",
    "icon": "🇪🇸",
    "done": false
  },
  {
    "subject": "Spanish Writing",
    "date": "2026-06-17",
    "start": "09:00",
    "end": "10:20",
    "room": "E105 / E104",
    "teacher": "Miss D’Anna + team",
    "warmup": "16.6.26 – 10:10am",
    "icon": "🇪🇸",
    "done": false
  }
];

const quotes = [
  "Every small step today leads to a big success tomorrow.",
  "One page, one question, one win at a time.",
  "You don’t need to be perfect — just keep going.",
  "Calm mind, steady effort, strong results.",
  "You’re doing better than you think you are."
];

function loadExams(){
  return JSON.parse(localStorage.getItem("charsExams") || JSON.stringify(demoExams));
}
function saveExams(exams){
  localStorage.setItem("charsExams", JSON.stringify(exams));
}
function fmtDate(dateStr){
  const d = new Date(dateStr + "T12:00:00");
  return {
    day: d.toLocaleDateString("en-GB",{weekday:"short"}).toUpperCase(),
    num: d.toLocaleDateString("en-GB",{day:"numeric"}),
    mon: d.toLocaleDateString("en-GB",{month:"short"}).toUpperCase(),
    full: d
  };
}
function duration(start,end){
  if(!start || !end) return "";
  const [sh,sm]=start.split(":").map(Number), [eh,em]=end.split(":").map(Number);
  let mins=(eh*60+em)-(sh*60+sm);
  if(mins<0) mins+=24*60;
  const h=Math.floor(mins/60), m=mins%60;
  if(h && m) return `${h}h ${m}m`;
  if(h) return `${h}h`;
  return `${m}m`;
}
function timeLabel(t){
  if(!t) return "";
  const [h,m]=t.split(":").map(Number);
  const d=new Date(); d.setHours(h,m,0,0);
  return d.toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});
}
function render(filter="all"){
  let exams = loadExams().sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));
  const today = new Date(); today.setHours(0,0,0,0);

  const filtered = exams.filter(e=>{
    const hour=Number(e.start.split(":")[0]);
    if(filter==="morning") return hour < 12 && !e.done;
    if(filter==="afternoon") return hour >= 12 && !e.done;
    if(filter==="completed") return e.done;
    return true;
  });

  $("examList").innerHTML = filtered.map((e,i)=>{
    const f=fmtDate(e.date);
    if(e.note){
      return `<article class="exam-card study-row" data-index="${exams.indexOf(e)}">
        <div class="datebox"><span>${f.day}</span><b>${f.num}</b><span>${f.mon}</span></div>
        <div><h3>${e.subject}</h3><p>Keep organised and use the time wisely ♡</p></div>
        <div class="subject-icon">${e.icon || "⭐"}</div>
      </article>`;
    }
    return `<article class="exam-card ${e.done?'completed':''}" data-index="${exams.indexOf(e)}">
      <div class="datebox"><span>${f.day}</span><b>${f.num}</b><span>${f.mon}</span></div>
      <div>
        <h3>${e.subject}</h3>
        <p>${timeLabel(e.start)} – ${timeLabel(e.end)} · ${duration(e.start,e.end)}</p>
        <small>${e.teacher || "Teacher TBC"} · ${e.room || "Room TBC"}</small>
        ${e.warmup ? `<small class="warmup">Warm-up: ${e.warmup}</small>` : ""}
      </div>
      <div class="subject-icon">${e.icon || "♡"}</div>
    </article>`;
  }).join("") || `<section class="reminder-card"><p>No exams in this view. ♡</p></section>`;

  document.querySelectorAll(".exam-card").forEach(card=>{
    card.addEventListener("click",()=>{
      const idx=Number(card.dataset.index);
      if(exams[idx].note) return;
      exams[idx].done = !exams[idx].done;
      saveExams(exams);
      render(document.querySelector(".filter.active")?.dataset.filter || "all");
    });
  });

  const left = exams.filter(e=>!e.done).length;
  const done = exams.length-left;
  const progress = exams.length ? Math.round(done/exams.length*100) : 0;
  const future = exams.filter(e=>!e.done).map(e=>fmtDate(e.date).full).filter(d=>d>=today).sort((a,b)=>a-b);
  const days = future.length ? Math.max(0, Math.ceil((future[0]-today)/(1000*60*60*24))) : 0;

  ["examsLeft","statsExamsLeft"].forEach(id=>$(id).textContent=left);
  ["daysToGo","statsDaysToGo"].forEach(id=>$(id).textContent=days);
  ["progressPct","ringPct","statsProgress"].forEach(id=>$(id).textContent=progress+"%");
  $("ring").style.setProperty("--progress", progress+"%");

  const name = localStorage.getItem("charsName") || "Char";
  const hr = new Date().getHours();
  const part = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  $("greeting").textContent = `${part}, ${name}! ♡`;
  $("nameInput").value = name;
  $("dailyQuote").textContent = quotes[new Date().getDate() % quotes.length];
}
document.querySelectorAll(".nav button").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".nav button,.screen").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
    $(btn.dataset.screen).classList.add("active");
  });
});
document.querySelectorAll(".filter").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.filter);
  });
});
$("addExam").addEventListener("click",()=>{
  const subject=$("subjectInput").value.trim();
  const date=$("dateInput").value;
  const start=$("timeInput").value;
  const end=$("endInput").value;
  if(!subject || !date || !start || !end) return alert("Please fill in subject, date, start and end time.");
  const exams=loadExams();
  exams.push({subject,date,start,end,room:$("roomInput").value.trim(),icon:"♡",done:false});
  saveExams(exams);
  ["subjectInput","dateInput","timeInput","endInput","roomInput"].forEach(id=>$(id).value="");
  render();
});
$("saveName").addEventListener("click",()=>{
  localStorage.setItem("charsName", $("nameInput").value.trim() || "Char");
  render();
});
$("resetDemo").addEventListener("click",()=>{
  saveExams(demoExams);
  render();
});
render();
if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js").catch(()=>{});}
