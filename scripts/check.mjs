import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
const root=process.cwd(); const errors=[];
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){if(e.name==='.git'||e.name==='node_modules')continue;const p=path.join(dir,e.name);e.isDirectory()?out.push(...await walk(p)):out.push(p)}return out}
const files=await walk(root);
for(const file of files.filter(f=>f.endsWith('.js'))){try{execFileSync(process.execPath,['--check',file],{stdio:'pipe'})}catch{errors.push(`JavaScript syntax: ${path.relative(root,file)}`)}}
const html=await readFile(path.join(root,'index.html'),'utf8');
for(const needle of ['<html lang=','<title>','name="viewport"','<main','<noscript>'])if(!html.includes(needle))errors.push(`index.html is missing ${needle}`);
const refs=[...html.matchAll(/(?:href|src)="([^"#]+)"/g)].map(m=>m[1]).filter(x=>!/^(https?:|mailto:)/.test(x));
for(const ref of refs)if(!existsSync(path.join(root,ref)))errors.push(`Missing local reference: ${ref}`);
for(const file of files.filter(f=>/\.(?:html|css|js)$/.test(f))){const text=await readFile(file,'utf8');for(const m of text.matchAll(/url\(([^)]+)\)/g)){const ref=m[1].replace(/['"]/g,'');if(/^(https?:|data:)/.test(ref))continue;const target=path.resolve(path.dirname(file),ref);if(!existsSync(target))errors.push(`Missing CSS asset ${ref} in ${path.relative(root,file)}`)}}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`Quality checks passed for ${files.length} files.`);
