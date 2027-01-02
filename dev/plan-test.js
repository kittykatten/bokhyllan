// Plan vs what happened: a month that is over, with a book read on time, one read later, one not read and one read unplanned.
// Run: node dev/plan-test.js
const {serve, open}=require("./lib");
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const {browser,page,errs}=await open("beta/",{hash:"plan", init:()=>{ const t=new Date(); const p=new Date(t.getFullYear(), t.getMonth()-1, 10); const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
      const prev=String(p.getFullYear()).slice(2)+String(p.getMonth()+1).padStart(2,"0"); window.__prev=prev; const B=window.FAKE_DOCS.books_0.items;
      B.p1={kind:"bok", title:"Läst i tid", author:"A A", pages:200, started:iso(p), read:iso(p), added:"2024-01-01"};
      B.p2={kind:"bok", title:"Läst senare", author:"B B", pages:200, started:iso(t), read:iso(t), added:"2024-01-01"};
      B.p3={kind:"bok", title:"Inte hunnen", author:"C C", pages:200, added:"2024-01-01"};
      B.p4={kind:"bok", title:"Oplanerad", author:"D D", pages:200, read:iso(new Date(p.getFullYear(), p.getMonth(), 20)), added:"2024-01-01"};
      window.FAKE_DOCS.plans.months[prev]=[{title:"Läst i tid"},{title:"Läst senare"},{title:"Inte hunnen"}]; } });
  const prev=await page.evaluate(()=>window.__prev); const now=(()=>{ const t=new Date(); return String(t.getFullYear()).slice(2)+String(t.getMonth()+1).padStart(2,"0"); })();
  if(await page.locator(`[data-planmonth="${prev}"]`).count()===0){ await page.locator("[data-py]").first().click(); await page.waitForTimeout(300); }   // January: last month is in last year
  await page.locator(`[data-planmonth="${prev}"]`).first().click(); await page.waitForTimeout(500);
  let txt=await page.locator("#main").innerText();
  ok(/Läst i tid[\s\S]*Läst \d/.test(txt), "läst i rätt månad visas som Läst <datum>");
  ok(/Läst senare \(/.test(txt), "läst senare visas som Läst senare (<datum>)");
  ok(/Inte läst/.test(txt), "oläst visas som Inte läst");
  ok(/Läst utan att vara planerat[\s\S]*Oplanerad/.test(txt), "oplanerad läsning listas");
  ok(/\n1\nlästa i /.test(txt), "räknar 1 läst i månaden: "+(txt.match(/\d+\nlästa i \S+/)||[""])[0].replace("\n"," "));
  await page.locator("[data-act=planmoveall]").click(); await page.waitForTimeout(800);
  const w=await page.evaluate(()=>(window.__writes||[]).filter(([p])=>/plans$/.test(p)).pop()[1]);
  ok(w.months[prev].length===2 && w.months[prev].every(i=>i.title!=="Inte hunnen"), "Inte hunnen flyttad ut ur förra månaden");
  ok((w.months[now]||[]).some(i=>i.title==="Inte hunnen" && (i.from||[]).includes(prev)), "Inte hunnen ligger i denna månad med från");
  ok(((w.past||{})[prev]||[]).some(x=>x.title==="Inte hunnen" && x.to===now), "förra månaden minns flytten");
  txt=await page.locator("#main").innerText(); ok(/Planerat, men flyttat[\s\S]*Inte hunnen[\s\S]*flyttad till/.test(txt), "förra månaden visar Planerat, men flyttat");
  ok(/\n3\nböcker planerade/.test(txt), "förra månaden räknar fortfarande 3 planerade");
  await page.locator(`[data-plan="${now}"]`).first().click(); await page.waitForTimeout(500); txt=await page.locator("#main").innerText();
  ok(/Inte hunnen[\s\S]*från /.test(txt), "denna månad visar från <månad>");
  await page.locator(`[data-plan="${prev}"]`).first().click(); await page.waitForTimeout(400); if(process.env.SHOT) await page.screenshot({path:process.env.SHOT, fullPage:true});
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
