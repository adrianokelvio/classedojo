import {chromium} from '@playwright/test';import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const world=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('classoss-fictional-demo-v1')).data.childWorld);
 const route=async id=>{await page.goto(`http://localhost:8081/${id}`);await page.waitForFunction(()=>document.body.innerText.length>80)};
 for(const [species,name,animal] of [['ossi','Ossi','Ossi'],['capybara','Capi','Capivara'],['rabbit','Lumi','Coelho'],['jaguar','Tuca','Onça']]){
  await route('ALU-031');await page.getByRole('radio',{name:`${name}, ${animal}`,exact:true}).click();await page.getByRole('button',{name:`Continuar com ${name} →`,exact:true}).click();await page.getByRole('textbox',{name:'Nome do meu companheiro · opcional'}).fill('');await page.getByRole('button',{name:/Confirmar meu companheiro/}).click();
  await page.waitForFunction(({species,name})=>{const value=JSON.parse(localStorage.getItem('classoss-fictional-demo-v1')).data.childWorld;return value.pet.species===species&&value.pet.nickname===name},{species,name});
  await route('ALU-024');for(const hat of ['Explorador','Folhinha','Flores','Gorrinho','Sem chapéu']){await page.getByRole('radio',{name:hat,exact:true}).click();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${species}/${hat}`)}await page.getByRole('button',{name:/Confirmar meu jeito/}).click();assert.equal((await world()).pet.hat,'none');
 }
 await route('ALU-024');await page.getByRole('radio',{name:'Explorador',exact:true}).click();await page.getByRole('tab',{name:/Meu dia/}).click();await page.getByText('Como quer deixar sua escolha?',{exact:true}).waitFor();await page.getByRole('button',{name:'Continuar escolhendo',exact:true}).click();assert.match(page.url(),/ALU-024$/);await page.getByRole('button',{name:/Confirmar meu jeito/}).click();
 await route('ALU-024');await page.getByRole('button',{name:'Retirar os detalhes',exact:true}).click();await page.getByRole('button',{name:/Confirmar meu jeito/}).click();assert.equal((await world()).pet.hat,'none');assert.equal((await world()).pet.accessory,'none');
 await route('ALU-025');await page.getByRole('radio',{name:/Almofada macia/}).click();await page.getByRole('button',{name:/Guardar meu cantinho/}).click();await page.waitForFunction(()=>JSON.parse(localStorage.getItem('classoss-fictional-demo-v1')).data.childWorld.room.object==='cushion');await page.reload();assert.equal((await world()).room.object,'cushion');
 assert.deepEqual(errors,[]);console.log('All-pets QA passed: four species/default nicknames, five hats each, preview leave guard, removal confirmation, cushion room persisted.');
}finally{await browser.close()}
