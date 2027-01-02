// "mot samma tid förra året" counts last year up to today's date, not the whole month. Run: node dev/sametime-test.js
const {serve, open}=require("./lib");
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const init=()=>{ const t=new Date(), Y=t.getFullYear()-1, M=String(t.getMonth()+1).padStart(2,"0"), D=t.getDate(); const B=window.FAKE_DOCS.books_0.items;
    for(const k of Object.keys(B)) if(/^\d{4}/.test(String(B[k].read||"")) && String(B[k].read).startsWith(Y+"-"+M)) delete B[k];
    B.s1={kind:"bok", title:"Före datumet", author:"A A", pages:111, added:"2020-01-01", started:Y+"-"+M+"-01", read:Y+"-"+M+"-"+String(D).padStart(2,"0")};
    B.s2={kind:"bok", title:"Efter datumet", author:"B B", pages:999, added:"2020-01-01", started:Y+"-"+M+"-20", read:Y+"-"+M+"-"+String(Math.min(D+10,28)).padStart(2,"0")}; };
  const {browser,page,errs}=await open("beta/",{hash:"statistik", init, wait:3000});
  const txt=await page.locator("#main").innerText(); const m=txt.match(/sidor \d{4}\s*[▲▼±][^\(]*\(([\d\s ]+)\)/);
  const d=new Date(); const expectFull=d.getMonth()===0;   // in January the earlier months add nothing, so only s1 counts
  ok(m && (!expectFull || +m[1].replace(/\D/g,"")===111), "förra året till och med samma datum: "+(m?m[1]:"saknas"));
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
