/* TermOS — a real terminal in your browser. Pure core first, then the CRT shell. */

/*PURE-START*/
const HOME = "/home/user";
const TERMOS_VERSION = "1.0.0";
const THEMES = ["aurora", "amber", "matrix", "dracula", "paper"];
const LINKS = {
 github: "https://github.com/iliyasarete",
 portfolio: "https://iliyasarete.github.io/",
 site: "https://iliyasarete.github.io/",
 linkvault: "https://iliyasarete.github.io/LinkVault/",
 arcadezone: "https://iliyasarete.github.io/ArcadeZone/",
 omnitools: "https://iliyasarete.github.io/OmniTools/",
 flowfocus: "https://iliyasarete.github.io/FlowFocus/",
 ciphervault: "https://iliyasarete.github.io/CipherVault/",
 beatforge: "https://iliyasarete.github.io/BeatForge/",
 codeforge: "https://iliyasarete.github.io/CodeForge/",
 pixelforge: "https://iliyasarete.github.io/PixelForge/",
 examlab: "https://iliyasarete.github.io/ExamLab/",
 datalens: "https://iliyasarete.github.io/DataLens/",
 chaoslab: "https://iliyasarete.github.io/ChaosLab/",
 atomlab: "https://iliyasarete.github.io/AtomLab/",
 termos: "https://iliyasarete.github.io/TermOS/",
 squeeze: "https://iliyasarete.github.io/Squeeze/"
};
const DESC = {
 help: "show this command list (help <cmd> = manual)",
 clear: "clear the screen (Ctrl+L)",
 echo: "print text — supports > and >> redirection",
 pwd: "print current directory",
 ls: "list directory contents (-l long, -a all)",
 cd: "change directory (cd .., cd -, cd ~)",
 cat: "print file contents",
 mkdir: "create directory (-p parents)",
 touch: "create an empty file",
 rm: "remove files (-r for directories)",
 mv: "move or rename",
 cp: "copy (-r for directories)",
 tree: "draw the directory tree",
 wc: "count lines, words, bytes (-l -w -c)",
 head: "first N lines (-n N)",
 tail: "last N lines (-n N)",
 grep: "search text (-i ignore case, -n line numbers)",
 find: "find files (-name '*.txt')",
 stat: "show file details",
 write: "write text to a file: write file.txt hello world",
 whoami: "print current user",
 hostname: "print machine name",
 date: "print current date and time",
 uname: "print system info (-a for all)",
 uptime: "show how long TermOS has been running",
 neofetch: "show off your system in style",
 theme: "list or set colour theme (aurora amber matrix dracula paper)",
 calc: "evaluate a math expression",
 fortune: "print a random fortune",
 joke: "print a random programmer joke",
 cowsay: "a cow says your text",
 motd: "message of the day",
 sudo: "execute as root (good luck)",
 open: "open a project site (open chaoslab, open github …)",
 about: "about TermOS",
 history: "show command history",
 man: "manual for a command",
 reboot: "restart the shell with the boot sequence",
 exit: "try to leave (you can't)",
 matrix: "enter the Matrix",
 snake: "play Snake inside the terminal!",
 guess: "guess the secret number game",
 download: "download a file from the virtual filesystem",
 reset: "factory-reset the filesystem"
};
const HELP_GROUPS = [
 ["files", "ls cd pwd cat mkdir touch rm mv cp tree stat find write download"],
 ["text", "echo wc head tail grep"],
 ["system", "whoami hostname date uname uptime neofetch motd about history theme clear reset reboot exit sudo"],
 ["fun", "fortune joke cowsay matrix snake guess"],
 ["web", "open"],
 ["math", "calc"],
 ["meta", "help man"]
];
const MAN = {
 ls: ["ls — list directory contents", "usage: ls [-l] [-a] [path]", "  -l  long format (permissions, size)", "  -a  include hidden files", "example: ls -la projects"],
 cat: ["cat — print file contents", "usage: cat <file>…", "example: cat notes.txt"],
 echo: ["echo — print text", "usage: echo <text>", "example: echo hello > file.txt   (write)", "example: echo more >> file.txt  (append)", "example: cat notes.txt | grep -i ideas | wc -l"],
 cd: ["cd — change directory", "usage: cd [path | .. | - | ~]", "example: cd projects ; cd -"],
 grep: ["grep — search lines", "usage: grep [-i] [-n] <pattern> [file]", "  -i  ignore case   -n  show line numbers", "example: grep -ni ideas notes.txt"],
 wc: ["wc — count lines / words / bytes", "usage: wc [-l] [-w] [-c] [file]", "example: cat notes.txt | wc -l"],
 find: ["find — search for files by name", "usage: find [path] [-name <pattern>]", "example: find . -name '*.txt'"],
 rm: ["rm — remove files or directories", "usage: rm [-r] <path>…", "example: rm -r docs"],
 calc: ["calc — evaluate math (safe parser, no eval)", "usage: calc <expression>", "supported: + - * / % ^ ( ) sqrt abs sin cos tan ln log pow min max round floor ceil pi e", "example: calc sqrt(16) + 2^10"],
 open: ["open — open a project website", "usage: open [name]", "names: portfolio github linkvault arcadezone omnitools flowfocus ciphervault beatforge codeforge pixelforge examlab datalens chaoslab atomlab termos squeeze", "example: open chaoslab"],
 snake: ["snake — play Snake in the terminal", "usage: snake", "WASD / arrow keys to move · Q or Esc to quit", "eat ★ to grow. don't hit walls or yourself."],
 guess: ["guess — number guessing game", "usage: guess", "I pick 1–100, you guess. Type 'quit' to give up."],
 theme: ["theme — switch colour theme", "usage: theme [aurora|amber|matrix|dracula|paper]", "example: theme matrix"],
 download: ["download — save a virtual file to your device", "usage: download <file>", "example: download notes.txt"],
 mkdir: ["mkdir — create directories", "usage: mkdir [-p] <path>…", "example: mkdir -p work/logs"],
 mv: ["mv — move or rename", "usage: mv <source> <dest>", "example: mv notes.txt projects/notes.txt"],
 cp: ["cp — copy files or directories", "usage: cp [-r] <source> <dest>", "example: cp -r docs docs-backup"]
};

function newDir(children) { return { t: "d", c: children || {} }; }
function newFile(data) { return { t: "f", d: data || "" }; }

function seedFS() {
 return newDir({
  home: newDir({
   user: newDir({
    "README.md": newFile("# Welcome to TermOS\n\nYou are inside a real virtual filesystem.\nEvery file here is saved in your browser (localStorage).\n\nTry:\n  ls -la\n  cat notes.txt\n  tree projects\n  cat notes.txt | grep -i ideas | wc -l\n  echo hello > test.txt\n  mkdir docs && cd docs\n  neofetch\n  snake\n  guess\n\nType 'help' to see all 44 commands.\n"),
    "notes.txt": newFile("Ideas worth building:\n- chaos physics lab\n- 3D molecule viewer\n- terminal that lives in a browser\n- image compressor with ZIP export\n"),
    "ideas.md": newFile("# Next projects\n\n1. Something nobody expects.\n2. Make it work offline.\n3. Ship it.\n"),
    "secrets.txt": newFile("The best kept secret: consistency beats talent.\n(Also: try 'open chaoslab'.)\n"),
    ".bashrc": newFile("alias ll='ls -la'\nexport THEME=aurora\n# TermOS tsh config\n"),
    projects: newDir({
     "atomlab.txt": newFile("https://iliyasarete.github.io/AtomLab/\n11 real molecules in true 3D.\n"),
     "chaoslab.txt": newFile("https://iliyasarete.github.io/ChaosLab/\nReaction-diffusion, gravity, chaos.\n"),
     "squeeze.txt": newFile("https://iliyasarete.github.io/Squeeze/\nShrink images, keep the quality.\n"),
     "termos.txt": newFile("You are inside it right now. Type: open termos\n")
    }),
    docs: newDir({
     "cheatsheet.txt": newFile("Pipes work:  cat notes.txt | grep -i ideas | wc -l\nRedirects:   echo test > file.txt\nGames:       snake, guess\nWebsites:    open <name>\n")
    })
   })
  }),
  etc: newDir({
   motd: newFile("TermOS 1.0 — a real terminal that lives in your browser.\nType 'help' for commands, 'neofetch' for the flex, 'snake' for fun.\n"),
   version: newFile("TermOS 1.0.0 (tsh 1.0)\n")
  }),
  var: newDir({
   log: newDir({
    "system.log": newFile("[boot] TermOS kernel loaded\n[boot] virtual filesystem mounted\n[net] none — 100% offline, 100% private\n[ok] shell tsh started\n")
   })
  })
 });
}

function splitPath(p) { return String(p).split("/").filter(Boolean); }
function pathBase(abs) { const s = splitPath(abs); return s.length ? s[s.length - 1] : "/"; }

function resolvePath(cwd, input) {
 if (input === undefined || input === null || input === "") return cwd;
 let p = String(input);
 if (p === "~" || p.startsWith("~/")) p = HOME + p.slice(1);
 if (!p.startsWith("/")) p = cwd + "/" + p;
 const out = [];
 for (const s of p.split("/")) {
  if (!s || s === ".") continue;
  if (s === "..") { out.pop(); continue; }
  out.push(s);
 }
 return "/" + out.join("/");
}
function getNode(fs, abs) {
 let n = fs;
 if (abs === "/") return fs;
 for (const s of splitPath(abs)) {
  if (!n || n.t !== "d" || !Object.prototype.hasOwnProperty.call(n.c, s)) return null;
  n = n.c[s];
 }
 return n || null;
}
function parentOf(fs, abs) {
 const segs = splitPath(abs);
 if (!segs.length) return null;
 let n = fs;
 for (let i = 0; i < segs.length - 1; i++) {
  if (!n || n.t !== "d" || !n.c[segs[i]]) return null;
  n = n.c[segs[i]];
 }
 if (!n || n.t !== "d") return null;
 return { parent: n, name: segs[segs.length - 1] };
}
function byteLen(s) { return new TextEncoder().encode(String(s)).length; }
function splitLines(t) {
 if (t === "") return [];
 const a = String(t).split("\n");
 if (a[a.length - 1] === "") a.pop();
 return a;
}
function L(t, c) { const o = { t: String(t) }; if (c) o.c = c; return o; }
function linesText(lines) { return (lines || []).map(l => l.t).join("\n"); }

function writeFileAt(fs, abs, content, append) {
 const pn = parentOf(fs, abs);
 if (!pn) return "No such file or directory: " + abs;
 const existing = pn.parent.c[pn.name];
 if (existing && existing.t === "d") return "Is a directory: " + abs;
 if (existing && existing.t === "f") { existing.d = append ? existing.d + content : content; return null; }
 pn.parent.c[pn.name] = newFile(content);
 return null;
}
function mkdirAt(fs, abs, parents) {
 if (getNode(fs, abs)) return parents ? null : "File exists: " + abs;
 const pn = parentOf(fs, abs);
 if (!pn) {
  if (!parents) return "No such file or directory: " + abs;
  let n = fs;
  for (const seg of splitPath(abs)) {
   if (!n.c[seg]) n.c[seg] = newDir();
   else if (n.c[seg].t !== "d") return "Not a directory: " + seg;
   n = n.c[seg];
  }
  return null;
 }
 pn.parent.c[pn.name] = newDir();
 return null;
}
function removeAt(fs, abs, recursive) {
 if (abs === "/") return "rm: refusing to remove '/' (nice try)";
 if (abs === HOME) return "rm: refusing to remove home directory";
 const pn = parentOf(fs, abs);
 if (!pn || !pn.parent.c[pn.name]) return "No such file or directory: " + abs;
 const node = pn.parent.c[pn.name];
 if (node.t === "d" && !recursive) return "Is a directory (use rm -r): " + abs;
 delete pn.parent.c[pn.name];
 return null;
}
function moveNode(fs, srcAbs, dstAbs) {
 if (srcAbs === "/") return "cannot move '/'";
 if (dstAbs === srcAbs) return null;
 if (dstAbs.startsWith(srcAbs + "/")) return "cannot move a directory into itself";
 const sp = parentOf(fs, srcAbs);
 if (!sp || !sp.parent.c[sp.name]) return "No such file or directory: " + srcAbs;
 const srcNode = sp.parent.c[sp.name];
 let finalDst = dstAbs;
 const dnode = getNode(fs, dstAbs);
 if (dnode && dnode.t === "d") finalDst = resolvePath(dstAbs, sp.name);
 const dp = parentOf(fs, finalDst);
 if (!dp || dp.parent.t !== "d") return "No such file or directory: " + finalDst;
 dp.parent.c[dp.name] = srcNode;
 delete sp.parent.c[sp.name];
 return null;
}
function copyNode(fs, srcAbs, dstAbs, recursive) {
 const sp = parentOf(fs, srcAbs);
 if (!sp || !sp.parent.c[sp.name]) return "No such file or directory: " + srcAbs;
 const node = sp.parent.c[sp.name];
 if (node.t === "d" && !recursive) return "omitting directory '" + srcAbs + "' (use cp -r)";
 let finalDst = dstAbs;
 const dnode = getNode(fs, dstAbs);
 if (dnode && dnode.t === "d") finalDst = resolvePath(dstAbs, sp.name);
 if (finalDst === srcAbs || finalDst.startsWith(srcAbs + "/")) return "cannot copy a directory into itself";
 const dp = parentOf(fs, finalDst);
 if (!dp || dp.parent.t !== "d") return "No such file or directory: " + finalDst;
 dp.parent.c[dp.name] = JSON.parse(JSON.stringify(node));
 return null;
}

/* ---------- math expression parser (safe, no eval) ---------- */
function calcEval(input) {
 const src = String(input);
 let pos = 0;
 function peek() { while (pos < src.length && /\s/.test(src[pos])) pos++; return src[pos]; }
 function parseExpr() {
  let v = parseTerm();
  for (;;) {
   const c = peek();
   if (c === "+") { pos++; v += parseTerm(); }
   else if (c === "-") { pos++; v -= parseTerm(); }
   else break;
  }
  return v;
 }
 function parseTerm() {
  let v = parseUnary();
  for (;;) {
   const c = peek();
   if (c === "*") { pos++; v *= parseUnary(); }
   else if (c === "/") { pos++; v /= parseUnary(); }
   else if (c === "%") { pos++; v %= parseUnary(); }
   else break;
  }
  return v;
 }
 function parseUnary() {
  const c = peek();
  if (c === "-") { pos++; return -parseUnary(); }
  if (c === "+") { pos++; return parseUnary(); }
  return parsePower();
 }
 function parsePower() {
  const base = parseAtom();
  if (peek() === "^") { pos++; return Math.pow(base, parseUnary()); }
  return base;
 }
 function parseAtom() {
  const c = peek();
  if (c === undefined) throw new Error("unexpected end of expression");
  if (c === "(") {
   pos++;
   const v = parseExpr();
   if (peek() !== ")") throw new Error("missing closing ')'");
   pos++;
   return v;
  }
  if (/[0-9.]/.test(c)) {
   const start = pos;
   while (pos < src.length && /[0-9.]/.test(src[pos])) pos++;
   const raw = src.slice(start, pos);
   const num = parseFloat(raw);
   if (Number.isNaN(num) || raw === ".") throw new Error("invalid number '" + raw + "'");
   return num;
  }
  if (/[a-zA-Z_]/.test(c)) {
   const start = pos;
   while (pos < src.length && /[a-zA-Z0-9_]/.test(src[pos])) pos++;
   const id = src.slice(start, pos).toLowerCase();
   const consts = { pi: Math.PI, e: Math.E, tau: 2 * Math.PI };
   if (Object.prototype.hasOwnProperty.call(consts, id)) return consts[id];
   if (peek() !== "(") throw new Error("unknown name '" + id + "'");
   pos++;
   const args = [];
   if (peek() !== ")") {
    args.push(parseExpr());
    while (peek() === ",") { pos++; args.push(parseExpr()); }
   }
   if (peek() !== ")") throw new Error("missing ')' after " + id + "(");
   pos++;
   const fns = {
    sqrt: x => Math.sqrt(x), abs: x => Math.abs(x), cbrt: x => Math.cbrt(x),
    sin: x => Math.sin(x), cos: x => Math.cos(x), tan: x => Math.tan(x),
    asin: x => Math.asin(x), acos: x => Math.acos(x), atan: x => Math.atan(x),
    ln: x => Math.log(x), log: x => Math.log10(x),
    round: x => Math.round(x), floor: x => Math.floor(x), ceil: x => Math.ceil(x),
    pow: (a, b) => Math.pow(a, b), min: Math.min, max: Math.max
   };
   if (!Object.prototype.hasOwnProperty.call(fns, id)) throw new Error("unknown function '" + id + "'");
   return fns[id](...args);
  }
  throw new Error("unexpected character '" + c + "'");
 }
 const v = parseExpr();
 const rest = peek();
 if (rest !== undefined) throw new Error("unexpected '" + rest + "'");
 if (!Number.isFinite(v)) throw new Error("result is not a finite number");
 return v;
}
function fmtNum(v) {
 if (Object.is(v, -0)) v = 0;
 if (Number.isInteger(v) && Math.abs(v) < 1e15) return String(v);
 return String(parseFloat(v.toPrecision(12)));
}

/* ---------- snake (pure game logic) ---------- */
function rngNext(s) { s.rng = (s.rng * 1664525 + 1013904223) >>> 0; return s.rng / 4294967296; }
function snakePlaceFood(s) {
 const occ = new Set(s.snake.map(p => p.x + "," + p.y));
 const free = [];
 for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) if (!occ.has(x + "," + y)) free.push({ x, y });
 s.food = free.length ? free[Math.floor(rngNext(s) * free.length)] : null;
 if (!s.food) s.won = true;
 return s;
}
function snakeNew(w, h, seed) {
 const s = {
  w: w || 34, h: h || 15, seed: (seed === undefined ? 12345 : seed) >>> 0, rng: (seed === undefined ? 12345 : seed) >>> 0,
  snake: [{ x: 5, y: Math.floor((h || 15) / 2) }, { x: 4, y: Math.floor((h || 15) / 2) }, { x: 3, y: Math.floor((h || 15) / 2) }],
  dir: { x: 1, y: 0 }, nextDir: { x: 1, y: 0 }, score: 0, alive: true, won: false, food: null
 };
 return snakePlaceFood(s);
}
function snakeSetDir(s, dir) {
 if (dir.x === -s.dir.x && dir.y === -s.dir.y) return s;
 s.nextDir = dir;
 return s;
}
function snakeStep(s) {
 if (!s.alive || s.won) return s;
 s.dir = { x: s.nextDir.x, y: s.nextDir.y };
 const head = s.snake[0];
 const nx = head.x + s.dir.x, ny = head.y + s.dir.y;
 if (nx < 0 || ny < 0 || nx >= s.w || ny >= s.h) { s.alive = false; return s; }
 const willEat = !!(s.food && nx === s.food.x && ny === s.food.y);
 const body = willEat ? s.snake : s.snake.slice(0, -1);
 if (body.some(p => p.x === nx && p.y === ny)) { s.alive = false; return s; }
 s.snake.unshift({ x: nx, y: ny });
 if (willEat) { s.score += 10; snakePlaceFood(s); } else s.snake.pop();
 return s;
}

/* ---------- shell state + completion ---------- */
function createState(opts) {
 opts = opts || {};
 const env = Object.assign({ user: "iliyasarete", host: "termos", browser: "Browser", cores: 4, res: "—", mem: "n/a", uptime: 0, now: "", rand: Math.random }, opts.env || {});
 return { fs: opts.fs || seedFS(), cwd: HOME, prevCwd: HOME, history: [], theme: opts.theme || "aurora", env, pending: null };
}
function promptCwd(cwd) {
 if (cwd === HOME) return "~";
 if (cwd.startsWith(HOME + "/")) return "~" + cwd.slice(HOME.length);
 return cwd;
}
function formatPrompt(cwd) { return "iliyasarete@termos:" + promptCwd(cwd) + "$"; }

function tokenize(line) {
 const out = []; let cur = "", q = null, has = false;
 for (let i = 0; i < line.length; i++) {
  const ch = line[i];
  if (q) { if (ch === q) q = null; else cur += ch; continue; }
  if (ch === "'" || ch === '"') { q = ch; has = true; continue; }
  if (/\s/.test(ch)) { if (cur !== "" || has) { out.push(cur); cur = ""; has = false; } continue; }
  if (ch === "|" || ch === ">") {
   if (cur !== "" || has) { out.push(cur); cur = ""; has = false; }
   if (ch === ">" && line[i + 1] === ">") { out.push(">>"); i++; } else out.push(ch);
   continue;
  }
  cur += ch;
 }
 if (cur !== "" || has) out.push(cur);
 return out;
}
function commonPrefix(arr) {
 if (!arr.length) return "";
 let p = arr[0];
 for (const s of arr) { while (!s.startsWith(p)) { p = p.slice(0, -1); if (!p) return ""; } }
 return p;
}
function complete(state, input) {
 const cmds = Object.keys(DESC).sort();
 if (!/\s/.test(input)) {
  const matches = cmds.filter(c => c.startsWith(input));
  if (!matches.length) return { completed: input, matches: [] };
  if (matches.length === 1) return { completed: matches[0] + " ", matches };
  return { completed: commonPrefix(matches), matches };
 }
 const m = input.match(/^(.*\s)(\S*)$/);
 if (!m) return { completed: input, matches: [] };
 const head = m[1], tok = m[2];
 const slash = tok.lastIndexOf("/");
 const dirPart = slash >= 0 ? tok.slice(0, slash + 1) : "";
 const filePref = slash >= 0 ? tok.slice(slash + 1) : tok;
 const dirAbs = resolvePath(state.cwd, dirPart === "" ? "." : dirPart);
 const node = getNode(state.fs, dirAbs);
 if (!node || node.t !== "d") return { completed: input, matches: [] };
 const names = Object.keys(node.c).filter(n => {
  if (n.startsWith(".") && !filePref.startsWith(".")) return false;
  return n.startsWith(filePref);
 }).sort();
 if (!names.length) return { completed: input, matches: [] };
 const display = names.map(n => dirPart + n + (node.c[n].t === "d" ? "/" : ""));
 if (names.length === 1) {
  let comp = head + display[0];
  if (node.c[names[0]].t === "f") comp += " ";
  return { completed: comp, matches: display };
 }
 return { completed: head + commonPrefix(display), matches: display };
}

/* ---------- commands ---------- */
function exec(state, cmd, args, stdin) {
 const fs = state.fs;
 switch (cmd) {
  case "help": {
   if (args[0] && DESC[args[0]]) return exec(state, "man", [args[0]], stdin);
   const lines = [L("TermOS " + TERMOS_VERSION + " — " + Object.keys(DESC).length + " built-in commands", "accent")];
   for (const [g, list] of HELP_GROUPS) lines.push(L(g.padEnd(8) + list));
   lines.push(L("Type 'man <command>' for usage + examples. Try: neofetch · snake · guess · open chaoslab", "dim"));
   return { lines };
  }
  case "clear": return { lines: [], action: { type: "clear" } };
  case "echo": {
   const text = args.length ? args.join(" ") : stdin;
   return { lines: [L(text)] };
  }
  case "pwd": return { lines: [L(state.cwd)] };
  case "whoami": return { lines: [L(state.env.user || "iliyasarete")] };
  case "hostname": return { lines: [L(state.env.host || "termos")] };
  case "date": return { lines: [L(state.env.now || new Date().toString())] };
  case "uname": {
   if (args.includes("-a")) return { lines: [L("TermOS termos 1.0.0 tsh-1.0 browser pure-js")] };
   return { lines: [L("TermOS")] };
  }
  case "uptime": {
   return { lines: [L("up " + uptimeShort(state.env.uptime || 0) + ",  1 user,  load average: 0.01, 0.02, 0.00")] };
  }
  case "motd": {
   const n = getNode(fs, "/etc/motd");
   return { lines: n && n.t === "f" ? splitLines(n.d).map(x => L(x)) : [L("motd: /etc/motd missing", "err")] };
  }
  case "about": return { lines: [
   L("TermOS " + TERMOS_VERSION + " — a terminal that lives in your browser.", "accent"),
   L("Built by Ilyas Arete (@iliyasarete). 100% client-side, zero dependencies."),
   L("Filesystem + history + theme are stored in your browser's localStorage."),
   L("Try: open portfolio · open chaoslab · open atomlab · open squeeze", "dim")
  ] };
  case "history": {
   if (!state.history.length) return { lines: [L("(history is empty)", "dim")] };
   return { lines: state.history.map((h, i) => L(String(i + 1).padStart(4) + "  " + h)) };
  }
  case "man": {
   const name = (args[0] || "").toLowerCase();
   if (!name) return { lines: [L("usage: man <command>", "err")] };
   if (!DESC[name]) return { lines: [L("man: no manual entry for '" + name + "'", "err")] };
   const entry = MAN[name] || [name + " — " + DESC[name]];
   return { lines: entry.map((x, i) => L(x, i === 0 ? "accent" : undefined)) };
  }
  case "theme": {
   if (!args.length) {
    return { lines: THEMES.map(t => L((t === state.theme ? "● " : "○ ") + t + (t === state.theme ? "  (active)" : ""), t === state.theme ? "accent" : "dim")) };
   }
   const t = args[0].toLowerCase();
   if (!THEMES.includes(t)) return { lines: [L("theme: unknown theme '" + args[0] + "'. Try: " + THEMES.join(", "), "err")] };
   state.theme = t;
   return { lines: [L("✓ Theme set to " + t + ".", "ok")], action: { type: "theme", theme: t } };
  }
  case "ls": {
   let long = false, all = false; const rest = [];
   for (const a of args) {
    if (a.startsWith("-") && a.length > 1) { if (a.includes("l")) long = true; if (a.includes("a")) all = true; }
    else rest.push(a);
   }
   const target = resolvePath(state.cwd, rest[0] || ".");
   const node = getNode(fs, target);
   if (!node) return { lines: [L("ls: cannot access '" + rest[0] + "': No such file or directory", "err")] };
   if (node.t === "f") {
    if (long) return { lines: [L("-rw-r--r--  " + String(byteLen(node.d)).padStart(6) + "  " + pathBase(target))] };
    return { lines: [L(pathBase(target))] };
   }
   const names = Object.keys(node.c).filter(n => all || !n.startsWith(".")).sort();
   if (!names.length) return { lines: [L("(empty directory)", "dim")] };
   return { lines: names.map(n => {
    const c = node.c[n], isDir = c.t === "d";
    if (!long) return L(n + (isDir ? "/" : ""));
    return L((isDir ? "drwxr-xr-x" : "-rw-r--r--") + "  " + (isDir ? "     -" : String(byteLen(c.d)).padStart(6)) + "  " + n + (isDir ? "/" : ""));
   }) };
  }
  case "cd": {
   let target;
   if (!args.length) target = HOME;
   else if (args[0] === "-") target = state.prevCwd;
   else target = resolvePath(state.cwd, args[0]);
   const node = getNode(fs, target);
   if (!node) return { lines: [L("cd: no such file or directory: " + args[0], "err")] };
   if (node.t !== "d") return { lines: [L("cd: not a directory: " + args[0], "err")] };
   state.prevCwd = state.cwd;
   state.cwd = target;
   return { lines: [] };
  }
  case "cat": {
   if (!args.length) return stdin ? { lines: stdin.split("\n").map(x => L(x)) } : { lines: [L("cat: missing file operand", "err")] };
   const out = [];
   for (const f of args) {
    const abs = resolvePath(state.cwd, f);
    const n = getNode(fs, abs);
    if (!n) { out.push(L("cat: " + f + ": No such file or directory", "err")); continue; }
    if (n.t === "d") { out.push(L("cat: " + f + ": Is a directory", "err")); continue; }
    for (const ln of splitLines(n.d)) out.push(L(ln));
   }
   return { lines: out };
  }
  case "mkdir": {
   let parents = false; const rest = [];
   for (const a of args) { if (a === "-p") parents = true; else rest.push(a); }
   if (!rest.length) return { lines: [L("mkdir: missing operand", "err")] };
   const out = [];
   for (const p of rest) { const err = mkdirAt(fs, resolvePath(state.cwd, p), parents); if (err) out.push(L("mkdir: " + err, "err")); }
   return { lines: out };
  }
  case "touch": {
   if (!args.length) return { lines: [L("touch: missing file operand", "err")] };
   const out = [];
   for (const p of args) {
    const abs = resolvePath(state.cwd, p);
    const n = getNode(fs, abs);
    if (n) { if (n.t === "d") out.push(L("touch: " + p + ": Is a directory", "err")); continue; }
    const err = writeFileAt(fs, abs, "", false);
    if (err) out.push(L("touch: cannot touch '" + p + "': " + err, "err"));
   }
   return { lines: out };
  }
  case "write": {
   if (args.length < 2) return { lines: [L("usage: write <file> <text …>", "err")] };
   const abs = resolvePath(state.cwd, args[0]);
   const err = writeFileAt(fs, abs, args.slice(1).join(" "), false);
   if (err) return { lines: [L("write: " + err, "err")] };
   return { lines: [L("✓ wrote " + byteLen(args.slice(1).join(" ")) + " bytes to " + pathBase(abs), "ok")] };
  }
  case "rm": {
   let recursive = false; const rest = [];
   for (const a of args) { if (a.startsWith("-") && a.length > 1) { if (a.includes("r")) recursive = true; } else rest.push(a); }
   if (!rest.length) return { lines: [L("rm: missing operand", "err")] };
   const out = [];
   for (const p of rest) { const err = removeAt(fs, resolvePath(state.cwd, p), recursive); if (err) out.push(L(err.startsWith("rm:") ? err : "rm: " + err, "err")); }
   return { lines: out };
  }
  case "mv": {
   if (args.length < 2) return { lines: [L("usage: mv <source> <dest>", "err")] };
   const err = moveNode(fs, resolvePath(state.cwd, args[0]), resolvePath(state.cwd, args[1]));
   return { lines: err ? [L("mv: " + err, "err")] : [] };
  }
  case "cp": {
   let recursive = false; const rest = [];
   for (const a of args) { if (a.startsWith("-") && a.length > 1) { if (a.includes("r")) recursive = true; } else rest.push(a); }
   if (rest.length < 2) return { lines: [L("usage: cp [-r] <source> <dest>", "err")] };
   const err = copyNode(fs, resolvePath(state.cwd, rest[0]), resolvePath(state.cwd, rest[1]), recursive);
   return { lines: err ? [L("cp: " + err, "err")] : [] };
  }
  case "stat": {
   const targets = args.length ? args : ["."];
   const out = [];
   for (const p of targets) {
    const abs = resolvePath(state.cwd, p);
    const n = getNode(fs, abs);
    if (!n) { out.push(L("stat: cannot stat '" + p + "': No such file or directory", "err")); continue; }
    if (out.length) out.push(L(""));
    out.push(L("Path: " + abs));
    out.push(L("Type: " + (n.t === "d" ? "directory" : "file")));
    if (n.t === "f") out.push(L("Size: " + byteLen(n.d) + " bytes"));
    if (n.t === "d") out.push(L("Items: " + Object.keys(n.c).filter(k => !k.startsWith(".")).length));
   }
   return { lines: out };
  }
  case "tree": {
   const shown = args[0] || ".";
   const node = getNode(fs, resolvePath(state.cwd, shown));
   if (!node) return { lines: [L("tree: '" + shown + "': No such file or directory", "err")] };
   if (node.t === "f") return { lines: [L(shown)] };
   const lines = [L(shown)];
   let dirs = 0, files = 0;
   (function walk(n, prefix) {
    const names = Object.keys(n.c).sort((a, b) => {
     const da = n.c[a].t === "d", db = n.c[b].t === "d";
     if (da !== db) return da ? -1 : 1;
     return a.localeCompare(b);
    });
    names.forEach((name, i) => {
     const last = i === names.length - 1;
     const child = n.c[name];
     lines.push(L(prefix + (last ? "└── " : "├── ") + name + (child.t === "d" ? "/" : "")));
     if (child.t === "d") { dirs++; walk(child, prefix + (last ? "    " : "│   ")); } else files++;
    });
   })(node, "");
   lines.push(L(""));
   lines.push(L(dirs + (dirs === 1 ? " directory" : " directories") + ", " + files + (files === 1 ? " file" : " files"), "dim"));
   return { lines };
  }
  case "find": {
   let start = null, namePat = null;
   for (let i = 0; i < args.length; i++) {
    if (args[i] === "-name") { namePat = args[i + 1] || "*"; i++; }
    else if (!start) start = args[i];
   }
   const base = resolvePath(state.cwd, start || ".");
   const node = getNode(fs, base);
   if (!node) return { lines: [L("find: '" + start + "': No such file or directory", "err")] };
   let re = null;
   if (namePat !== null) {
    const esc = namePat.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".");
    re = new RegExp("^" + esc + "$");
   }
   const out = [];
   (function walk(abs, n) {
    if (!re || re.test(pathBase(abs))) out.push(L(abs));
    if (n.t === "d") for (const k of Object.keys(n.c).sort()) walk((abs === "/" ? "" : abs) + "/" + k, n.c[k]);
   })(base, node);
   return { lines: out.length ? out : [L("(no matches)", "dim")] };
  }
  case "wc": {
   let l = false, w = false, c = false; const rest = [];
   for (const a of args) {
    if (a.startsWith("-") && a.length > 1) { if (a.includes("l")) l = true; if (a.includes("w")) w = true; if (a.includes("c")) c = true; }
    else rest.push(a);
   }
   const inp = getInput(state, rest[0], stdin);
   if (inp.err) return { lines: [L("wc: " + (rest[0] || "") + ": " + inp.err, "err")] };
   const t = inp.text;
   const nl = (t.match(/\n/g) || []).length + (t.length && !t.endsWith("\n") ? 1 : 0);
   const words = t.split(/\s+/).filter(Boolean).length;
   const bytes = byteLen(t);
   const suffix = inp.name ? " " + inp.name : "";
   if (!l && !w && !c) return { lines: [L(nl + " " + words + " " + bytes + suffix)] };
   const parts = [];
   if (l) parts.push(nl);
   if (w) parts.push(words);
   if (c) parts.push(bytes);
   return { lines: [L(parts.join(" ") + suffix)] };
  }
  case "head":
  case "tail": {
   const tail = cmd === "tail";
   let n = 10; const rest = [];
   for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "-n") { n = parseInt(args[i + 1], 10) || 10; i++; }
    else if (/^-n\d+$/.test(a)) n = parseInt(a.slice(2), 10);
    else rest.push(a);
   }
   const inp = getInput(state, rest[0], stdin);
   if (inp.err) return { lines: [L(cmd + ": " + (rest[0] || "") + ": " + inp.err, "err")] };
   const arr = splitLines(inp.text);
   const sel = tail ? arr.slice(-n) : arr.slice(0, n);
   return { lines: sel.map(x => L(x)) };
  }
  case "grep": {
   let ci = false, num = false; const rest = [];
   for (const a of args) {
    if (a.startsWith("-") && a.length > 1) { if (a.includes("i")) ci = true; if (a.includes("n")) num = true; }
    else rest.push(a);
   }
   const pattern = rest[0];
   if (pattern === undefined) return { lines: [L("grep: missing pattern", "err")] };
   let text;
   if (rest[1] !== undefined) {
    const inp = getInput(state, rest[1], "");
    if (inp.err) return { lines: [L("grep: " + rest[1] + ": " + inp.err, "err")] };
    text = inp.text;
   } else text = stdin;
   let re;
   try { re = new RegExp(pattern, ci ? "i" : ""); }
   catch (_) { re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ci ? "i" : ""); }
   const out = [];
   splitLines(text).forEach((ln, i) => { if (re.test(ln)) out.push(L((num ? (i + 1) + ":" : "") + ln)); });
   return { lines: out };
  }
  case "calc": {
   if (!args.length) return { lines: [L("usage: calc <expression>", "err")] };
   try { return { lines: [L(fmtNum(calcEval(args.join(" "))), "ok")] }; }
   catch (e) { return { lines: [L("calc: " + e.message, "err")] }; }
  }
  case "fortune": return { lines: [L(FORTUNES[Math.floor((state.env.rand || Math.random)() * FORTUNES.length)], "accent")] };
  case "joke": return { lines: [L(JOKES[Math.floor((state.env.rand || Math.random)() * JOKES.length)])] };
  case "cowsay": {
   const text = args.length ? args.join(" ") : "moo";
   const top = " " + "_".repeat(text.length + 2);
   const bot = " " + "-".repeat(text.length + 2);
   return { lines: [
    L(top), L("< " + text + " >"), L(bot),
    L("        \\   ^__^"), L("         \\  (oo)\\_______"), L("            (__)\\       )\\/\\"),
    L("                ||----w |"), L("                ||     ||")
   ] };
  }
  case "sudo": {
   const joined = args.join(" ").toLowerCase();
   if (!joined) return { lines: [L("usage: sudo <command>", "err")] };
   if (joined.includes("rm -rf /") || joined === "rm -rf /*") return { lines: [L("Nice try. This filesystem has feelings.", "accent")] };
   if (joined === "make me a sandwich") return { lines: [L("Okay.", "ok")] };
   return { lines: [L(state.env.user + " is not in the sudoers file. This incident has been reported.", "err")] };
  }
  case "open": {
   if (!args.length) return { lines: [L("Opening portfolio …", "accent")], action: { type: "open", url: LINKS.portfolio } };
   const key = args[0].toLowerCase().replace(/\/+$/, "");
   if (LINKS[key]) return { lines: [L("Opening " + key + " → " + LINKS[key], "accent")], action: { type: "open", url: LINKS[key] } };
   return { lines: [L("open: unknown target '" + args[0] + "'. Try: open github | portfolio | chaoslab | atomlab | termos | squeeze | …", "err")] };
  }
  case "download": {
   if (!args.length) return { lines: [L("usage: download <file>", "err")] };
   const abs = resolvePath(state.cwd, args[0]);
   const n = getNode(fs, abs);
   if (!n) return { lines: [L("download: " + args[0] + ": No such file or directory", "err")] };
   if (n.t === "d") return { lines: [L("download: " + args[0] + ": Is a directory", "err")] };
   return { lines: [L("Downloading " + pathBase(abs) + " (" + byteLen(n.d) + " bytes) …", "ok")], action: { type: "download", name: pathBase(abs), content: n.d } };
  }
  case "matrix": return { lines: [L("Entering the Matrix… (press any key to exit)", "accent")], action: { type: "matrix" } };
  case "snake": return { lines: [L("Starting SNAKE … WASD / arrows to move · Q to quit", "accent")], action: { type: "snake" } };
  case "guess": {
   const secret = 1 + Math.floor((state.env.rand || Math.random)() * 100);
   state.pending = { type: "guess", secret, tries: 0 };
   return { lines: [L("I'm thinking of a number between 1 and 100.", "accent"), L("Type your guess (or 'quit' to give up).", "dim")] };
  }
  case "reboot": return { lines: [L("Broadcast message: rebooting TermOS …", "dim")], action: { type: "reboot" } };
  case "exit": return { lines: [L("There is no escape from TermOS. Try 'reboot', or just close the tab.", "dim")] };
  case "reset": {
   const fresh = seedFS();
   state.fs.t = "d"; state.fs.c = fresh.c;
   state.cwd = HOME; state.prevCwd = HOME; state.pending = null;
   return { lines: [L("✓ Filesystem restored to factory state.", "ok")] };
  }
  case "neofetch": return { lines: neofetchLines(state) };
  default:
   return { lines: [L("tsh: command not found: " + cmd + ". Try 'help'.", "err")] };
 }
}

const FORTUNES = [
 "The best way to predict the future is to ship it.",
 "Simplicity is the soul of efficiency. — Austin Freeman",
 "First, solve the problem. Then, write the code. — John Johnson",
 "Talk is cheap. Show me the code. — Linus Torvalds",
 "It always seems impossible until it's done. — Nelson Mandela",
 "Consistency beats talent when talent isn't consistent.",
 "A ship in harbour is safe, but that is not what ships are for.",
 "Make it work, make it right, make it fast. — Kent Beck"
];
const JOKES = [
 "There are 10 kinds of people in the world: those who understand binary and those who don't.",
 "A SQL query walks into a bar, walks up to two tables and asks: may I JOIN you?",
 "Why do programmers prefer dark mode? Because light attracts bugs.",
 "There are two hard things in computer science: cache invalidation, naming things, and off-by-one errors.",
 "I would tell you a UDP joke but you might not get it.",
 "Why do Java developers wear glasses? Because they don't C#.",
 "!false — it's funny because it's true.",
 "Knock knock. Race condition. Who's there?"
];

function getInput(state, file, stdin) {
 if (file === undefined) return { text: stdin, name: "" };
 const abs = resolvePath(state.cwd, file);
 const n = getNode(state.fs, abs);
 if (!n) return { err: "No such file or directory" };
 if (n.t === "d") return { err: "Is a directory" };
 return { text: n.d, name: file };
}
function uptimeShort(sec) {
 sec = Math.max(0, Math.round(sec || 0));
 if (sec < 60) return sec + " sec";
 const m = Math.floor(sec / 60), s = sec % 60;
 if (m < 60) return m + " min " + s + " sec";
 return Math.floor(m / 60) + " hr " + (m % 60) + " min";
}
function neofetchLines(state) {
 const e = state.env;
 const info = [
  "iliyasarete@termos",
  "------------------",
  "OS: TermOS " + TERMOS_VERSION + " (browser shell)",
  "Host: " + (e.browser || "Browser"),
  "Shell: tsh 1.0 (pure JavaScript)",
  "Theme: " + state.theme,
  "Resolution: " + (e.res || "unknown"),
  "CPU: " + (e.cores || "?") + " cores",
  "Uptime: " + uptimeShort(e.uptime || 0),
  "Memory: " + (e.mem || "n/a")
 ];
 const logo = ["   ████████╗", "   ╚══██╔══╝", "      ██║", "      ██║", "      ██║", "      ██║", "      ██║", "      ██║", "   ██████╗", "   ╚═════╝"];
 const lines = [];
 for (let i = 0; i < 10; i++) lines.push(L(logo[i].padEnd(16) + info[i], i < 2 ? "accent" : undefined));
 lines.push(L(""));
 return lines;
}

function runGuessInput(state, line) {
 const p = state.pending;
 const t = line.trim().toLowerCase();
 if (t === "quit" || t === "q" || t === "exit") {
  state.pending = null;
  return { lines: [L("The number was " + p.secret + ". Game aborted.", "dim")] };
 }
 if (!/^-?\d+$/.test(t)) return { lines: [L("Guess a whole number between 1 and 100 (or 'quit').", "err")] };
 p.tries++;
 const n = parseInt(t, 10);
 if (n === p.secret) {
  state.pending = null;
  return { lines: [L("✓ Correct! The number was " + p.secret + ". You got it in " + p.tries + (p.tries === 1 ? " try!" : " tries!"), "ok")] };
 }
 if (n < p.secret) return { lines: [L("Too low — try higher.  (attempt " + p.tries + ")", "dim")] };
 return { lines: [L("Too high — try lower.  (attempt " + p.tries + ")", "dim")] };
}

function run(state, rawLine) {
 const line = String(rawLine === null || rawLine === undefined ? "" : rawLine);
 const trimmed = line.trim();
 if (trimmed === "") return { lines: [] };
 if (state.pending && state.pending.type === "guess") {
  state.history.push(trimmed);
  return runGuessInput(state, trimmed);
 }
 const tokens = tokenize(trimmed);
 let redirect = null, redirIdx = -1;
 for (let i = 0; i < tokens.length; i++) { if (tokens[i] === ">" || tokens[i] === ">>") { redirIdx = i; break; } }
 let main = tokens;
 if (redirIdx >= 0) {
  const op = tokens[redirIdx];
  const target = tokens[redirIdx + 1];
  if (target === undefined) return { lines: [L("tsh: syntax error: expected file name after " + op, "err")] };
  redirect = { op, target };
  main = tokens.slice(0, redirIdx);
 }
 if (!main.length) return { lines: [L("tsh: syntax error near unexpected token", "err")] };
 state.history.push(trimmed);
 const segs = []; let cur = [];
 for (const t of main) {
  if (t === "|") {
   if (!cur.length) return { lines: [L("tsh: syntax error near '|'", "err")] };
   segs.push(cur); cur = [];
  } else cur.push(t);
 }
 if (!cur.length) return { lines: [L("tsh: syntax error near '|'", "err")] };
 segs.push(cur);
 let stdin = "", lines = [], action = null;
 for (const seg of segs) {
  const cmd = seg[0], args = seg.slice(1);
  const r = exec(state, cmd, args, stdin);
  if (r.action) action = r.action;
  lines = r.lines || [];
  stdin = linesText(lines);
  if (action && ["clear", "reboot", "snake", "matrix"].includes(action.type)) break;
 }
 if (redirect) {
  const abs = resolvePath(state.cwd, redirect.target);
  const err = writeFileAt(state.fs, abs, linesText(lines) + "\n", redirect.op === ">>");
  if (err) return { lines: [L("tsh: " + err, "err")] };
  return { lines: [], action };
 }
 return { lines, action };
}
/*PURE-END*/

/* ============================== CRT SHELL UI ============================== */
(function () {
 const $ = id => document.getElementById(id);
 const screenEl = $("screen"), outputEl = $("output"), inputEl = $("cmdInput");
 const STORE = { fs: "termos.fs.v1", theme: "termos.theme.v1", hist: "termos.hist.v1" };
 const bootTime = Date.now();
 let state = null;
 let histIndex = -1;
 let game = null, gameTimer = null, gameActive = false;
 let matrixActive = false;

 function loadSaved() {
  let fs = null, theme = "aurora", hist = [];
  try { const raw = localStorage.getItem(STORE.fs); if (raw) { const p = JSON.parse(raw); if (p && p.t === "d" && p.c) fs = p; } } catch (_) {}
  try { const t = localStorage.getItem(STORE.theme); if (t && THEMES.includes(t)) theme = t; } catch (_) {}
  try { const h = JSON.parse(localStorage.getItem(STORE.hist) || "[]"); if (Array.isArray(h)) hist = h.slice(-200); } catch (_) {}
  return { fs, theme, hist };
 }
 function save() {
  try {
   localStorage.setItem(STORE.fs, JSON.stringify(state.fs));
   localStorage.setItem(STORE.theme, state.theme);
   localStorage.setItem(STORE.hist, JSON.stringify(state.history.slice(-200)));
  } catch (_) {}
 }
 function collectEnv() {
  const ua = navigator.userAgent;
  let browser = "Browser";
  if (/Edg\//.test(ua)) browser = "Microsoft Edge";
  else if (/OPR\//.test(ua)) browser = "Opera";
  else if (/Chrome\//.test(ua)) browser = "Google Chrome";
  else if (/Firefox\//.test(ua)) browser = "Mozilla Firefox";
  else if (/Safari\//.test(ua)) browser = "Safari";
  return {
   user: "iliyasarete", host: "termos", browser,
   cores: navigator.hardwareConcurrency || 4,
   res: screen.width + "×" + screen.height,
   mem: navigator.deviceMemory ? navigator.deviceMemory + " GB" : "n/a",
   uptime: 0, now: new Date().toString(), rand: Math.random
  };
 }

 function applyTheme(name) {
  document.body.dataset.theme = name;
  $("statusLeft").textContent = "theme: " + name + " · 44 commands · /dev/localStorage mounted";
 }
 function updatePrompt() {
  $("promptPath").textContent = promptCwd(state.cwd);
  $("winTitle").textContent = "iliyasarete@termos: " + promptCwd(state.cwd) + " — tsh 1.0";
 }
 function renderLine(l) {
  const d = document.createElement("div");
  d.className = "line" + (l.c ? " " + l.c : "");
  d.textContent = l.t === "" ? " " : l.t;
  return d;
 }
 function span(cls, text) { const s = document.createElement("span"); s.className = cls; s.textContent = text; return s; }
 function makeCmdEcho(text) {
  const d = document.createElement("div");
  d.className = "cmdline";
  d.append(span("u", "iliyasarete"), span("sym", "@"), span("h", "termos"), span("sym", ":"), span("p", promptCwd(state.cwd)), span("sym", "$ "), span("c", text));
  return d;
 }
 function scrollBottom() { screenEl.scrollTop = screenEl.scrollHeight; }

 function updateEnv() {
  state.env.uptime = Math.round((Date.now() - bootTime) / 1000);
  state.env.now = new Date().toString();
  state.env.res = screen.width + "×" + screen.height;
 }

 function handleAction(a) {
  if (!a) return;
  if (a.type === "theme") applyTheme(a.theme);
  else if (a.type === "open") { try { window.open(a.url, "_blank", "noopener"); } catch (_) {} }
  else if (a.type === "download") {
   const blob = new Blob([a.content], { type: "text/plain" });
   const url = URL.createObjectURL(blob);
   const el = document.createElement("a"); el.href = url; el.download = a.name; el.click();
   setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  else if (a.type === "matrix") startMatrix();
  else if (a.type === "snake") startSnake();
 }

 function execute(text) {
  updateEnv();
  const echo = makeCmdEcho(text);
  const res = run(state, text);
  const act = res.action && res.action.type;
  if (act === "clear") {
   outputEl.innerHTML = "";
  } else if (act === "reboot") {
   outputEl.innerHTML = "";
   updatePrompt(); save();
   runBoot();
   return;
  } else {
   outputEl.appendChild(echo);
   for (const l of res.lines) outputEl.appendChild(renderLine(l));
  }
  handleAction(res.action);
  updatePrompt();
  save();
  scrollBottom();
 }

 /* ---------- boot ---------- */
 let bootTimer = null;
 function runBoot() {
  inputEl.disabled = true;
  const lines = [
   L("TermOS 1.0.0 — browser kernel booting...", "accent"),
   L("[  ok  ] mounting virtual filesystem  /dev/localStorage"),
   L("[  ok  ] loading 44 built-in commands"),
   L("[  ok  ] starting shell  tsh 1.0"),
   L(""),
   L("Last login: " + new Date().toLocaleString() + " on ttys001", "dim"),
   L(""),
   L("Type 'help' to see everything. Type 'neofetch' for the flex. Type 'snake' to play.", "dim"),
   L("")
  ];
  let i = 0, finished = false;
  const skip = e => {
   if (e.type === "keydown" && ["Shift", "Control", "Alt", "Meta"].includes(e.key)) return;
   finish();
  };
  const finish = () => {
   if (finished) return;
   finished = true;
   clearTimeout(bootTimer);
   document.removeEventListener("keydown", skip);
   window.removeEventListener("pointerdown", skip);
   const motd = getNode(state.fs, "/etc/motd");
   if (motd && motd.t === "f") for (const ln of splitLines(motd.d)) if (ln !== "") outputEl.appendChild(renderLine(L("  " + ln, "accent")));
   outputEl.appendChild(renderLine(L("")));
   inputEl.disabled = false;
   inputEl.focus();
   scrollBottom();
  };
  const step = () => {
   if (finished) return;
   if (i >= lines.length) { finish(); return; }
   outputEl.appendChild(renderLine(lines[i++]));
   scrollBottom();
   bootTimer = setTimeout(step, 90);
  };
  document.addEventListener("keydown", skip);
  window.addEventListener("pointerdown", skip);
  step();
 }

 /* ---------- matrix ---------- */
 function startMatrix() {
  const cv = $("matrixCanvas");
  if (matrixActive) return;
  matrixActive = true;
  cv.style.display = "block";
  const c = cv.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth, H = window.innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const fs = 15;
  const cols = Math.floor(W / fs);
  const drops = Array.from({ length: cols }, () => Math.floor(Math.random() * H / fs));
  const chars = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ0123456789ABCDEF{}[]<>$#%";
  let raf = null;
  const started = performance.now();
  let stopped = false;
  const stop = () => {
   if (stopped) return;
   stopped = true; matrixActive = false;
   cancelAnimationFrame(raf);
   cv.style.display = "none";
   document.removeEventListener("keydown", onKey);
   cv.removeEventListener("click", stop);
   outputEl.appendChild(renderLine(L("Wake up, iliyasarete…", "dim")));
   scrollBottom();
   inputEl.focus();
  };
  const onKey = () => stop();
  const frame = now => {
   if (stopped) return;
   c.fillStyle = "rgba(0,0,0,0.08)";
   c.fillRect(0, 0, W, H);
   c.font = fs + "px monospace";
   for (let i = 0; i < cols; i++) {
    const ch = chars[Math.floor(Math.random() * chars.length)];
    const x = i * fs, y = drops[i] * fs;
    c.fillStyle = Math.random() < 0.08 ? "#d9ffe6" : "#1bff6b";
    c.fillText(ch, x, y);
    if (y > H && Math.random() > 0.975) drops[i] = 0; else drops[i] += 0.62;
   }
   if (now - started > 5200) { stop(); return; }
   raf = requestAnimationFrame(frame);
  };
  document.addEventListener("keydown", onKey);
  cv.addEventListener("click", stop);
  raf = requestAnimationFrame(frame);
 }

 /* ---------- snake game UI ---------- */
 const CH = { empty: "·", body: "█", head: "◆", food: "★" };
 function renderSnakeGrid(g) {
  const occ = new Map();
  g.snake.forEach((p, i) => occ.set(p.x + "," + p.y, i === 0 ? "head" : "body"));
  let out = "";
  for (let y = 0; y < g.h; y++) {
   let row = "";
   for (let x = 0; x < g.w; x++) {
    const cell = occ.get(x + "," + y);
    if (cell) row += CH[cell];
    else if (g.food && g.food.x === x && g.food.y === y) row += CH.food;
    else row += CH.empty;
   }
   out += row + (y < g.h - 1 ? "\n" : "");
  }
  return out;
 }
 function paintSnake() {
  $("gameScore").textContent = "score " + game.score;
  $("gameGrid").textContent = renderSnakeGrid(game);
 }
 function startSnake() {
  const seed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
  game = snakeNew(34, 15, seed || 99);
  gameActive = true;
  $("gameWrap").classList.add("show");
  $("gameTitle").textContent = "SNAKE";
  $("gameMsg").textContent = "";
  paintSnake();
  inputEl.blur();
  gameTimer = setInterval(() => {
   if (!gameActive || !game || !game.alive || game.won) return;
   snakeStep(game);
   paintSnake();
   if (!game.alive || game.won) {
    clearInterval(gameTimer); gameTimer = null;
    $("gameMsg").textContent = game.won
     ? "YOU FILLED THE BOARD! — final score " + game.score + " · press Enter or Q to exit"
     : "GAME OVER — final score " + game.score + " · press Enter or Q to exit";
   }
  }, 135);
 }
 function exitSnake() {
  if (!gameActive) return;
  gameActive = false;
  if (gameTimer) { clearInterval(gameTimer); gameTimer = null; }
  $("gameWrap").classList.remove("show");
  const sc = game ? game.score : 0;
  outputEl.appendChild(renderLine(L("[snake] game ended — final score " + sc, "dim")));
  scrollBottom();
  inputEl.focus();
 }
 window.addEventListener("keydown", e => {
  if (!gameActive) return;
  const map = {
   ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
   w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0]
  };
  if (map[e.key]) {
   e.preventDefault();
   if (game && game.alive && !game.won) snakeSetDir(game, { x: map[e.key][0], y: map[e.key][1] });
   return;
  }
  if (e.key === "q" || e.key === "Q" || e.key === "Escape") { e.preventDefault(); exitSnake(); return; }
  if (e.key === "Enter" && (!game || !game.alive || game.won)) { e.preventDefault(); exitSnake(); }
 }, true);

 /* ---------- input ---------- */
 inputEl.addEventListener("keydown", e => {
  if (e.key === "Enter") {
   e.preventDefault();
   const v = inputEl.value;
   inputEl.value = "";
   if (v.trim() !== "") { histIndex = -1; execute(v); }
   return;
  }
  if (e.key === "ArrowUp") {
   e.preventDefault();
   if (!state.history.length) return;
   if (histIndex === -1) histIndex = state.history.length - 1;
   else if (histIndex > 0) histIndex--;
   inputEl.value = state.history[histIndex] || "";
   setTimeout(() => { try { inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length); } catch (_) {} }, 0);
   return;
  }
  if (e.key === "ArrowDown") {
   e.preventDefault();
   if (histIndex === -1) return;
   histIndex++;
   if (histIndex >= state.history.length) { histIndex = -1; inputEl.value = ""; }
   else inputEl.value = state.history[histIndex];
   return;
  }
  if (e.key === "Tab") {
   e.preventDefault();
   const res = complete(state, inputEl.value);
   if (res.matches.length > 1) outputEl.appendChild(renderLine(L(res.matches.join("   "), "dim")));
   inputEl.value = res.completed;
   scrollBottom();
   return;
  }
  if (e.key === "c" && e.ctrlKey) {
   e.preventDefault();
   outputEl.appendChild(makeCmdEcho(inputEl.value + "^C"));
   inputEl.value = "";
   state.pending = null;
   scrollBottom();
   return;
  }
  if (e.key === "l" && e.ctrlKey) { e.preventDefault(); outputEl.innerHTML = ""; return; }
 });

 document.addEventListener("click", () => {
  if (gameActive || matrixActive) return;
  const sel = window.getSelection ? window.getSelection().toString() : "";
  if (!sel) inputEl.focus();
 });

 function updateClock() {
  const d = new Date();
  $("clock").textContent = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
 }

 /* ---------- init ---------- */
 const saved = loadSaved();
 state = createState({ fs: saved.fs || undefined, theme: saved.theme });
 state.history = saved.hist;
 state.env = collectEnv();
 applyTheme(state.theme);
 updatePrompt();
 updateClock();
 setInterval(updateClock, 10000);
 runBoot();
})();
