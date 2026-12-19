import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();await page.goto('http://localhost:5173/?review=chat#/PRO-022');
 assert.equal(await page.locator('.chat-top strong').innerText(),'Ana Martins','Teacher conversation starts with the guardian counterpart');
 await page.getByRole('button',{name:/Rafael Lima/}).click();
 assert.match(await page.locator('.chat-top small').innerText(),/Noah Lima/,'Selected guardian uses the right child context');
 await page.getByRole('textbox',{name:'Mensagem',exact:true}).fill('Descoberta do Noah');
 await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 assert.equal(await page.getByText('Descoberta do Noah',{exact:true}).count(),1);
 await page.getByRole('button',{name:/Ana Martins/}).click();
 assert.equal(await page.getByText('Descoberta do Noah',{exact:true}).count(),0);
 console.log('Chat regression passed: counterpart, child context and isolated local thread.');
}finally{await browser.close()}
