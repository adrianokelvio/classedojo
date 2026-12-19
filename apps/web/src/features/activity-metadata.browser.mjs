import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();await page.goto('http://localhost:5173/?review=activity-metadata#/PRO-015');
 await page.getByRole('button',{name:'Criar atividade'}).click();
 await page.getByLabel('Nome da atividade').fill('Texto e data escolhidos');
 await page.getByLabel('O que vamos descobrir?').fill('Uma proposta de escrita com data própria.');
 await page.getByLabel('Como a criança pode responder?').selectOption('Texto');
 await page.getByLabel('Data combinada').fill('2026-11-05');
 await page.getByRole('button',{name:'Compartilhar atividade',exact:true}).click();
 const card=page.locator('.activity-card').filter({hasText:'Texto e data escolhidos'});
 assert.equal(await card.getByText('Texto',{exact:true}).count(),1,'Activity must retain selected format');
 assert.equal(await card.locator('.activity-due').innerText(),'05/11/2026','Activity must retain selected due date');
 console.log('Activity metadata regression passed: chosen format and date are retained.');
}finally{await browser.close()}
