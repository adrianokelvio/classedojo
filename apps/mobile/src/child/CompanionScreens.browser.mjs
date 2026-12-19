import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
const key='classoss-fictional-demo-v1';
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on('pageerror',error=>errors.push(error.message));
 const world=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)).data.childWorld,key);
 const route=async id=>{await page.goto(`http://localhost:8081/${id}`);await page.waitForFunction(()=>document.body.innerText.length>80)};
 await route('ALU-031');await page.waitForFunction(key=>!!localStorage.getItem(key),key);
 await page.evaluate(key=>{const data=JSON.parse(localStorage.getItem(key));data.data.childWorld.creations=[{id:'kept-art',title:'Minha primeira ideia',kind:'text',payload:'Uma história para guardar.',createdAt:'2026-10-18T12:00:00.000Z',activityId:null}];localStorage.setItem(key,JSON.stringify(data))},key);await page.reload();
 await page.getByRole('radio',{name:'Lumi, Coelho',exact:true}).click();await page.getByRole('button',{name:'Continuar com Lumi →',exact:true}).click();
 await page.getByRole('textbox',{name:'Nome do meu companheiro · opcional'}).fill('Lua');await page.getByRole('button',{name:/Confirmar meu companheiro/}).click();
 await page.getByText('Um cantinho para Lua.',{exact:true}).waitFor();await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).data.childWorld.pet.nickname==='Lua',key);
 assert.equal((await world()).pet.species,'rabbit');assert.equal((await world()).creations[0].id,'kept-art');console.log('pet and gallery OK');
 await route('ALU-024');await page.getByRole('radio',{name:'Explorador',exact:true}).click();await page.getByRole('button',{name:'Cancelar prévia',exact:true}).click();assert.equal((await world()).pet.hat,'none');
 await route('ALU-024');await page.getByRole('radio',{name:'Folhinha',exact:true}).click();await page.getByRole('tab',{name:/Acessórios/}).click();await page.getByRole('radio',{name:'Estrela de tecido',exact:true}).click();await page.getByRole('button',{name:/Confirmar meu jeito/}).click();
 await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).data.childWorld.pet.hat==='leaf',key);await page.reload();assert.equal((await world()).pet.hat,'leaf');assert.equal((await world()).pet.accessory,'star');console.log('cosmetics confirm/cancel/reload OK');
 await route('ALU-024');await page.getByRole('button',{name:'Retirar os detalhes',exact:true}).click();await page.getByRole('button',{name:'Cancelar prévia',exact:true}).click();assert.equal((await world()).pet.hat,'leaf');
 await route('ALU-025');await page.getByRole('radio',{name:/Cantinho do sol/}).click();await page.getByRole('button',{name:'Cancelar prévia',exact:true}).click();assert.equal((await world()).room.theme,'mint');
 await route('ALU-025');await page.getByRole('radio',{name:/Sombra das folhas/}).click();await page.getByRole('radio',{name:/Livros de ideias/}).click();await page.getByRole('button',{name:/Guardar meu cantinho/}).click();await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).data.childWorld.room.theme==='forest',key);assert.equal((await world()).room.object,'books');console.log('room confirm/cancel OK');
 await route('ALU-037');await page.getByRole('radio',{name:/Curioso/}).click();await page.getByRole('button',{name:'Guardar meu momento',exact:true}).click();await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).data.childWorld.mood==='curious',key);
 for(const id of ['ALU-023','ALU-024','ALU-025','ALU-026','ALU-031','ALU-032','ALU-037','ALU-038','ALU-039','ALU-040']){await route(id);for(const width of [360,390]){await page.setViewportSize({width,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`No overflow ${id} ${width}`)}}
 assert.deepEqual(errors,[]);console.log('Companion UI passed: pet/nickname confirmation, gallery preserved, cancel/save cosmetics, reload, room cancel/save, mood, ten routes at 360/390px.');
 await route('ALU-024');await page.getByRole('radio',{name:'Explorador',exact:true}).click();await page.screenshot({path:'/tmp/classoss-pet-closet.png',fullPage:true});
}finally{await browser.close()}
