import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage();await page.goto('http://localhost:5173/?review=storage#/PRO-006');
 await page.evaluate(()=>{localStorage.setItem('classoss-web-demo-v1',JSON.stringify({students:[null],attendance:{lia:'unknown'},posts:[null],messages:[null],activities:[null],records:{'ESC-001':[null]},coins:{broken:true},xp:['broken']}))});
 await page.reload();await page.waitForTimeout(100);
 assert.equal(await page.getByRole('heading',{name:'Vamos fazer a chamada?'}).count(),1,'Corrupt local payload falls back to a valid demo instead of crashing');
 console.log('Storage recovery regression passed.');
}finally{await browser.close()}
