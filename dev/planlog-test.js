// Ta bort removes by title (not position), and every plan change is logged and shown under Mer. Run: node dev/planlog-test.js
const {serve, open}=require("./lib");
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const {browser,page,errs}=await open("beta/",{hash:"plan", wait:3000});
  const k=await page.evaluate(()=>{ const t=new Date(); return String(t.getFullYear()).slice(2)+String(t.getMonth()+1).padStart(2,"0"); });
  await page.locator(`[data-planmonth="${k}"]`).first().click(); await page.waitForTimeout(400);
  const btn=page.locator('.item:has-text("Circe") [data-planrm]'); ok(await btn.getAttribute("data-planrm")==="Circe", "Ta bort pekar på titeln");
  await btn.click(); await page.waitForTimeout(700);
  const pw=await page.evaluate(k=>(window.__writes||[]).filter(([p])=>/plans$/.test(p)).pop()[1].months[k].map(i=>i.title), k);
  ok(!pw.includes("Circe") && pw.length>=2, "bara Circe borttagen ("+pw.join(", ")+")");
  const lw=await page.evaluate(()=>(window.__writes||[]).filter(([p])=>/planLog$/.test(p)).pop());
  ok(lw && lw[1].list.some(r=>r.title==="Circe" && r.from===k && r.to===""), "loggen: Circe borttagen");
  await page.evaluate(()=>{ location.hash="#mer"; }); await page.waitForTimeout(500);
  await page.locator("[data-act=planlog]").click(); await page.waitForTimeout(200);
  ok(/Circe[\s\S]*→ borttagen/.test(await page.locator("#main").innerText()), "Mer visar Planloggen");
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
