import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto('http://localhost:5173/?final=message#/PRO-022');
 const message='m'.repeat(3000);
 await page.getByRole('textbox',{name:'Mensagem',exact:true}).fill(message);
 await page.getByRole('button',{name:'Enviar mensagem',exact:true}).click();
 assert.equal((await page.locator('.chat-bubble.outgoing p').last().innerText()).length,3000,'All accepted characters are visible immediately');
 await page.reload();
 await page.locator('.chat-bubble.outgoing p').last().waitFor();
 assert.equal((await page.locator('.chat-bubble.outgoing p').last().innerText()).length,3000,'All accepted characters survive reload');
 await page.goto('http://localhost:5173/?final=layout#/PRO-002');
 await page.getByRole('heading',{name:'Olá, Marina 🌿'}).waitFor();
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390,'Teacher home stays within the 390px viewport');
 console.log('Final regressions passed: 3000 message characters retained immediately and after reload; teacher home has no 390px overflow.');
} finally {await browser.close()}
