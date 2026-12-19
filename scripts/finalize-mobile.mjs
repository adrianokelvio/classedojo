import {readFile,writeFile} from 'node:fs/promises';
const file=new URL('../apps/mobile/dist/index.html',import.meta.url);
const html=await readFile(file,'utf8');
await writeFile(file,html.replace('<html lang="en">','<html lang="pt-BR">')
 .replace('You need to enable JavaScript to run this app.','Ative o JavaScript para abrir o Classoss.')
 .replace('href="/favicon.ico"','href="/mobile/favicon.ico"'));
