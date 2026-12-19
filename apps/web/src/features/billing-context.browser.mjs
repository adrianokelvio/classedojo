import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();await page.goto('http://localhost:5173/?review=billing-context#/FAM-001');
 await page.evaluate(()=>{location.hash='/PAG-001'});await page.locator('.page-footer button span').filter({hasText:'PAG-001'}).waitFor();
 assert.equal(await page.getByRole('heading',{name:'Seu acesso escolar continua incluído'}).count(),1,'Family institutional view is informational only');
 assert.equal(await page.getByRole('button',{name:'Simular contratação escolar',exact:true}).count(),0);
 await page.evaluate(()=>{location.hash='/PAG-008'});await page.locator('.page-footer button span').filter({hasText:'PAG-008'}).waitFor();
 await page.getByRole('button',{name:'Simular compra familiar',exact:true}).click();await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 let saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('classoss-web-demo-v1')));
 assert.equal(saved.familySubscription,'active');assert.equal(saved.schoolSubscription,'active');
 await page.evaluate(()=>{location.hash='/PAG-013'});await page.locator('.page-footer button span').filter({hasText:'PAG-013'}).waitFor();
 await page.getByRole('button',{name:'Cancelar extras familiares',exact:true}).click();await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('classoss-web-demo-v1')));
 assert.equal(saved.familySubscription,'canceled');assert.equal(saved.schoolSubscription,'active','Canceling family extras does not change school access');
 await page.evaluate(()=>{location.hash='/FAM-001'});await page.getByRole('heading',{name:'Olá, Ana 💛'}).waitFor();
 assert.equal(await page.locator('.post-card').count()>0,true,'School feed stays available after family cancellation');
 await page.evaluate(()=>{location.hash='/PAG-014'});await page.locator('.page-footer button span').filter({hasText:'PAG-014'}).waitFor();
 assert.equal(await page.getByRole('heading',{name:'Uma área da operação Classoss'}).count(),1);
 console.log('Billing context regressions passed: family information only, separate purchase/cancellation, school access retained, platform reconciliation restricted.');
}finally{await browser.close()}
