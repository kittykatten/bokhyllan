// "Läsa om" and the list this year: old marks count from 1 Jan (no growth), a mark made this year counts as added.
// Run: node dev/reread-list-test.js
const {serve, open}=require("./lib");
const none=()=>{};
const old=()=>{ const B=window.FAKE_DOCS.books_0.items;
  for(let i=0;i<5;i++) B["rr"+i]={kind:"bok", title:"Omläsning "+i, author:"A A", pages:300, added:"2014-01-01", reads:[{read:"2015-06-01"}], read:"", reread:true}; };
const plusNew=()=>{ const B=window.FAKE_DOCS.books_0.items;
  for(let i=0;i<5;i++) B["rr"+i]={kind:"bok", title:"Omläsning "+i, author:"A A", pages:300, added:"2014-01-01", reads:[{read:"2015-06-01"}], read:"", reread:true};
  const d=new Date(); const t=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  B.rrNew={kind:"bok", title:"Nyss markerad", author:"B B", pages:300, added:"2014-01-01", reads:[{read:"2016-06-01"}], read:"", reread:true, rereadSet:t}; };
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const count=async(page)=>{ const t=await page.locator("#main").innerText(); const m=t.match(/På listan\s*(\d+)\s*→\s*(\d+)/); return m?[+m[1],+m[2]]:[0,0]; };
  const run=async(init)=>{ const r=await open("beta/",{hash:"statistik", init, wait:3000}); return r; };
  let r=await run(none); const c0=await count(r.page); await r.browser.close();
  r=await run(old); let c=await count(r.page); const d1=[c[0]-c0[0], c[1]-c0[1]];
  ok(d1[0]===5 && d1[1]===5, "gamla läsa om-markeringar räknas både vid nyår och nu: listan växer inte ("+d1+")");
  ok(r.errs.length===0, "inga fel"+(r.errs.length?": "+r.errs.join(" | "):"")); await r.browser.close();
  r=await run(plusNew); c=await count(r.page); const d2=[c[0]-c0[0], c[1]-c0[1]];
  ok(d2[0]===5 && d2[1]===6, "läsa om markerad i år: +1 ("+d2+")");
  await r.page.locator('[data-act=listdrill][data-k=add]').first().click(); await r.page.waitForTimeout(400);
  ok(/Nyss markerad\s*läsa om, markerad/.test(await r.page.locator("#main").innerText()), "syns under Tillagda som läsa om");
  ok(r.errs.length===0, "inga fel"+(r.errs.length?": "+r.errs.join(" | "):"")); await r.browser.close();
  if(srv) srv.kill(); process.exit(bad?1:0); })();
