import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 await page.goto('http://localhost:5173/?review=skip-link#/ALU-008');
 await page.getByRole('heading',{name:'Oi, Lia! Vamos descobrir? 🌈'}).waitFor();
 await page.locator('.skip-link').focus();
 await page.keyboard.press('Enter');
 await page.waitForTimeout(50);
 assert.equal(await page.locator('.page-footer button span').innerText(),'ALU-008','Skip link must not change the child route');
 assert.equal(await page.getByRole('link',{name:'Faturamento',exact:true}).count(),0);
 await page.evaluate(()=>{location.hash='unrecognized-anchor'});
 await page.waitForTimeout(50);
 assert.equal(await page.locator('.page-footer button span').innerText(),'ALU-008','Unknown anchors must preserve the child mode');
 await page.goto('http://localhost:5173/?review=rsvp#/FAM-005');
 await page.locator('.notice-list .panel').filter({hasText:'Uma história para cada descoberta'}).getByRole('button',{name:'Li e estou ciente'}).click();
 await page.goto('http://localhost:5173/?review=rsvp-home#/FAM-001');
 const participate=page.getByRole('button',{name:'Confirmar participação',exact:true});
 assert.equal(await participate.count(),1,'Reading a notice must not RSVP to the event');
 assert.equal(await participate.isEnabled(),true);
 await participate.click();
 await page.getByRole('button',{name:'Presença confirmada',exact:true}).waitFor();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('classoss-web-demo-v1')));
 assert.equal(saved.readNoticeIds.includes('leitura'),true);
 assert.equal(saved.eventResponses['leitura'],'yes','RSVP has its dedicated event response');
 console.log('Review regressions passed: child skip-link/unknown hash and separate reading/RSVP.');
} finally {await browser.close()}
