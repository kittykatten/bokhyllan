// Semester in Plan: a coming trip (year view, month link, trip view, Hem, book card, adding/moving books, creating one)
// and a trip that is over (read during, read after, not read, Flytta alla). Run: node dev/trip-test.js  (SHOT=dir for screenshots)
const {serve, open}=require("./lib");
const shot=(page,n,o={})=>process.env.SHOT?page.screenshot({path:process.env.SHOT+"/"+n+".png", ...o}):null;
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const init=()=>{ const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); const t=new Date(); const add=n=>{ const d=new Date(t); d.setDate(d.getDate()+n); return iso(d); };
    const B=window.FAKE_DOCS.books_0.items;
    B.s1={kind:"bok", title:"Har den", author:"A A", pages:400, added:"2024-01-01", avail:[{id:"a1",type:"fil"}]};
    B.s2={kind:"bok", title:"Kan lånas", author:"B B", pages:400, added:"2024-01-01", avail:[{id:"a2",type:"finns",lib:"Broward"}]};
    B.s3={kind:"bok", title:"Väntar på", author:"C C", pages:400, added:"2024-01-01", avail:[{id:"a3",type:"ko",lib:"Göteborg",weeks:6,set:add(0)}]};
    B.s4={kind:"bok", title:"Saknas helt", author:"D D", pages:400, added:"2024-01-01"};
    B.s5={kind:"bok", title:"Planerad i månad", author:"E E", pages:300, added:"2024-01-01"};
    B.o1={kind:"bok", title:"Läst på resan", author:"F F", pages:300, started:add(-40), read:add(-35), added:"2024-01-01"};
    B.o2={kind:"bok", title:"Läst efteråt", author:"G G", pages:300, started:add(-20), read:add(-20), added:"2024-01-01"};
    B.o3={kind:"bok", title:"Aldrig läst", author:"H H", pages:300, added:"2024-01-01"};
    window.__from=add(12); window.__to=add(33);
    window.FAKE_DOCS.trips={list:[{id:"tsoon", name:"Semester", from:add(12), to:add(33), items:[{title:"Har den"},{title:"Kan lånas"},{title:"Väntar på"},{title:"Saknas helt"}]},
      {id:"tpast", name:"Resa", from:add(-45), to:add(-30), items:[{title:"Läst på resan"},{title:"Läst efteråt"},{title:"Aldrig läst"}]}]};
    const k=new Date(t.getFullYear(), t.getMonth()+1, 1); const nk=String(k.getFullYear()).slice(2)+String(k.getMonth()+1).padStart(2,"0"); window.__nk=nk;
    window.FAKE_DOCS.plans.months[nk]=[{title:"Planerad i månad"}]; };
  let {browser,page,errs}=await open("beta/",{hash:"plan", init, wait:3000});
  const from=await page.evaluate(()=>window.__from); const nk=await page.evaluate(()=>window.__nk);
  await page.locator(`[data-py="${from.slice(0,4)}"]`).first().click().catch(()=>{}); await page.waitForTimeout(300);
  if(await page.locator("#trip-tsoon").count()===0){ await page.locator(`[data-py]`).last().click(); await page.waitForTimeout(300); }
  const order=await page.evaluate(()=>[...document.querySelectorAll(".cal .mon h3")].map(h=>h.childNodes[0].textContent.trim()));
  ok(order.indexOf("Semester")===order.indexOf("Ospecificerat")-1 && order.indexOf("December")<order.indexOf("Semester"), "årsvyn: semesterrutan efter december, före Ospecificerat ("+order.join(",")+")");
  let txt=await page.locator("#main").innerText();
  ok(/Semester \d+ \w+–\d+ \w+: 4 böcker ›/.test(txt), "månaden visar länk till semestern");
  await shot(page,"trip-year",{fullPage:true});
  await page.locator("[data-tripjump=tsoon]").first().click(); await page.waitForTimeout(300); ok(await page.locator("#main [data-plan]").count()>=0 && !(await page.evaluate(()=>location.hash)).includes("x"), "länken hoppar utan att öppna månaden");
  ok(await page.locator(".cal").count()===1, "fortfarande i årsvyn");
  await page.locator("#trip-tsoon").click(); await page.waitForTimeout(400); txt=await page.locator("#main").innerText();
  ok(/Inför resan/.test(txt) && /Har\s*1/.test(txt) && /Finns att låna\s*1/.test(txt) && /I kö\s*1/.test(txt) && /Saknar tillgång\s*1/.test(txt), "semestervyn: Har/Finns att låna/I kö/Saknar tillgång");
  ok(/Väntar på \(Göteborg, ca .*efter avresan\)/.test(txt), "kö som blir klar efter avresan flaggas");
  ok(/sidor brukar du hinna på 22 dagar/.test(txt), "visar hur mycket du brukar hinna");
  await shot(page,"trip-view",{fullPage:true});
  // add a book planned in a month: it moves to the trip
  await page.fill("#planQ","Planerad i"); await page.waitForTimeout(500); await page.locator("[data-planadd=s5]").click(); await page.waitForTimeout(600);
  const w=await page.evaluate(()=>window.__writes||[]);
  const tw=w.filter(([p])=>/trips$/.test(p)).pop(), pw=w.filter(([p])=>/plans$/.test(p)).pop();
  ok(tw && tw[1].list.find(t=>t.id==="tsoon").items.some(i=>i.title==="Planerad i månad"), "boken läggs i semestern");
  ok(pw && !(pw[1].months[nk]||[]).some(i=>i.title==="Planerad i månad"), "och tas bort ur månaden");
  ok(pw && !("trips" in pw[1]), "planen sparas utan semestrar (egen post)");
  // book card offers the trip
  await page.locator("[data-book=s4]").first().click(); await page.waitForTimeout(400);
  const opts=await page.evaluate(()=>[...document.querySelectorAll("#e_plan option")].map(o=>o.value+"="+o.textContent));
  ok(opts.some(o=>/^t:tsoon=Semester/.test(o)), "bokkortet kan välja semestern");
  ok(await page.evaluate(()=>document.querySelector("#e_plan").value)==="t:tsoon", "bokkortet visar att boken ligger i semestern");
  await page.keyboard.press("Escape"); await page.evaluate(()=>{ const b=document.querySelector('[data-act="close"]'); if(b) b.click(); }); await page.waitForTimeout(200);
  // trip that is over
  await page.locator("[data-act=planback]").click(); await page.waitForTimeout(300);
  if(await page.locator("#trip-tpast").count()===0){ await page.locator("[data-py]").first().click(); await page.waitForTimeout(300); }
  await page.locator("#trip-tpast").click(); await page.waitForTimeout(400);
  txt=await page.locator("#main").innerText();
  ok(/Läst på resan[\s\S]*Läst \d/.test(txt), "läst under resan: Läst <datum>");
  ok(/Läst efter resan? ?\(|Läst efter Resa \(/.test(txt), "läst efteråt: Läst efter …");
  ok(/Inte läst/.test(txt) && /\n1\nlästa under Resa/.test(txt), "inte läst, och 1 läst under resan");
  await page.locator("[data-act=tripmoveall]").click(); await page.waitForTimeout(600);
  const w2=await page.evaluate(()=>window.__writes||[]); const tw2=w2.filter(([p])=>/trips$/.test(p)).pop(), pw2=w2.filter(([p])=>/plans$/.test(p)).pop();
  const now=(()=>{ const t=new Date(); return String(t.getFullYear()).slice(2)+String(t.getMonth()+1).padStart(2,"0"); })();
  ok(tw2[1].list.find(t=>t.id==="tpast").items.length===2 && (pw2[1].months[now]||[]).some(i=>i.title==="Aldrig läst"), "Flytta alla: oläst flyttas till denna månad");
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):"")); await browser.close();
  // Hem on the phone, and creating a trip
  ({browser,page,errs}=await open("beta/",{hash:"hem", mobile:true, init, wait:3000}));
  txt=await page.locator("#main").innerText();
  ok(/Semester om 12 dagar/.test(txt) && /4 böcker/.test(txt) && /Saknar tillgång/.test(txt), "Hem: Semester om 12 dagar med tillgång");
  ok(!/Resa ·/.test(txt), "Hem: avslutad resa visas inte");
  await shot(page,"trip-hem",{clip:{x:0,y:0,width:412,height:800}});
  await page.locator(".only-mobile [data-plantrip=tsoon]").click(); await page.waitForTimeout(500); txt=await page.locator("#main").innerText();
  ok(/Inför resan/.test(txt), "Planen › öppnar semestern");
  await page.locator("[data-act=planback]").click(); await page.waitForTimeout(300);
  await page.locator("[data-act=tripnew]").click(); await page.waitForTimeout(300);
  await page.fill("#tr_name","Påsk"); await page.fill("#tr_from","2027-03-26"); await page.fill("#tr_to","2027-03-29"); await page.locator("[data-act=tripcreate]").click(); await page.waitForTimeout(500);
  const tw3=(await page.evaluate(()=>window.__writes||[])).filter(([p])=>/trips$/.test(p)).pop();
  ok(tw3 && tw3[1].list.some(t=>t.name==="Påsk" && t.from==="2027-03-26" && t.to==="2027-03-29" && t.items.length===0) && tw3[1].list.length===3, "ny semester skapas");
  txt=await page.locator("#main").innerText(); ok(/Påsk/.test(txt) && /26 mar – 29 mar 2027/.test(txt), "visar den nya semestern");
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
