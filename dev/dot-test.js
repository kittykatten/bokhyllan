// Year view: a planned book read another month gets a green ring, not the grey "not read" dot. Run: node dev/dot-test.js
const {serve, open}=require("./lib");
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const init=()=>{ const t=new Date(); const p=new Date(t.getFullYear(), t.getMonth()-1, 28); const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
    const k=String(t.getFullYear()).slice(2)+String(t.getMonth()+1).padStart(2,"0"); window.__k=k; const B=window.FAKE_DOCS.books_0.items;
    B.d1={kind:"bok", title:"Läst förra månaden", author:"A A", pages:300, added:"2024-01-01", started:iso(new Date(p.getFullYear(),p.getMonth(),10)), read:iso(p)};
    window.FAKE_DOCS.plans.months[k]=[...(window.FAKE_DOCS.plans.months[k]||[]), {title:"Läst förra månaden"}]; };
  const {browser,page,errs}=await open("beta/",{hash:"plan", init, wait:3000}); const k=await page.evaluate(()=>window.__k);
  const cls=await page.evaluate(k=>{ const li=[...document.querySelectorAll(`[data-planmonth="${k}"] li`)].find(x=>/Läst förra månaden/.test(x.textContent)); return li?li.querySelector(".dot").className:""; }, k);
  ok(/ph-readother/.test(cls), "läst förra månaden: grön ring ("+cls+")");
  if(process.env.SHOT) await page.locator(`[data-planmonth="${k}"]`).first().screenshot({path:process.env.SHOT});
  await page.locator(`[data-planmonth="${k}"]`).first().click(); await page.waitForTimeout(400);
  ok(/Läst tidigare \(/.test(await page.locator("#main").innerText()), "månaden visar Läst tidigare (datum)");
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
