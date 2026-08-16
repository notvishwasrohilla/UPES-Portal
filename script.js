// UPES Portal — shared front-end interactivity
(function () {
  "use strict";

  // ----- Placeholder links (#) shouldn't jump to top -----
  document.querySelectorAll('.nav-item[href="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      closeSidebarOnMobile();
    });
  });

  // ----- Mobile sidebar toggle -----
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => sidebar.classList.toggle("is-open"));
  }
  function closeSidebarOnMobile() {
    if (sidebar && window.matchMedia("(max-width: 640px)").matches) {
      sidebar.classList.remove("is-open");
    }
  }

  // ----- Theme toggle (session only) -----
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  if (themeToggle) {
    const icon = themeToggle.querySelector("i");
    themeToggle.addEventListener("click", () => {
      const dark = root.getAttribute("data-theme") === "dark";
      root.setAttribute("data-theme", dark ? "light" : "dark");
      icon.className = dark ? "ti ti-moon" : "ti ti-sun";
    });
  }

  // ----- Tabs (Profile, and any future tabbed view) -----
  const tabs = document.querySelectorAll(".tab[data-tab]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.tab;
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.panel === name);
      });
    });
  });

  // ----- Time table builder -----
  const ttGrid = document.getElementById("ttGrid");
  if (ttGrid) {
    const el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; };
    const pad = (n) => String(n).padStart(2, "0");
    const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const COLOR = { classroom: cssVar("--c-blue"), hybrid: cssVar("--c-teal"), virtual: cssVar("--c-pink"), exam: cssVar("--warning") };

    const days = [
      { name: "Mon", date: 20 }, { name: "Tue", date: 21 }, { name: "Wed", date: 22 },
      { name: "Thu", date: 23, today: true }, { name: "Fri", date: 24 }, { name: "Sat", date: 25 }
    ];
    const hours = [9, 10, 11, 12, 13, 14, 15, 16];
    const events = [
      { day: 0, start: 9, span: 1, title: "DBMS", room: "Room 3-110", type: "classroom" },
      { day: 0, start: 11, span: 1, title: "DAA", room: "Room 4-201", type: "classroom" },
      { day: 0, start: 14, span: 1, title: "Cloud Computing", room: "Virtual", type: "virtual" },
      { day: 1, start: 10, span: 1, title: "Info & Cyber Security", room: "Room 4-201", type: "classroom" },
      { day: 1, start: 13, span: 2, title: "SE Lab", room: "Lab 7", type: "hybrid" },
      { day: 2, start: 9, span: 1, title: "DAA", room: "Room 4-201", type: "classroom" },
      { day: 2, start: 11, span: 1, title: "DBMS", room: "Room 3-110", type: "classroom" },
      { day: 2, start: 14, span: 1, title: "Info & Cyber Security", room: "Room 4-201", type: "classroom" },
      { day: 3, start: 9, span: 1, title: "Info & Cyber Security", room: "Room 4-201", type: "classroom" },
      { day: 3, start: 11, span: 1, title: "SE Lab", room: "Lab 7", type: "hybrid" },
      { day: 3, start: 14, span: 1, title: "Cloud Computing", room: "Virtual", type: "virtual" },
      { day: 4, start: 10, span: 2, title: "DAA", room: "Room 4-201", type: "classroom" },
      { day: 4, start: 14, span: 2, title: "Mid-term Exam", room: "Hall B", type: "exam" },
      { day: 5, start: 9, span: 1, title: "DBMS", room: "Room 3-110", type: "classroom" }
    ];

    const frag = document.createDocumentFragment();
    frag.appendChild(el("div", "tt-corner"));
    days.forEach((d) => {
      const h = el("div", "tt-dayhead" + (d.today ? " today" : ""));
      h.innerHTML = `<span class="dname">${d.name}</span><span class="ddate">${d.date}</span>`;
      frag.appendChild(h);
    });
    hours.forEach((hr, i) => {
      const t = el("div", "tt-time");
      t.textContent = pad(hr) + ":00";
      t.style.gridColumn = "1"; t.style.gridRow = String(i + 2);
      frag.appendChild(t);
      days.forEach((_, di) => {
        const s = el("div", "tt-slot");
        s.style.gridColumn = String(di + 2); s.style.gridRow = String(i + 2);
        frag.appendChild(s);
      });
    });
    events.forEach((ev) => {
      const b = el("div", "tt-event");
      b.style.gridColumn = String(ev.day + 2);
      b.style.gridRow = `${ev.start - 9 + 2} / span ${ev.span}`;
      b.style.setProperty("--ev", COLOR[ev.type]);
      b.innerHTML = `<div class="tt-ev-title">${ev.title}</div><div class="tt-ev-room">${ev.room}</div>`;
      frag.appendChild(b);
    });
    ttGrid.appendChild(frag);

    const agenda = document.getElementById("ttAgenda");
    days.forEach((d, di) => {
      const evs = events.filter((e) => e.day === di).sort((a, b) => a.start - b.start);
      if (!evs.length) return;
      const g = el("div", "tt-day-group");
      g.innerHTML = `<h3>${d.name} ${d.date} Jul</h3>`;
      evs.forEach((ev) => {
        const r = el("div", "tt-arow");
        r.innerHTML =
          `<span class="abar" style="--ev:${COLOR[ev.type]}"></span>` +
          `<span class="atime">${pad(ev.start)}:00 – ${pad(ev.start + ev.span)}:00</span>` +
          `<span><div class="tt-ev-title">${ev.title}</div><div class="tt-ev-room">${ev.room}</div></span>`;
        g.appendChild(r);
      });
      agenda.appendChild(g);
    });

    const views = document.getElementById("ttViews");
    views.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-view]");
      if (!btn) return;
      views.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const week = btn.dataset.view === "week";
      ttGrid.hidden = !week;
      agenda.hidden = week;
    });
  }

  // ----- Attendance builder -----
  const attSubjects = document.getElementById("attSubjects");
  if (attSubjects) {
    const REQ = 75;
    const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const subjects = [
      { code: "CSF3040", name: "Information & Cyber Security", attended: 26, total: 30 },
      { code: "CSF3035", name: "Software Engineering", attended: 28, total: 31 },
      { code: "CSF3025", name: "Cloud Computing", attended: 14, total: 24 },
      { code: "CSF3012", name: "Design & Analysis of Algorithms", attended: 29, total: 31 },
      { code: "CSF3050", name: "Database Management Systems", attended: 22, total: 29 }
    ];
    let sumA = 0, sumT = 0;
    subjects.forEach((s) => { sumA += s.attended; sumT += s.total; });

    subjects.forEach((s) => {
      const pct = Math.round((s.attended / s.total) * 100);
      let cls, label, color;
      if (pct >= REQ) { cls = "ok"; label = "Safe"; color = cssVar("--success"); }
      else if (pct >= 65) { cls = "warn"; label = "At risk"; color = cssVar("--warning"); }
      else { cls = "bad"; label = "Critical"; color = cssVar("--danger"); }
      let hint;
      if (pct >= REQ) {
        const canMiss = Math.floor(s.attended / (REQ / 100) - s.total);
        hint = canMiss > 0 ? `Can skip ${canMiss}` : "On the edge";
      } else {
        const need = Math.ceil((REQ / 100 * s.total - s.attended) / (1 - REQ / 100));
        hint = `Attend ${need} more`;
      }
      const row = document.createElement("div");
      row.className = "subj";
      row.innerHTML =
        `<div class="subj-info"><div class="subj-name">${s.name}</div><div class="subj-code">${s.code}</div></div>` +
        `<div class="subj-bar"><div class="track"><div class="fill" style="width:${pct}%;background:${color}"></div></div></div>` +
        `<div class="subj-num"><span class="subj-pct">${pct}%</span><span class="subj-cnt">${s.attended}/${s.total}</span></div>` +
        `<div class="subj-tag"><span class="pill pill--${cls}">${label}</span><span class="hint">${hint}</span></div>`;
      attSubjects.appendChild(row);
    });

    const overall = Math.round((sumA / sumT) * 100);
    const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    setText("attOverall", overall + "%");
    setText("attAttended", String(sumA));
    setText("attMissed", String(sumT - sumA));

    const recent = [
      { date: "23 Jul", subj: "Information & Cyber Security", present: true },
      { date: "23 Jul", subj: "Software Engineering Lab", present: true },
      { date: "22 Jul", subj: "Cloud Computing", present: false },
      { date: "22 Jul", subj: "Design & Analysis of Algorithms", present: true },
      { date: "21 Jul", subj: "Database Management Systems", present: true },
      { date: "21 Jul", subj: "Cloud Computing", present: false }
    ];
    const rc = document.getElementById("attRecent");
    recent.forEach((r) => {
      const row = document.createElement("div");
      row.className = "att-row";
      row.innerHTML =
        `<span class="att-date">${r.date}</span><span class="att-subj">${r.subj}</span>` +
        `<span class="status-chip status-chip--${r.present ? "present" : "absent"}">${r.present ? "Present" : "Absent"}</span>`;
      rc.appendChild(row);
    });
  }

  // ----- Course registration -----
  const courseRegister = document.getElementById("courseRegister");
  if (courseRegister) {
    const available = [
      { code: "CSF4010", name: "Blockchain Technology", type: "Elective", credits: 3 },
      { code: "CSF4021", name: "Edge & IoT Systems", type: "Specialization", credits: 3 },
      { code: "CSF4033", name: "Natural Language Processing", type: "Elective", credits: 3 },
      { code: "CSF4044", name: "DevOps & Site Reliability", type: "Elective", credits: 2 },
      { code: "HSF2001", name: "Technical Communication", type: "Open elective", credits: 2 }
    ];
    const selected = new Set();
    const out = document.getElementById("selCredits");
    const submit = document.getElementById("regSubmit");

    const refresh = () => {
      let total = 0;
      selected.forEach((code) => { total += available.find((a) => a.code === code).credits; });
      out.textContent = total;
      submit.disabled = selected.size === 0;
    };

    available.forEach((c) => {
      const row = document.createElement("div");
      row.className = "reg-item";
      row.innerHTML =
        `<div class="reg-info"><div class="reg-name">${c.name}</div><div class="reg-sub">${c.code} · ${c.type}</div></div>` +
        `<span class="reg-credits">${c.credits} credits</span>` +
        `<button class="reg-add" type="button">Add</button>`;
      const btn = row.querySelector(".reg-add");
      btn.addEventListener("click", () => {
        if (selected.has(c.code)) { selected.delete(c.code); btn.classList.remove("is-added"); btn.textContent = "Add"; }
        else { selected.add(c.code); btn.classList.add("is-added"); btn.textContent = "Added"; }
        refresh();
      });
      courseRegister.appendChild(row);
    });
    refresh();
  }

  // ----- Fee cart -----
  const feeCart = document.getElementById("feeCart");
  if (feeCart) {
    const items = [
      { code: "ID", name: "Duplicate ID card", note: "Replacement", amount: 500 },
      { code: "TRANS", name: "Transportation fee", note: "Per semester", amount: 18000 },
      { code: "HOSTEL", name: "Hostel late fee", note: "Penalty", amount: 1000 },
      { code: "CONV", name: "Convocation fee", note: "One-time", amount: 2500 }
    ];
    const selected = new Set();
    const totalOut = document.getElementById("feeTotal");
    const payBtn = document.getElementById("feePay");
    const fmt = (n) => n.toLocaleString("en-IN");
    const refresh = () => {
      let t = 0;
      selected.forEach((c) => { t += items.find((i) => i.code === c).amount; });
      totalOut.textContent = fmt(t);
      payBtn.disabled = selected.size === 0;
    };
    items.forEach((it) => {
      const row = document.createElement("div");
      row.className = "reg-item";
      row.innerHTML =
        `<div class="reg-info"><div class="reg-name">${it.name}</div><div class="reg-sub">${it.note}</div></div>` +
        `<span class="reg-credits">₹${fmt(it.amount)}</span>` +
        `<button class="reg-add" type="button">Add</button>`;
      const btn = row.querySelector(".reg-add");
      btn.addEventListener("click", () => {
        if (selected.has(it.code)) { selected.delete(it.code); btn.classList.remove("is-added"); btn.textContent = "Add"; }
        else { selected.add(it.code); btn.classList.add("is-added"); btn.textContent = "Added"; }
        refresh();
      });
      feeCart.appendChild(row);
    });
    refresh();
  }

  // ----- Service requests -----
  const reqBody = document.getElementById("reqBody");
  if (reqBody) {
    const requests = [
      { id: "SR0000098450", date: "23 Jul 2026", cat: "Hostel › Maintenance", subject: "AC not working in room B-214", who: "Hostel Warden", status: "open" },
      { id: "SR0000098233", date: "22 Jul 2026", cat: "IT Support › Portal", subject: "Unable to view timetable on portal", who: "IT Helpdesk", status: "progress" },
      { id: "SR0000097612", date: "20 Jul 2026", cat: "Accounts › Fees", subject: "Fee receipt correction", who: "R. Kandpal", status: "resolved" },
      { id: "SR0000096005", date: "15 Jul 2026", cat: "Library › Books", subject: "Book renewal request", who: "Library Desk", status: "closed" },
      { id: "SR0000095088", date: "10 Jul 2026", cat: "COE Office › Examination › Supplementary", subject: "Clarification on DAA re-evaluation", who: "Vineet Nautiyal", status: "closed" },
      { id: "SR0000094771", date: "08 Jul 2026", cat: "COE Office › Examination › Grades", subject: "Pending reply on grade dispute", who: "Vineet Nautiyal", status: "closed" },
      { id: "SR0000093420", date: "02 Jul 2026", cat: "Registrar › Documents", subject: "Request for official graduation letter", who: "Amarjeet Singh", status: "closed" },
      { id: "SR0000092011", date: "28 Jun 2026", cat: "Registrar › Certificates", subject: "Request for bonafide certificate", who: "Vandana Srivastava", status: "resolved" }
    ];
    const meta = {
      open: { label: "Open", cls: "info" },
      progress: { label: "In progress", cls: "warn" },
      resolved: { label: "Resolved", cls: "ok" },
      closed: { label: "Closed", cls: "muted" }
    };
    const counts = { open: 0, progress: 0, resolved: 0 };
    requests.forEach((r) => {
      if (counts[r.status] !== undefined) counts[r.status]++;
      const tr = document.createElement("tr");
      tr.innerHTML =
        `<td>${r.id}</td><td>${r.date}</td><td class="cat">${r.cat}</td><td>${r.subject}</td><td>${r.who}</td>` +
        `<td><span class="pill pill--${meta[r.status].cls}">${meta[r.status].label}</span></td>`;
      reqBody.appendChild(tr);
    });
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set("reqOpen", counts.open);
    set("reqProgress", counts.progress);
    set("reqResolved", counts.resolved);
    set("reqTotal", requests.length);

    const form = document.getElementById("reqForm");
    const newBtn = document.getElementById("reqNew");
    const cancel = document.getElementById("reqCancel");
    if (newBtn && form) newBtn.addEventListener("click", () => { form.hidden = !form.hidden; if (!form.hidden) form.scrollIntoView({ behavior: "smooth", block: "nearest" }); });
    if (cancel && form) cancel.addEventListener("click", () => { form.hidden = true; });
  }

  // ----- Circulars -----
  const circReceived = document.getElementById("circReceived");
  if (circReceived) {
    const notices = [
      { no: "UPES/CIRC/2026/214", subject: "Supplementary / improvement examination registration – September 2026", date: "20 Jul 2026", from: "COE Office", consent: "required", ack: false },
      { no: "UPES/CIRC/2026/210", subject: "Revised academic calendar – even semester 2026", date: "12 Jul 2026", from: "Registrar", consent: "info" },
      { no: "UPES/CIRC/2026/205", subject: "Anti-ragging affidavit submission", date: "05 Jul 2026", from: "Dean of Students", consent: "required", ack: true },
      { no: "UPES/CIRC/2026/198", subject: "Library membership renewal for final-year students", date: "28 Jun 2026", from: "Library", consent: "info" },
      { no: "UPES/CIRC/2026/190", subject: "Hostel vacation and mess closure notice", date: "20 Jun 2026", from: "Hostel Office", consent: "info" },
      { no: "UPES/CIRC/2026/185", subject: "Placement drive – eligibility and registration", date: "15 Jun 2026", from: "Career Services", consent: "required", ack: false }
    ];
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    const updateCounts = () => {
      let a = 0, k = 0;
      notices.forEach((n) => { if (n.consent === "required") { n.ack ? k++ : a++; } });
      set("circTotal", notices.length); set("circAction", a); set("circAck", k);
    };
    notices.forEach((n) => {
      const row = document.createElement("div");
      row.className = "notice";
      const act = n.consent === "required"
        ? (n.ack ? `<span class="pill pill--ok">Acknowledged</span>` : `<button class="btn ack-btn" type="button">Acknowledge</button>`)
        : `<span class="tag">Info</span>`;
      row.innerHTML =
        `<div class="notice-ic"><i class="ti ti-file-text"></i></div>` +
        `<div class="notice-main"><div class="notice-title">${n.subject}</div><div class="notice-meta">${n.no} · ${n.date} · ${n.from}</div></div>` +
        `<div class="notice-act">${act}<span class="link">View</span></div>`;
      const btn = row.querySelector(".ack-btn");
      if (btn) btn.addEventListener("click", () => {
        n.ack = true;
        row.querySelector(".notice-act").innerHTML = `<span class="pill pill--ok">Acknowledged</span><span class="link">View</span>`;
        updateCounts();
      });
      circReceived.appendChild(row);
    });
    updateCounts();
  }

  // ----- Feedback: course forms + star rating -----
  const fbBody = document.getElementById("fbBody");
  if (fbBody) {
    const forms = [
      { course: "Compiler Design", faculty: "Mohd Hanief Wani", name: "End-semester TQ feedback", window: "21 Apr – 31 May 2026", status: "completed" },
      { course: "Statistics and Data Analysis", faculty: "Vivek Yadav", name: "End-semester TQ feedback", window: "21 Apr – 31 May 2026", status: "completed" },
      { course: "Advance Communication II", faculty: "Muskan Bhageria", name: "End-semester TQ feedback", window: "21 Apr – 31 May 2026", status: "completed" },
      { course: "Information & Cyber Security", faculty: "Dr. Richa Kumari", name: "Mid-term TQ feedback", window: "20 Jul – 05 Aug 2026", status: "pending" },
      { course: "Software Engineering", faculty: "Dr. Keshav Sinha", name: "Mid-term TQ feedback", window: "20 Jul – 05 Aug 2026", status: "pending" },
      { course: "Cloud Computing", faculty: "A. Sharma", name: "Mid-term TQ feedback", window: "20 Jul – 05 Aug 2026", status: "pending" }
    ];
    const meta = { completed: { label: "Completed", cls: "ok" }, pending: { label: "Pending", cls: "warn" } };
    const counts = { completed: 0, pending: 0 };
    forms.forEach((f) => {
      counts[f.status]++;
      const action = f.status === "completed" ? `<span class="link">Download</span>` : `<button class="btn" type="button">Give feedback</button>`;
      const tr = document.createElement("tr");
      tr.innerHTML =
        `<td>${f.course}<div class="cat">${f.faculty}</div></td><td>${f.name}</td><td>${f.window}</td>` +
        `<td><span class="pill pill--${meta[f.status].cls}">${meta[f.status].label}</span></td><td>${action}</td>`;
      fbBody.appendChild(tr);
    });
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set("fbTotal", forms.length);
    set("fbDone", counts.completed);
    set("fbPending", counts.pending);
  }

  const starRate = document.getElementById("starRate");
  if (starRate) {
    const stars = starRate.querySelectorAll(".star");
    const out = document.getElementById("starVal");
    stars.forEach((s) => {
      s.addEventListener("click", () => {
        const rating = +s.dataset.val;
        stars.forEach((x) => x.classList.toggle("is-on", +x.dataset.val <= rating));
        if (out) out.textContent = rating + " / 5";
      });
    });
  }

  // ----- Generic show/hide toggle ([data-toggle="elementId"]) -----
  document.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = document.getElementById(btn.dataset.toggle);
      if (t) { t.hidden = !t.hidden; if (!t.hidden) t.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    });
  });

  // ----- Magic-bento glow: tiles track the cursor -----
  document.querySelectorAll(".tile").forEach((tile) => {
    tile.addEventListener("pointermove", (e) => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
      tile.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
    });
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".tile").forEach((t) => (t.style.transition = "none"));
  }
})();
