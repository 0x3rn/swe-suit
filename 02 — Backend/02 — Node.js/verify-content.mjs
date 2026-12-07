// Content and demonstration verifier for the 02 â€” Node.js module.
// Run from this directory:
//   node verify-content.mjs
//   node verify-content.mjs --links
import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";

const moduleRoot = dirname(fileURLToPath(import.meta.url));
const lessonDir = resolve(moduleRoot, "01 â€” Core Lessons");

const bannedWords = [
  "powerful", "seamless", "superpower", "world-class", "game-changing",
  "revolutionary", "effortless", "zero-config", "magic", "unleash",
  "blazing", "cutting-edge", "next-level", "insanely", "awesome",
  "mastery", "supercharge"
];

const lessons = [
  ["1. nodeRuntimeV8LibuvAndEventLoop.html", ["runLoopBtn", "loopOut"]],
  ["2. modulesEsmCommonJsAndNativeTypeScript.html", ["modFile", "pkgType", "modBtn", "modOut"]],
  ["3. fileSystemPathAndOsModules.html", ["pathInput", "testPathBtn", "tryPrefixBtn", "pathOut"]],
  ["4. buffersStreamsAndBackpressure.html", ["fSize", "fUsers", "calcStreamBtn", "streamOut"]],
  ["5. eventsAsyncPatternsAndAsyncLocalStorage.html", ["runAlsBtn", "alsOut"]],
  ["6. httpServerFetchAndNetworking.html", ["netCase", "netBtn", "netOut"]],
  ["7. cryptoSecurityAndPermissionModel.html", ["crySel", "cryBtn", "cryOut"]],
  ["8. childProcessesWorkerThreadsAndClustering.html", ["concSel", "concBtn", "concOut"]],
  ["9. builtInSqliteTestingAndDevTooling.html", ["cWatch", "cEnv", "cPerm", "cTs", "cliOut"]],
  ["10. performanceMemoryLeaksDiagnosticsAndProduction.html", ["diagSel", "diagBtn", "diagOut"]]
];

const lessonFiles = lessons.map(([name]) => resolve(lessonDir, name));

function stripBlocks(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "");
}

function textOnly(html) {
  return stripBlocks(html)
    .replace(/<pre\b[\s\S]*?<\/pre>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rarr;/g, "->")
    .replace(/\s+/g, " ")
    .trim();
}

const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

function checkTagBalance(html) {
  const errors = [];
  const stack = [];
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf("<", i);
    if (lt === -1) break;
    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt);
      if (end === -1) { errors.push("unterminated comment"); break; }
      i = end + 3;
      continue;
    }
    if (/^<(script|style)\b/i.test(html.slice(lt, lt + 8))) {
      const name = html.slice(lt + 1).match(/^[a-zA-Z]+/)[0].toLowerCase();
      const openEnd = html.indexOf(">", lt);
      const closeStart = html.toLowerCase().indexOf("</" + name, openEnd);
      if (closeStart === -1) { errors.push(`unclosed <${name}>`); break; }
      i = html.indexOf(">", closeStart) + 1;
      continue;
    }
    const gt = html.indexOf(">", lt);
    if (gt === -1) { errors.push("unterminated tag at offset " + lt); break; }
    const raw = html.slice(lt + 1, gt).trim();
    if (raw.startsWith("!") || raw.startsWith("?")) { i = gt + 1; continue; }
    const closing = raw.startsWith("/");
    const name = (raw.match(/^\/?\s*([a-zA-Z0-9-]+)/) || [])[1];
    if (!name) { i = gt + 1; continue; }
    const lower = name.toLowerCase();
    const selfClosing = raw.endsWith("/");
    if (closing) {
      const open = stack.pop();
      if (open !== lower) errors.push(`closing </${lower}> does not match open <${open}>`);
    } else if (!selfClosing && !voidTags.has(lower)) {
      stack.push(lower);
    }
    i = gt + 1;
  }
  if (stack.length) errors.push("unclosed tags: " + stack.join(", "));
  return errors;
}

function getSection(html, headingPattern) {
  const sections = [...html.matchAll(/<section class="card">([\s\S]*?)<\/section>/g)].map((match) => match[1]);
  return sections.find((section) => headingPattern.test(textOnly(section)));
}

function checkVoice(html, errors) {
  const text = textOnly(html);
  if (text.includes("!")) errors.push("prose contains an exclamation mark");
  if (/let['\u2019]s\b/i.test(text)) errors.push('prose contains "let\'s"');
  if (/\bwe\b/i.test(text)) errors.push('prose contains first-person "we"');
  if (/\byou\b/i.test(text)) errors.push('prose contains second-person "you"');
  for (const word of bannedWords) {
    if (new RegExp(`\\b${word}\\b`, "i").test(text)) errors.push(`prose contains banned word: ${word}`);
  }
}

function checkLocalLinks(file, html, errors) {
  const links = [
    ...html.matchAll(/<a\b[^>]*href="([^"]+)"/g),
    ...html.matchAll(/<link\b[^>]*href="([^"]+)"/g)
  ];
  for (const match of links) {
    const href = match[1].replace(/&amp;/g, "&");
    if (/^(https?:|#|mailto:)/.test(href)) continue;
    const target = resolve(dirname(file), href.split("#")[0]);
    if (!existsSync(target)) errors.push(`broken relative link: ${match[1]}`);
  }
}

function checkLessonStructure(file, html) {
  const errors = [];
  if (!/^<!DOCTYPE html>/i.test(html.trim())) errors.push("missing doctype");
  if (!/<html lang="en">/i.test(html)) errors.push("missing html lang");
  if (!/<meta name="viewport"/i.test(html)) errors.push("missing viewport meta");
  if (!/<link rel="stylesheet" href="node-styles\.css"/i.test(html)) errors.push("missing module stylesheet link");
  if (!/<a class="skip-link" href="#main">/.test(html)) errors.push("missing skip link");
  if (!/<main id="main"/.test(html)) errors.push("missing main#main");
  if ((html.match(/<h1>/g) || []).length !== 1) errors.push("expected exactly one h1");

  const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) => textOnly(match[1]));
  const numbers = [];
  for (const heading of h2s) {
    const match = heading.match(/^(\d+)\.\s/);
    if (!match) errors.push(`h2 not numbered: "${heading}"`);
    else numbers.push(Number(match[1]));
  }
  for (let index = 0; index < numbers.length; index += 1) {
    if (numbers[index] !== index + 1) {
      errors.push(`h2 numbering gap at "${h2s[index]}": expected ${index + 1}, got ${numbers[index]}`);
      break;
    }
  }
  if (numbers.length < 6) errors.push(`fewer than 6 numbered h2 sections (${numbers.length})`);

  const h3s = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) => textOnly(match[1]));
  let currentMajor = 0;
  let sub = 0;
  for (const heading of h3s) {
    const match = heading.match(/^(\d+)\.(\d+)\s/);
    if (!match) { errors.push(`h3 not numbered as N.N: "${heading}"`); continue; }
    const major = Number(match[1]);
    const minor = Number(match[2]);
    if (major !== currentMajor) { currentMajor = major; sub = 0; }
    sub += 1;
    if (minor !== sub) errors.push(`h3 numbering mismatch: "${heading}" (expected ${major}.${sub})`);
  }

  const references = getSection(html, /^\d+\.\s*References\b/);
  if (!references) errors.push("missing References section");
  else {
    const external = [...references.matchAll(/<a\b[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)];
    if (external.length < 5) errors.push(`References has only ${external.length} external links`);
    for (const match of external) {
      if (!/target="_blank"/.test(match[0]) || !/rel="noopener noreferrer"/.test(match[0])) {
        errors.push(`reference link missing target/rel: ${match[1]}`);
      }
    }
  }

  const review = getSection(html, /^\d+\.\s*Review questions\b/);
  if (!review) errors.push("missing Review questions section");
  else {
    const count = (review.match(/<li>/g) || []).length;
    if (count < 6 || count > 8) errors.push(`review question count is ${count}, expected 6-8`);
  }

  const failure = getSection(html, /^\d+\.\s*Failure modes and edge cases\b/);
  if (!failure) errors.push("missing Failure modes and edge cases section");

  checkVoice(html, errors);
  checkLocalLinks(file, html, errors);
  return errors;
}

function compileInlineScripts(html) {
  const errors = [];
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  for (const [index, match] of scripts.entries()) {
    try {
      new Function("document", match[1]);
    } catch (error) {
      errors.push(`inline script ${index + 1} does not compile: ${error.message}`);
    }
  }
  return { errors, scripts: scripts.map((match) => match[1]) };
}

function makeElement(id, spec = {}) {
  return {
    id,
    value: spec.value ?? "",
    checked: spec.checked ?? false,
    textContent: "",
    handlers: {},
    addEventListener(type, handler) { this.handlers[type] = handler; },
    dispatch(type) {
      if (typeof this.handlers[type] === "function") this.handlers[type]();
    }
  };
}

function makeDocument(specs = {}) {
  const elements = new Map();
  for (const [id, spec] of Object.entries(specs)) elements.set(id, makeElement(id, spec));
  return {
    elements,
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, makeElement(id));
      return elements.get(id);
    }
  };
}

function runDemo(script, specs) {
  const document = makeDocument(specs);
  new Function("document", script)(document);
  return document;
}

const demoErrors = [];

function expectIncludes(document, id, text, label) {
  const actual = document.getElementById(id).textContent;
  if (!actual.includes(text)) demoErrors.push(`${label}: output does not include ${JSON.stringify(text)}`);
}

function testLesson1(script) {
  const document = runDemo(script, { runLoopBtn: {}, loopOut: {} });
  document.getElementById("runLoopBtn").dispatch("click");
  expectIncludes(document, "loopOut", "CommonJS entry module", "lesson 1");
  expectIncludes(document, "loopOut", "ES module entry module", "lesson 1");
  expectIncludes(document, "loopOut", "not guaranteed", "lesson 1");
}

function testLesson2(script) {
  const document = runDemo(script, {
    modFile: { value: "app.js" }, pkgType: { value: "module" }, modBtn: {}, modOut: {}
  });
  expectIncludes(document, "modOut", "MODE: ES module", "lesson 2 default");
  document.getElementById("modFile").value = "app.cjs";
  document.getElementById("modBtn").dispatch("click");
  expectIncludes(document, "modOut", "MODE: CommonJS", "lesson 2 cjs");
  document.getElementById("modFile").value = "app.ts";
  document.getElementById("pkgType").value = "none";
  document.getElementById("modBtn").dispatch("click");
  expectIncludes(document, "modOut", "Native TypeScript", "lesson 2 typescript");
  expectIncludes(document, "modOut", "does not type-check", "lesson 2 typescript");
}

function testLesson3(script) {
  const document = runDemo(script, {
    pathInput: { value: "../../.env" }, testPathBtn: {}, tryPrefixBtn: {}, pathOut: {}
  });
  expectIncludes(document, "pathOut", "BLOCKED", "lesson 3 default");
  document.getElementById("tryPrefixBtn").dispatch("click");
  expectIncludes(document, "pathOut", "ALLOWED (sibling directories can pass)", "lesson 3 sibling");
  expectIncludes(document, "pathOut", "BLOCKED (outside the upload root)", "lesson 3 sibling safe check");
  document.getElementById("pathInput").value = "avatars/ada.png";
  document.getElementById("testPathBtn").dispatch("click");
  expectIncludes(document, "pathOut", "ALLOWED (inside the upload root)", "lesson 3 normal file");
}

function testLesson4(script) {
  const document = runDemo(script, {
    fSize: { value: "250" }, fUsers: { value: "10" }, calcStreamBtn: {}, streamOut: {}
  });
  expectIncludes(document, "streamOut", "at least 2,500 MB", "lesson 4 default");
  expectIncludes(document, "streamOut", "about 5 MB in this model", "lesson 4 default stream");
  document.getElementById("fSize").value = "5000";
  document.getElementById("fUsers").value = "1";
  document.getElementById("calcStreamBtn").dispatch("click");
  expectIncludes(document, "streamOut", "at least 5,000 MB", "lesson 4 large file");
  expectIncludes(document, "streamOut", "about 0.5 MB in this model", "lesson 4 large file stream");
  expectIncludes(document, "streamOut", "illustrative model, not a measurement", "lesson 4 caveat");
}

function testLesson5(script) {
  const document = runDemo(script, { runAlsBtn: {}, alsOut: {} });
  document.getElementById("runAlsBtn").dispatch("click");
  expectIncludes(document, "alsOut", "req_A101", "lesson 5 immediate log");
  expectIncludes(document, "alsOut", "HTTP POST /orders entered", "lesson 5 first event");
}

function testLesson6(script) {
  const document = runDemo(script, { netCase: { value: "ok" }, netBtn: {}, netOut: {} });
  expectIncludes(document, "netOut", "200 OK", "lesson 6 ok");
  for (const [value, expected] of [
    ["big", "413 Payload Too Large"],
    ["slow", "408 Request Timeout"],
    ["term", "SIGTERM received"]
  ]) {
    document.getElementById("netCase").value = value;
    document.getElementById("netBtn").dispatch("click");
    expectIncludes(document, "netOut", expected, `lesson 6 ${value}`);
  }
}

function testLesson7(script) {
  const document = runDemo(script, { crySel: { value: "pw" }, cryBtn: {}, cryOut: {} });
  expectIncludes(document, "cryOut", "scrypt", "lesson 7 password");
  document.getElementById("crySel").value = "hook";
  document.getElementById("cryBtn").dispatch("click");
  expectIncludes(document, "cryOut", "createHmac", "lesson 7 webhook");
  document.getElementById("crySel").value = "perm";
  document.getElementById("cryBtn").dispatch("click");
  expectIncludes(document, "cryOut", "Permission Model", "lesson 7 permission");
  expectIncludes(document, "cryOut", "not a sandbox", "lesson 7 permission caveat");
}

function testLesson8(script) {
  const document = runDemo(script, { concSel: { value: "http" }, concBtn: {}, concOut: {} });
  expectIncludes(document, "concOut", "event loop", "lesson 8 http");
  for (const [value, expected] of [
    ["cpu", "worker pool"],
    ["ffmpeg", "spawn"],
    ["scale", "cluster"]
  ]) {
    document.getElementById("concSel").value = value;
    document.getElementById("concBtn").dispatch("click");
    expectIncludes(document, "concOut", expected, `lesson 8 ${value}`);
  }
}

function testLesson9(script) {
  const document = runDemo(script, {
    cWatch: { checked: true }, cEnv: { checked: true }, cPerm: { checked: false }, cTs: { checked: true }, cliOut: {}
  });
  expectIncludes(document, "cliOut", "$ node --watch --env-file=.env src/server.ts", "lesson 9 default command");
  document.getElementById("cPerm").checked = true;
  document.getElementById("cPerm").dispatch("change");
  expectIncludes(document, "cliOut", "--permission --allow-fs-read=. --allow-child-process src/server.ts", "lesson 9 permission plus watch");
  expectIncludes(document, "cliOut", "Watch mode starts the application in a child process", "lesson 9 caveat");
  document.getElementById("cWatch").checked = false;
  document.getElementById("cWatch").dispatch("change");
  expectIncludes(document, "cliOut", "--permission --allow-fs-read=. src/server.ts", "lesson 9 permission without watch");
  const withoutWatch = document.getElementById("cliOut").textContent;
  if (withoutWatch.includes("--allow-child-process")) demoErrors.push("lesson 9: child-process grant added when watch is off");
}

function testLesson10(script) {
  const document = runDemo(script, { diagSel: { value: "saw" }, diagBtn: {}, diagOut: {} });
  expectIncludes(document, "diagOut", "heap", "lesson 10 saw");
  for (const [value, expected] of [
    ["lag", "CPU profile"],
    ["warn", "MaxListenersExceededWarning"],
    ["rss", "arrayBuffers"]
  ]) {
    document.getElementById("diagSel").value = value;
    document.getElementById("diagBtn").dispatch("click");
    expectIncludes(document, "diagOut", expected, `lesson 10 ${value}`);
  }
}

const demoRunners = {
  "1. nodeRuntimeV8LibuvAndEventLoop.html": testLesson1,
  "2. modulesEsmCommonJsAndNativeTypeScript.html": testLesson2,
  "3. fileSystemPathAndOsModules.html": testLesson3,
  "4. buffersStreamsAndBackpressure.html": testLesson4,
  "5. eventsAsyncPatternsAndAsyncLocalStorage.html": testLesson5,
  "6. httpServerFetchAndNetworking.html": testLesson6,
  "7. cryptoSecurityAndPermissionModel.html": testLesson7,
  "8. childProcessesWorkerThreadsAndClustering.html": testLesson8,
  "9. builtInSqliteTestingAndDevTooling.html": testLesson9,
  "10. performanceMemoryLeaksDiagnosticsAndProduction.html": testLesson10
};

function checkIndex(file, html) {
  const errors = [];
  if (!/^<!DOCTYPE html>/i.test(html.trim())) errors.push("missing doctype");
  if (!/<html lang="en">/i.test(html)) errors.push("missing html lang");
  if (!/<meta name="viewport"/i.test(html)) errors.push("missing viewport meta");
  if (!/<link rel="stylesheet" href="\.\/01 â€” Core Lessons\/node-styles\.css"/.test(html)) errors.push("missing module stylesheet link");
  if (!/<a class="skip-link" href="#main">/.test(html)) errors.push("missing skip link");
  if (!/<main id="main"/.test(html)) errors.push("missing main#main");
  if ((html.match(/<h1>/g) || []).length !== 1) errors.push("expected exactly one h1");

  checkVoice(html, errors);
  checkLocalLinks(file, html, errors);

  const lessonLinks = [...html.matchAll(/href="01 â€” Core Lessons\/([^"]+\.html)"/g)].map((match) => match[1]);
  const unique = new Set(lessonLinks);
  if (unique.size !== 10) errors.push(`overview links ${unique.size} distinct lesson files, expected 10`);
  if (!html.includes('href="02 â€” Practice &amp; Challenges/interactive-node-challenges.html"')) errors.push("missing practice link");
  if (!html.includes("03 â€” Interview Prep/1. NodeInterviewBasic.js")) errors.push("missing basic interview bank reference");
  if (!html.includes("03 â€” Interview Prep/2. NodeInterviewAdvanced.js")) errors.push("missing advanced interview bank reference");
  if (!html.includes("04 â€” Runnable Node Labs/node-labs.test.mjs")) errors.push("missing runnable lab reference");

  return errors;
}

const args = process.argv.slice(2);
const checkLinks = args.includes("--links");
const explicit = args.filter((arg) => !arg.startsWith("--"));
const targets = explicit.length
  ? explicit.map((file) => resolve(file))
  : [resolve(moduleRoot, "index.html"), ...lessonFiles];

let failures = 0;

for (const file of targets) {
  const name = basename(file);
  const html = readFileSync(file, "utf8");
  const errors = [];
  errors.push(...checkTagBalance(html));

  if (name === "index.html") {
    errors.push(...checkIndex(file, html));
  } else {
    errors.push(...checkLessonStructure(file, html));
    const lessonEntry = lessons.find(([lessonName]) => lessonName === name);
    if (!lessonEntry) errors.push("unknown lesson file");
    else {
      for (const id of lessonEntry[1]) {
        if (!new RegExp(`id="${id}"`).test(html)) errors.push(`missing preserved id: ${id}`);
      }
    }
  }

  const compiled = compileInlineScripts(html);
  errors.push(...compiled.errors);

  const runner = demoRunners[name];
  if (runner) {
    if (!compiled.scripts[0]) errors.push("missing demonstration script");
    else {
      const before = demoErrors.length;
      runner(compiled.scripts[0]);
      const newErrors = demoErrors.slice(before);
      errors.push(...newErrors);
      demoErrors.length = before;
    }
  }

  if (errors.length) {
    failures += 1;
    console.log(`FAIL ${name}`);
    for (const error of errors) console.log(`  - ${error}`);
  } else {
    console.log(`PASS ${name}`);
  }
}

async function checkExternalLinks(filesToCheck) {
  const urls = new Set();
  for (const file of filesToCheck) {
    const html = readFileSync(file, "utf8");
    for (const match of html.matchAll(/<a\b[^>]*href="(https?:\/\/[^"]+)"/g)) {
      urls.add(match[1].replace(/&amp;/g, "&"));
    }
  }

  const list = [...urls].sort();
  const failed = [];

  async function check(url) {
    for (const method of ["HEAD", "GET"]) {
      try {
        const response = await fetch(url, {
          method,
          redirect: "follow",
          signal: AbortSignal.timeout(20000),
          headers: { "user-agent": "Mozilla/5.0 (compatible; curriculum-link-check/1.0)" }
        });
        if (method === "HEAD" && [400, 403, 404, 405, 501].includes(response.status)) continue;
        return { url, status: response.status, ok: response.status >= 200 && response.status < 400 };
      } catch (error) {
        if (method === "GET") return { url, status: "ERR", ok: false, error: error.name };
      }
    }
    return { url, status: "ERR", ok: false };
  }

  for (let index = 0; index < list.length; index += 6) {
    const batch = await Promise.all(list.slice(index, index + 6).map(check));
    for (const result of batch) {
      if (!result.ok) failed.push(result);
    }
  }

  console.log(`\nExternal references: ${list.length - failed.length}/${list.length} reachable`);
  for (const result of failed) console.log(`  UNREACHABLE ${result.status} ${result.url}`);
  return failed.length;
}

if (checkLinks) {
  failures += await checkExternalLinks(targets);
}

process.exit(failures ? 1 : 0);

