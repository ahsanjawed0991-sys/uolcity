#!/usr/bin/env node
/*
 * preview.js — a dependency-free Razor-subset renderer.
 *
 * Renders the real .cshtml views of StudentManagementSystem to static HTML so the
 * UI can be previewed in a browser without the .NET SDK.
 * DEV PREVIEW TOOL ONLY — not part of the application, not used by Visual Studio.
 */
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "..", "..", "StudentManagementSystem");
const OUT = path.join(__dirname, "..", "..", "preview");

/* ============================ sample data ============================ */
const departments = ["Computer Science", "Software Engineering", "Information Technology", "Mathematics"];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (d, f) => f
  .replace("yyyy", d.getFullYear())
  .replace("MMM", months[d.getMonth()])
  .replace("dd", String(d.getDate()).padStart(2, "0"));

const grade = (g) => (g >= 3.7 ? "A" : g >= 3.3 ? "A-" : g >= 3.0 ? "B+" : g >= 2.5 ? "B" : g >= 2.0 ? "C" : "F");

const teachers = [
  { Id: 1, FullName: "Dr. Ayesha Khan", Designation: "Associate Professor", Email: "ayesha.khan@uol.edu.pk", Department: "Computer Science", OfficeRoom: "CS-204" },
  { Id: 2, FullName: "Mr. Bilal Ahmed", Designation: "Lecturer", Email: "bilal.ahmed@uol.edu.pk", Department: "Software Engineering", OfficeRoom: "SE-112" },
  { Id: 3, FullName: "Ms. Sana Fatima", Designation: "Lecturer", Email: "sana.fatima@uol.edu.pk", Department: "Information Technology", OfficeRoom: "IT-107" },
  { Id: 4, FullName: "Dr. Usman Tariq", Designation: "Professor", Email: "usman.tariq@uol.edu.pk", Department: "Mathematics", OfficeRoom: "MA-301" },
];

const courses = [
  { Id: 1, Code: "CS-101", Title: "Introduction to Web Applications", CreditHours: 3, Semester: 1, Department: "Computer Science", t: 0 },
  { Id: 2, Code: "CS-201", Title: "Object Oriented Programming", CreditHours: 4, Semester: 3, Department: "Computer Science", t: 0 },
  { Id: 3, Code: "CS-301", Title: "Database Systems", CreditHours: 3, Semester: 4, Department: "Computer Science", t: 3 },
  { Id: 4, Code: "SE-401", Title: "Software Engineering Practices", CreditHours: 3, Semester: 5, Department: "Software Engineering", t: 1 },
  { Id: 5, Code: "IT-210", Title: "Networking Fundamentals", CreditHours: 3, Semester: 3, Department: "Information Technology", t: 2 },
  { Id: 6, Code: "MT-150", Title: "Discrete Mathematics", CreditHours: 3, Semester: 1, Department: "Mathematics", t: 3 },
].map((c) => ({ ...c, Teacher: teachers[c.t], Enrollments: [] }));

const rows = [
  ["Ali Hassan", "BSCS-001", "ali.hassan@student.uol.edu.pk", "0300-1234567", "Computer Science", 4, "2023-09-04", 3.62, true],
  ["Sara Malik", "BSCS-002", "sara.malik@student.uol.edu.pk", "0301-2233445", "Computer Science", 6, "2022-09-05", 3.88, true],
  ["Ahmed Raza", "BSCS-003", "ahmed.raza@student.uol.edu.pk", "0321-3344556", "Computer Science", 2, "2024-09-02", 2.94, true],
  ["Fatima Noor", "BSSE-014", "fatima.noor@student.uol.edu.pk", "0333-4455667", "Software Engineering", 5, "2023-02-13", 3.41, true],
  ["Hamza Sheikh", "BSSE-018", "hamza.sheikh@student.uol.edu.pk", "0345-5566778", "Software Engineering", 3, "2024-02-12", 2.71, true],
  ["Ayesha Siddiqui", "BSIT-007", "ayesha.s@student.uol.edu.pk", "0302-6677889", "Information Technology", 3, "2024-02-12", 3.15, true],
  ["Bilal Yousaf", "BSIT-009", "bilal.y@student.uol.edu.pk", "0311-7788990", "Information Technology", 1, "2025-09-01", 3.05, true],
  ["Zainab Iqbal", "BSMT-004", "zainab.iqbal@student.uol.edu.pk", "0322-8899001", "Mathematics", 2, "2025-02-10", 3.75, true],
  ["Usman Ghani", "BSCS-021", "usman.ghani@student.uol.edu.pk", "0303-9900112", "Computer Science", 7, "2021-09-06", 2.35, false],
  ["Maria Tariq", "BSSE-022", "maria.tariq@student.uol.edu.pk", "0344-1011121", "Software Engineering", 2, "2025-02-10", 3.55, true],
  ["Kashif Mahmood", "BSIT-030", "kashif.m@student.uol.edu.pk", "0334-1213141", "Information Technology", 6, "2022-09-05", 3.02, true],
  ["Hira Aslam", "BSMT-011", "hira.aslam@student.uol.edu.pk", "0312-1516171", "Mathematics", 4, "2023-02-13", 3.93, true],
];

const students = rows.map((r, i) => ({
  Id: i + 1, Name: r[0], RegistrationNo: r[1], Email: r[2], Phone: r[3], Department: r[4],
  Semester: r[5], AdmissionDate: new Date(r[6]), GPA: r[7], IsActive: r[8], Enrollments: [], Grade: grade(r[7]),
}));

let eid = 0;
for (const [si, ci, g] of [[0,0,"A"],[0,2,"B+"],[1,0,"A-"],[1,3,"A"],[2,0,"B"],[3,3,"B+"],[4,1,"C+"],[5,4,"B"],[6,5,"B+"],[7,5,"A"],[9,1,"A-"],[11,2,"A"]]) {
  const e = { Id: ++eid, StudentId: students[si].Id, CourseId: courses[ci].Id, Grade: g, EnrolledOn: new Date("2025-09-10") };
  e.Student = students[si]; e.Course = courses[ci];
  students[si].Enrollments.push(e); courses[ci].Enrollments.push(e);
}
for (const t of teachers) t.Courses = courses.filter((c) => c.Teacher === t);

const dashboard = {
  StudentCount: students.length,
  ActiveStudents: students.filter((s) => s.IsActive).length,
  CourseCount: courses.length,
  TeacherCount: teachers.length,
  EnrollmentCount: eid,
  AverageGpa: students.reduce((a, s) => a + s.GPA, 0) / students.length,
  RecentStudents: [...students].sort((a, b) => b.AdmissionDate - a.AdmissionDate).slice(0, 5),
  Departments: departments.map((d) => {
    const list = students.filter((s) => s.Department === d);
    return { Department: d, Students: list.length, AverageGpa: list.reduce((a, s) => a + s.GPA, 0) / (list.length || 1) };
  }),
  PopularCourses: [...courses].sort((a, b) => b.Enrollments.length - a.Enrollments.length).slice(0, 5)
    .map((c) => ({ Code: c.Code, Title: c.Title, Enrolled: c.Enrollments.length, Teacher: c.Teacher ? c.Teacher.FullName : null })),
};

/* ====================== C# value wrappers ====================== */
function wrap(v) {
  if (v === null || v === undefined) return v;
  if (v instanceof Date) {
    return new Proxy(v, {
      get(t, k) {
        if (k === "ToString") return (f) => fmtDate(t, f || "dd/MM/yyyy");
        if (k === "Year") return t.getFullYear();
        const val = t[k];
        return typeof val === "function" ? val.bind(t) : val;
      },
    });
  }
  if (Array.isArray(v)) {
    const mapped = v.map(wrap);
    return new Proxy(mapped, {
      get(t, k) {
        if (k === "Count") return t.length;
        const val = t[k];
        if (typeof val === "function") {
          return (...args) => {
            const r = val.apply(t, args);
            if (Array.isArray(r)) return wrap(r);
            return r;
          };
        }
        return val;
      },
    });
  }
  if (typeof v === "object") {
    return new Proxy(v, {
      get(t, k) {
        if (k === "Count" && typeof t.length === "number") return t.length;
        if (k === "ToString") return () => String(t);
        const val = t[k];
        if (val && typeof val === "object") return wrap(val);
        if (typeof val === "number") return wrap(val);
        if (typeof val === "function") return val.bind(t);
        return val;
      },
    });
  }
  if (typeof v === "number") {
    return new Proxy(Object(v), {
      get(t, k) {
        if (k === "ToString") return (f) => (f === "0" ? String(Math.round(t.valueOf())) : t.valueOf().toFixed(2));
        const val = t[k];
        return typeof val === "function" ? val.bind(t) : val;
      },
    });
  }
  return v;
}

/* ====================== expression conversion ====================== */
function csToJs(code) {
  return code
    .replace(/(\d)m\b/g, "$1")            // decimal suffix: 4m
    .replace(/\((?:int|decimal|double|float|long)\)/g, "")
    .replace(/\bnameof\(([^)]*)\)/g, '"$1"')
    .replace(/\bis not null\b/g, "!= null")
    .replace(/\bis null\b/g, "== null")
    .replace(/\$"([^"]*)"/g, (m, body) => "`" + body.replace(/\{([^}]+)\}/g, "${$1}") + "`")
    .replace(/\.Substring\(/g, ".substring(")
    .replace(/\.ToLower\(\)/g, ".toLowerCase()")
    .replace(/\.ToUpper\(\)/g, ".toUpperCase()")
    .replace(/\.Contains\(/g, ".includes(")
    .replace(/\.StartsWith\(/g, ".startsWith(")
    .replace(/\.Trim\(\)/g, ".trim()");
}

/* ====================== razor parser ====================== */
function parse(src) {
  let i = 0;
  const nodes = [];

  function readBalanced(openIdx, open, close) {
    // returns [content, indexAfterClose]
    let depth = 0;
    for (let k = openIdx; k < src.length; k++) {
      if (src[k] === open) depth++;
      else if (src[k] === close) { depth--; if (!depth) return [src.slice(openIdx + 1, k), k + 1]; }
    }
    return [src.slice(openIdx + 1), src.length];
  }

  function parseNodes(stopAtBrace) {
    const out = [];
    let text = "";
    const flush = () => { if (text) { out.push({ t: "text", v: text }); text = ""; } };

    while (i < src.length) {
      if (stopAtBrace && src[i] === "}") { i++; break; }

      if (src.startsWith("@@", i)) { text += "@"; i += 2; continue; }

      if (src[i] === "@") {
        const rest = src.slice(i + 1);

        if (/^\{\s*$/.test(rest.slice(0, rest.indexOf("\n") === -1 ? rest.length : rest.indexOf("\n")) ) || src[i + 1] === "{") {
          const [body, after] = readBalanced(i + 1, "{", "}");
          flush(); out.push({ t: "stmt", v: body }); i = after; continue;
        }
        let m;
        if ((m = /^if\s*\(/.exec(rest))) {
          flush();
          const [cond, after] = readBalanced(src.indexOf("(", i), "(", ")");
          i = after;
          while (/\s/.test(src[i])) i++;
          let then = [], otherwise = [];
          if (src[i] === "{") { const [b, a] = readBalanced(i, "{", "}"); i = a; then = parseSnippet(b); }
          while (/\s/.test(src[i])) i++;
          if (/^else\s+if/.test(src.slice(i))) {
            const inner = parseElseIf();
            otherwise = inner;
          } else if (/^else/.test(src.slice(i))) {
            i += 4;
            while (/\s/.test(src[i])) i++;
            if (src[i] === "{") { const [b, a] = readBalanced(i, "{", "}"); i = a; otherwise = parseSnippet(b); }
          }
          out.push({ t: "if", cond: csToJs(cond), then, otherwise });
          continue;
        }
        if ((m = /^foreach\s*\(/.exec(rest))) {
          flush();
          const [head, after] = readBalanced(src.indexOf("(", i), "(", ")");
          i = after;
          while (/\s/.test(src[i])) i++;
          let body = [];
          if (src[i] === "{") { const [b, a] = readBalanced(i, "{", "}"); i = a; body = parseSnippet(b); }
          const mm = /^\s*var\s+(\w+)\s+in\s+([\s\S]+)$/.exec(head);
          out.push({ t: "each", name: mm[1], expr: csToJs(mm[2]), body });
          continue;
        }
        if ((m = /^for\s*\(/.exec(rest))) {
          flush();
          const [head, after] = readBalanced(src.indexOf("(", i), "(", ")");
          i = after;
          while (/\s/.test(src[i])) i++;
          let body = [];
          if (src[i] === "{") { const [b, a] = readBalanced(i, "{", "}"); i = a; body = parseSnippet(b); }
          const parts = splitTop(head, ";");
          out.push({ t: "for", init: csToJs(parts[0] || ""), cond: csToJs(parts[1] || "true"), step: csToJs(parts[2] || ""), body });
          continue;
        }
        if (/^await\s/.test(rest) || /^model\b|^using\b|^addTagHelper|^page\b/.test(rest)) {
          // skip the whole directive/expression up to end of line or balanced parens
          let j = i + 1;
          while (j < src.length && /[\w.]/.test(src[j])) j++;
          if (src[j] === "(") { const [, a] = readBalanced(j, "(", ")"); j = a; }
          if (/^model|^using|^addTagHelper|^page/.test(rest)) { while (j < src.length && src[j] !== "\n") j++; }
          i = j; continue;
        }
        // simple expression: @Model.X, @x, @(expr), @nameof(...)
        let j = i + 1;
        if (src[j] === "(") {
          const [e, a] = readBalanced(j, "(", ")");
          flush(); out.push({ t: "expr", v: csToJs("(" + e + ")") }); i = a; continue;
        }
        while (j < src.length && /[\w.]/.test(src[j])) j++;
        // allow chained member access and indexers: x.Y[0].Z
        for (;;) {
          if (src[j] === "?" && src[j + 1] === ".") { j += 2; while (/\w/.test(src[j] || "")) j++; continue; }
          if (src[j] === ".") { j += 1; while (/\w/.test(src[j] || "")) j++; continue; }
          if (src[j] === "[") { const [, a] = readBalanced(j, "[", "]"); j = a; continue; }
          if (src[j] === "(") { const [, a] = readBalanced(j, "(", ")"); j = a; continue; }
          break;
        }
        flush(); out.push({ t: "expr", v: csToJs(src.slice(i + 1, j)) }); i = j; continue;
      }

      text += src[i]; i++;
    }
    flush();
    return out;
  }

  function parseElseIf() {
    // consumes "else if (...) {...}" and further else branches
    i += "else if".length;
    while (/\s/.test(src[i])) i++;
    const [cond, after] = readBalanced(i, "(", ")");
    i = after;
    while (/\s/.test(src[i])) i++;
    let then = [], otherwise = [];
    if (src[i] === "{") { const [b, a] = readBalanced(i, "{", "}"); i = a; then = parseSnippet(b); }
    while (/\s/.test(src[i])) i++;
    if (/^else\s+if/.test(src.slice(i))) otherwise = parseElseIf();
    else if (/^else/.test(src.slice(i))) {
      i += 4; while (/\s/.test(src[i])) i++;
      if (src[i] === "{") { const [b, a] = readBalanced(i, "{", "}"); i = a; otherwise = parseSnippet(b); }
    }
    return [{ t: "if", cond: csToJs(cond), then, otherwise }];
  }

  function parseSnippet(str) {
    const savedSrc = src, savedI = i;
    // eslint-disable-next-line no-func-assign
    return (function () {
      const sub = parse(str);
      return sub;
    })();
  }

  return parseNodes(false);
}

function splitTop(str, sep) {
  const out = []; let depth = 0, cur = "";
  for (const ch of str) {
    if ("([{".includes(ch)) depth++;
    if (")]}".includes(ch)) depth--;
    if (ch === sep && depth === 0) { out.push(cur); cur = ""; continue; }
    cur += ch;
  }
  out.push(cur);
  return out;
}

/* ====================== renderer ====================== */
const escHtml = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render(nodes, scope, env) {
  let out = "";

  function proxyEnv() {
    const names = Object.keys(env);
    for (let s = scope; s; s = s.parent) names.push(...Object.keys(s.vars));
    return new Proxy({}, {
      has: (_, k) => names.includes(k),
      get: (_, k) => {
        for (let s = scope; s; s = s.parent) if (k in s.vars) return s.vars[k];
        return env[k];
      },
    });
  }

  const ev = (code) => {
    try {
      const fn = new Function("__v", "with (__v) { return (" + code + "); }");
      return fn(proxyEnv());
    } catch (e) {
      return "";
    }
  };

  for (const n of nodes) {
    if (n.t === "text") { out += n.v; continue; }
    if (n.t === "expr") { out += escHtml(ev(n.v) ?? ""); continue; }
    if (n.t === "stmt") {
      for (const raw of splitTop(n.v, ";")) {
        const st = raw.trim();
        if (!st) continue;
        const decl = /^(?:var|string|int|bool|decimal|double|DateTime)\s+(\w+)\s*=\s*([\s\S]+)$/.exec(st);
        if (decl) { scope.vars[decl[1]] = wrap(ev(decl[2])); continue; }
        const assign = /^([A-Za-z_][\w.\[\]"']*)\s*=\s*([\s\S]+)$/.exec(st);
        if (assign) { ev("(" + assign[2] + ")"); continue; }
      }
      continue;
    }
    if (n.t === "if") {
      out += ev(n.cond) ? render(n.then, scope, env) : render(n.otherwise, scope, env);
      continue;
    }
    if (n.t === "each") {
      const list = ev(n.expr) || [];
      for (const item of list) {
        const s = { parent: scope, vars: { [n.name]: wrap(item) } };
        out += render(n.body, s, env);
      }
      continue;
    }
    if (n.t === "for") {
      const s = { parent: scope, vars: {} };
      const d = /^(?:var|int)\s+(\w+)\s*=\s*([\s\S]+)$/.exec(n.init.trim());
      const name = d ? d[1] : "i";
      s.vars[name] = Number(ev(d ? d[2] : n.init)) || 0;
      let guard = 0;
      while (guard++ < 200) {
        const test = new Function("__v", "with (__v) { return (" + n.cond + "); }");
        const p = new Proxy({}, { has: (_, k) => k === name || Object.keys(env).includes(k),
          get: (_, k) => (k === name ? s.vars[name] : env[k]) });
        if (!test(p)) break;
        out += render(n.body, s, env);
        // step: i++ / i += 1
        if (/^\s*\w+\s*\+\+\s*$/.test(n.step)) s.vars[name]++;
        else {
          const m = /^\s*\w+\s*\+=\s*([\d.]+)\s*$/.exec(n.step);
          s.vars[name] += m ? Number(m[1]) : 1;
        }
      }
      continue;
    }
  }
  return out;
}

function renderFile(file, env) {
  const src = fs.readFileSync(file, "utf8");
  return render(parse(src), { parent: null, vars: {} }, env);
}

/* ====================== tag helpers ====================== */
const resolveAsset = (p) => "../../StudentManagementSystem/wwwroot/" + p.replace(/^~\//, "").split("?")[0];

function processTags(html, ctx) {
  html = html.replace(/<form([^>]*)>([\s\S]*?)<\/form>/g, (all, attrs, inner) => {
    const action = /asp-action="([^"]*)"/.exec(attrs);
    const ctrl = /asp-controller="([^"]*)"/.exec(attrs);
    const target = action || ctrl
      ? "../html/" + (ctrl ? ctrl[1] : ctx.controller) + "." + (action ? action[1] : "Index") + ".html"
      : "#";
    const clean = attrs.replace(/asp-[a-z-]+="[^"]*"/g, "");
    return `<form${clean} action="${target}" onsubmit="return false">${inner}</form>`;
  });

  html = html.replace(/<a([^>]*)>/g, (all, attrs) => {
    const action = /asp-action="([^"]*)"/.exec(attrs);
    const ctrl = /asp-controller="([^"]*)"/.exec(attrs);
    if (!action && !ctrl) return all;
    const target = "../html/" + (ctrl ? ctrl[1] : ctx.controller) + "." + (action ? action[1] : "Index") + ".html";
    let a = attrs.replace(/asp-[a-z-]+="[^"]*"/g, "");
    if (/href="[^"]*"/.test(a)) a = a.replace(/href="[^"]*"/, `href="${target}"`);
    else a += ` href="${target}"`;
    return `<a${a}>`;
  });

  html = html.replace(/<div asp-validation-summary="[^"]*"[^>]*>\s*<\/div>/g, "");
  html = html.replace(/<span asp-validation-for="[^"]*"[^>]*>\s*<\/span>/g, "");
  html = html.replace(/asp-items="[^"]*"/g, "");
  html = html.replace(/asp-for="([^"]*)"/g, (m, name) => `name="${name}" id="${name.replace(/\./g, "_")}"`);
  html = html.replace(/asp-[a-z-]+="[^"]*"/g, "");
  html = html.replace(/href="~\/([^"]*)"/g, (m, p) => `href="${resolveAsset(p)}"`);
  html = html.replace(/src="~\/([^"]*)"/g, (m, p) => `src="${resolveAsset(p)}"`);
  html = html.replace(/<input[^>]*value="[^"]*"[^>]*asp-/g, (m) => m);
  return html;
}

/* ====================== pages ====================== */
const blankStudent = { Id: 0, Name: "", RegistrationNo: "", Email: "", Phone: "", Department: "", Semester: 1, AdmissionDate: new Date(), GPA: 0, IsActive: true, Enrollments: [] };

const PAGES = [
  { controller: "Home", action: "Index", title: "Home", model: dashboard },
  { controller: "Students", action: "Index", title: "Students", model: {
      Students: students.slice(0, 8), Search: "", Department: null, Semester: null, Sort: "name",
      Page: 1, PageSize: 8, TotalItems: students.length, TotalPages: 2, HasPrevious: false, HasNext: true, Departments: departments } },
  { controller: "Students", action: "Details", title: "Student profile", model: students[0] },
  { controller: "Students", action: "Create", title: "Admit student", model: blankStudent },
  { controller: "Students", action: "Edit", title: "Edit student", model: students[0] },
  { controller: "Students", action: "Delete", title: "Delete student", model: students[0] },
  { controller: "Courses", action: "Index", title: "Courses", model: courses },
  { controller: "Courses", action: "Details", title: "Course details", model: courses[0] },
  { controller: "Teachers", action: "Index", title: "Faculty", model: teachers },
  { controller: "Teachers", action: "Details", title: "Faculty profile", model: teachers[0] },
  { controller: "Teachers", action: "Contact", title: "Contact", model: {} },
  { controller: "Dashboard", action: "Index", title: "Dashboard", model: dashboard },
  { controller: "Home", action: "About", title: "About", model: {} },
  { controller: "Account", action: "Login", title: "Sign in", model: { Email: "", Password: "", RememberMe: false, ReturnUrl: null } },
];

function main() {
  fs.mkdirSync(path.join(OUT, "html"), { recursive: true });
  const layoutFile = path.join(SRC, "Views", "Shared", "_Layout.cshtml");
  const generated = [];

  for (const page of PAGES) {
    const file = path.join(SRC, "Views", page.controller, page.action + ".cshtml");
    if (!fs.existsSync(file)) { console.warn("skip (missing):", file); continue; }

    const env = {
      Model: wrap(page.model),
      ViewData: { Title: page.title },
      ViewBag: {
        Departments: wrap(departments),
        Teachers: wrap(teachers.map((t) => ({ Id: t.Id, FullName: t.FullName }))),
        AllStudents: wrap(students),
        Department: page.model && page.model.Department,
        Search: "",
      },
      User: { Identity: { IsAuthenticated: page.controller === "Dashboard", Name: "Administrator" } },
      DateTime: { Now: wrap(new Date()) },
      Math,
      Html: {},
      TempData: {},
      RenderSectionAsync: () => "",
      IsSectionDefined: () => false,
    };

    let body = renderFile(file, env);

    let layout = renderFile(layoutFile, env);
    layout = layout.replace(/(<main id="main-content">[\s\S]*?<\/main>)/, (m) =>
      m.replace(/(<div class="container py-4 py-lg-5">)/, `$1${body}`));

    const html = processTags(layout, page);
    const outFile = path.join(OUT, "html", `${page.controller}.${page.action}.html`);
    fs.writeFileSync(outFile, html);
    generated.push({ file: `html/${page.controller}.${page.action}.html`, title: `${page.controller} · ${page.action}`, bytes: html.length });
  }

  const cards = generated.map((g) => `
    <a class="card" href="${g.file}">
      <span class="t">${g.title}</span>
      <span class="f">${g.file}</span>
    </a>`).join("");

  fs.writeFileSync(path.join(OUT, "index.html"), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>University Portal — screens</title>
<style>
  body{font-family:Inter,system-ui,sans-serif;background:radial-gradient(900px 400px at 85% -10%,rgba(74,134,216,.18),transparent 60%),#f5f7fb;color:#0f172a;padding:3rem 1.5rem;margin:0}
  .wrap{max-width:900px;margin:auto}
  h1{letter-spacing:-.03em;margin:0 0 .4rem;font-size:1.9rem}
  p.sub{color:#64748b;margin:0 0 2rem}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:.8rem}
  .card{display:flex;flex-direction:column;gap:.2rem;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:1rem 1.1rem;text-decoration:none;transition:.15s;box-shadow:0 1px 2px rgba(15,23,42,.05)}
  .card:hover{border-color:#4a86d8;transform:translateY(-2px);box-shadow:0 10px 24px -14px rgba(15,23,42,.3)}
  .t{font-weight:700;color:#0f172a;font-size:.95rem}
  .f{font-size:.74rem;color:#94a3b8}
  .note{margin-top:2rem;font-size:.83rem;color:#64748b;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:.9rem 1.1rem}
</style></head>
<body><div class="wrap">
<h1>University Portal — screens</h1>
<p class="sub">Static renders of the real Razor views in <code>StudentManagementSystem/Views</code>.</p>
<div class="grid">${cards}</div>
<div class="note">Preview generated with <code>node tools/preview/preview.js</code>. It uses the project's real CSS/JS and sample data — the pages are static, so forms do not post.</div>
</div></body></html>`);

  console.log(`Rendered ${generated.length} screens into ${OUT}`);
  for (const g of generated) console.log(" -", g.file, g.bytes, "bytes");
}

main();
