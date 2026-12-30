// Semester and moves: between a month and a trip in that month nothing is noted; other moves out of a started trip are.
// Run: node dev/trip-move-test.js
const {serve, open}=require("./lib");
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const init=()=>{ const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); const t=new Date(); const add=n=>{ const d=new Date(t); d.setDate(d.getDate()+n); return iso(d); };
    const ym=d=>String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0"); const now=ym(t), far=ym(new Date(t.getFullYear(), t.getMonth()+4, 1));
    window.__now=now; window.__far=far; const B=window.FAKE_DOCS.books_0.items;
    for(const [id,title] of [["m1","Från månaden"],["x1","Till långt bort"],["x2","Tillbaka till månaden"],["x3","Borttagen"]]) B[id]={kind:"bok", title, author:"A A", pages:300, added:"2024-01-01"};
    window.FAKE_DOCS.plans.months[now]=[...(window.FAKE_DOCS.plans.months[now]||[]), {title:"Från månaden"}];
    window.FAKE_DOCS.trips={list:[{id:"tnow", name:"Semester", from:add(-3), to:add(10), items:[{title:"Till långt bort"},{title:"Tillbaka till månaden"},{title:"Borttagen"}]}]}; };
  const {browser,page,errs}=await open("beta/",{hash:"plan", init, wait:3000});
  const now=await page.evaluate(()=>window.__now), far=await page.evaluate(()=>window.__far);
  const last=re=>page.evaluate(r=>(window.__writes||[]).filter(([p])=>new RegExp(r).test(p)).pop(), re.source).then(w=>w&&w[1]);
  const setPlan=async(id,v)=>{ await page.locator(`[data-book=${id}]`).first().click(); await page.waitForTimeout(300); await page.selectOption("#e_plan", v); await page.locator('[data-act="save"]').click(); await page.waitForTimeout(600); };
  await page.locator("#trip-tnow").first().click(); await page.waitForTimeout(400);
  // month -> trip in that month
  await page.fill("#planQ","Från månaden"); await page.waitForTimeout(400); await page.locator("[data-planadd=m1]").click(); await page.waitForTimeout(600);
  let p=await last(/plans$/), t=await last(/trips$/);
  ok(!((p.past||{})[now]||[]).some(x=>x.title==="Från månaden"), "månad → semester i samma månad: månaden noterar inget");
  ok(t.list[0].items.some(i=>i.title==="Från månaden" && !i.from), "och semestern visar inget från");
  // trip -> month the trip lies in
  await setPlan("x2", "t:tnow"===null?"":now);
  p=await last(/plans$/); t=await last(/trips$/);
  ok(!(t.list[0].past||[]).some(x=>x.title==="Tillbaka till månaden"), "semester → månad den ligger i: semestern noterar inget");
  ok((p.months[now]||[]).some(i=>i.title==="Tillbaka till månaden" && !i.from), "och månaden visar inget från");
  // trip -> month far away
  await setPlan("x1", far);
  p=await last(/plans$/); t=await last(/trips$/);
  ok((t.list[0].past||[]).some(x=>x.title==="Till långt bort" && x.to===far), "semester → månad långt bort: semestern minns flytten");
  ok((p.months[far]||[]).some(i=>i.title==="Till långt bort" && (i.from||[]).includes("t:tnow")), "och månaden får från semestern");
  // removed from a started trip
  const rm=page.locator('.item:has-text("Borttagen") [data-act=triprm]'); await rm.click(); await page.waitForTimeout(500);
  t=await last(/trips$/); ok((t.list[0].past||[]).some(x=>x.title==="Borttagen" && x.to===""), "borttagen ur pågående semester minns");
  const txt=await page.locator("#main").innerText();
  ok(/Planerat, men flyttat[\s\S]*Till långt bort[\s\S]*flyttad till/.test(txt) && /Borttagen[\s\S]*borttagen ur planen/.test(txt), "semestervyn visar Planerat, men flyttat");
  ok(/\n3\nböcker planerade/.test(txt), "semestern räknar flyttade och borttagna som planerade, inte den som gick till sin månad (3)");
  await page.locator("[data-act=planback]").click(); await page.waitForTimeout(300);
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
