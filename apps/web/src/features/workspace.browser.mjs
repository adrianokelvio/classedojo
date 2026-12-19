import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('http://localhost:5173/?qa=family-context#/FAM-001');
 await page.getByRole('button',{name:'Encontre uma tela'}).click();
 await page.getByRole('textbox',{name:'Buscar telas'}).fill('SEG-007');
 await page.locator('.explorer-results button').first().click();
 await page.locator('.page-footer button span').filter({hasText:'SEG-007'}).waitFor();
 assert.equal(await page.getByRole('heading',{name:'Seu vínculo com a Lia'}).count(),1,'Shared permissions route preserves the family context');
 assert.equal(await page.locator('.my-access').getByText('Ana Martins',{exact:true}).count(),1);
 assert.equal(await page.getByText('Rafael Lima',{exact:true}).count(),0,'Other guardians are not listed');
 await page.goto('http://localhost:5173/?qa=child-gate#/ALU-008');
 assert.equal(await page.getByRole('link',{name:'Faturamento',exact:true}).count(),0);
 await page.evaluate(()=>{location.hash='/PAG-004'});
 await page.getByRole('heading',{name:'Você está saindo da área da criança'}).waitFor();
 await page.getByRole('button',{name:'Cancelar',exact:true}).click();
 assert.equal(await page.locator('.page-footer button span').innerText(),'ALU-008');
 await page.goto('http://localhost:5173/?qa=credentials#/ACC-003');
 await page.getByLabel('Email de exemplo',{exact:true}).fill('ana@example.com');
 await page.getByLabel('Senha fictícia',{exact:true}).fill('FakePasswordQA927');
 await page.getByRole('button',{name:'Continuar',exact:true}).click();
 assert.equal(await page.evaluate(()=>JSON.stringify(localStorage).includes('FakePasswordQA927')),false);
 for(const width of [390,768,1440]){
  await page.goto(`http://localhost:5173/?qa=viewport-${width}#/ESC-001`);
  await page.setViewportSize({width,height:1000});await page.getByRole('heading',{name:'Bom dia, Renata ☀️'}).waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`No horizontal overflow at ${width}`);
 }
 assert.deepEqual(errors,[]);
 console.log('Browser checks passed: family context, own guardian scope, child gate, credential disposal, responsive layout.');
} finally {await browser.close()}
