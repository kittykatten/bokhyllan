// Statistik: click romaner / noveller / sidor to see the books read, in the order you read them. Run: node dev/stats-list-test.js
const {serve, open}=require("./lib");
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const {browser,page,errs}=await open("beta/",{hash:"statistik", wait:3000});
  await page.locator('[data-drill="read|roman"]').first().click(); await page.waitForTimeout(400);
  let txt=await page.locator("#drill").innerText().catch(()=>"");
  const dates=[...txt.matchAll(/\n\d+\. [^\n]+\n[^\n]*\n(\d+ \w+ \d{4})/g)].map(m=>m[1]);
  ok(/Romaner lästa \d{4}/.test(txt) && /\d+ böcker/.test(txt), "romaner: rubrik och antal");
  ok(/1\. /.test(txt) && !/Novell/i.test(txt.split("\n")[0]), "numrerad lista");
  const n=+(txt.match(/(\d+) böcker/)||[])[1]; const tile=await page.locator('[data-drill="read|roman"] .v').first().innerText();
  ok(n===+tile.replace(/\s/g,""), "antalet stämmer med rutan ("+n+" / "+tile+")");
  if(process.env.SHOT) await page.locator("#drill").screenshot({path:process.env.SHOT});
  await page.locator('[data-drill="read|novell"]').first().click(); await page.waitForTimeout(400);
  txt=await page.locator("#drill").innerText().catch(()=>""); ok(/Noveller lästa/.test(txt), "noveller");
  await page.locator('[data-drill="read|alla"]').first().click(); await page.waitForTimeout(400);
  txt=await page.locator("#drill").innerText().catch(()=>""); ok(/Böcker lästa/.test(txt), "sidor-rutan visar alla böcker");
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
