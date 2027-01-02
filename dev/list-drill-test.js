// Statistik, Listan <år>: Tillagda/Lästa/Borttagna open the books, with why (tillagd / kom ut). Run: node dev/list-drill-test.js
const {serve, open}=require("./lib");
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const init=()=>{ const Y=new Date().getFullYear(); const B=window.FAKE_DOCS.books_0.items;
    B.l1={kind:"bok", title:"Kom ut i år", author:"A A", pages:300, added:(Y-1)+"-05-01", release:Y+"-01-01"};
    B.l2={kind:"bok", title:"Tillagd i år", author:"B B", pages:300, added:Y+"-01-01"}; };
  const {browser,page,errs}=await open("beta/",{hash:"statistik", init, wait:3000});
  await page.locator('[data-act=listdrill][data-k=add]').first().click(); await page.waitForTimeout(400);
  const txt=await page.locator("#main").innerText();
  ok(/Kom ut i år\s*kom ut 1 jan \d{4} · tillagd 1 maj \d{4}/.test(txt), "kommande bok som kom ut: kom ut … · tillagd …");
  ok(/Tillagd i år\s*tillagd 1 jan/.test(txt), "vanlig: tillagd …");
  if(process.env.SHOT){ await page.waitForTimeout(2500); await page.locator(".card:has-text(\"Listan\")").first().screenshot({path:process.env.SHOT}).catch(()=>{}); }
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
