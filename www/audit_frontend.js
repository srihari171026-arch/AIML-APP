const fs = require('fs');
const path = require('path');
const root = path.join(__dirname);
const files = fs.readdirSync(root).filter(f => f.endsWith('.html'));
const sharedJs = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const funcDef = /function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(|(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(?:async\s+)?(?:function\b|\()/g;
const handlerAttr = /\b(?:onclick|onsubmit|oninput|onchange|onkeydown|onkeyup|onkeypress|onfocus|onblur)\s*=\s*(['"])(.*?)\1/gi;
const idRefs = [/getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)/g, /querySelector\(\s*['\"]#([^'\"]+)['\"]\s*\)/g, /querySelectorAll\(\s*['\"]#([^'\"]+)['\"]\s*\)/g];
const ignore = new Set(['javascript','void','function','return','this','event','true','false','null','undefined','window','document','localStorage','sessionStorage','JSON','parse','stringify','console','alert','prompt','confirm','location','history','setTimeout','setInterval','clearTimeout','clearInterval','classList','querySelector','querySelectorAll','getElementById','getElementsByClassName','getElementsByTagName','matches','closest','children','appendChild','removeEventListener','length','style','className','dataset','parentNode','value','textContent','innerText','innerHTML','href','src','toString','toLowerCase','toUpperCase','split','replace','trim','log','error','warn','find','map','filter','forEach','includes','startsWith','endsWith']);

function extractDefs(js) {
  const defs = new Set();
  let m;
  while ((m = funcDef.exec(js))) {
    const name = m[1] || m[2];
    if (name) defs.add(name);
  }
  return defs;
}

function extractIds(html) {
  const ids = new Set();
  const regex = /id\s*=\s*['\"]([^'\"]+)['\"]/g;
  let m;
  while ((m = regex.exec(html))) ids.add(m[1]);
  return ids;
}

function extractHandlerFunctions(value) {
  const names = new Set();
  let i = 0;
  let inString = false;
  let stringChar = null;
  let prevNonSpace = null;

  while (i < value.length) {
    const ch = value[i];
    if (inString) {
      if (ch === stringChar) {
        inString = false;
        stringChar = null;
      } else if (ch === '\\') {
        i += 1; // skip escaped char inside string
      }
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'") {
      inString = true;
      stringChar = ch;
      i += 1;
      continue;
    }

    if (/[A-Za-z_$]/.test(ch)) {
      let start = i;
      i += 1;
      while (i < value.length && /[A-Za-z0-9_$]/.test(value[i])) {
        i += 1;
      }
      const name = value.slice(start, i);
      let j = i;
      while (j < value.length && /\s/.test(value[j])) j += 1;
      if (value[j] === '(') {
        const prevChar = prevNonSpace;
        if (prevChar !== '.' && !ignore.has(name)) {
          names.add(name);
        }
      }
      prevNonSpace = name[name.length - 1];
      continue;
    }

    if (!/\s/.test(ch)) {
      prevNonSpace = ch;
    }
    i += 1;
  }
  return names;
}

function extractIdRefs(script) {
  const ids = new Set();
  for (const regex of idRefs) {
    let m;
    while ((m = regex.exec(script))) {
      ids.add(m[1]);
    }
  }
  return ids;
}

const sharedDefs = extractDefs(sharedJs);
for (const file of files) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const ids = extractIds(html);
  const inlineScripts = [];
  const scriptBlock = /<script[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = scriptBlock.exec(html))) {
    inlineScripts.push(m[1]);
  }
  const pageDefs = new Set();
  const inlineCode = inlineScripts.join('\n');
  extractDefs(inlineCode).forEach(n => pageDefs.add(n));
  const allDefs = new Set([...sharedDefs, ...pageDefs]);

  const missingFuncs = new Set();
  const handlerRegex = new RegExp('\\b(?:onclick|onsubmit|oninput|onchange|onkeydown|onkeyup|onkeypress|onfocus|onblur)\\s*=\\s*(["\'])(.*?)\\1','gi');
  let hm;
  while ((hm = handlerRegex.exec(html))) {
    const expr = hm[2];
    extractHandlerFunctions(expr).forEach(fn => {
      if (!allDefs.has(fn)) missingFuncs.add(fn);
    });
  }

  const scriptIdRefs = extractIdRefs(inlineCode);
  const missingIds = new Set();
  scriptIdRefs.forEach(id => {
    if (!ids.has(id)) missingIds.add(id);
  });

  let status = 'OK';
  if (missingFuncs.size || missingIds.size) {
    status = 'ISSUES';
  }
  console.log(`=== ${file} ===`);
  console.log(`  ids=${ids.size}, inlineDefs=${pageDefs.size}, sharedDefs=${sharedDefs.size}`);
  if (missingFuncs.size) console.log(`  missing functions: ${[...missingFuncs].join(', ')}`);
  if (missingIds.size) console.log(`  missing IDs referenced: ${[...missingIds].join(', ')}`);
  if (status === 'OK') console.log('  status: OK');
}
