// "kommer 2027" saved as 1 Jan 2027 must stay kommande, not look released and added on New Year's Day. Run: node dev/jan1-test.js
const {serve, open, writesFor}=require("./lib");
(async()=>{ const srv=await serve(); let bad=0; const ok=(c,m)=>{ console.log((c?"ok  ":"FEL ")+m); if(!c) bad++; };
  const init=()=>{ const B=window.FAKE_DOCS.books_0.items;
    B.j1={kind:"bok", title:"Bara år, båda", author:"A A", pages:300, added:"2027-01-01", release:"2027-01-01"};
    B.j2={kind:"bok", title:"Bara år, tillagd", author:"B B", pages:300, added:"2027-01-01", release:""};
    B.j3={kind:"bok", title:"Riktigt datum", author:"C C", pages:300, added:"2026-05-01", release:"2027-01-15"};
    B.j4={kind:"bok", title:"Läst 1 jan", author:"D D", pages:300, added:"2027-01-01", release:"2027-01-01", started:"2026-12-20", read:"2027-01-01"};
    B.j5={kind:"bok", title:"Manuellt", author:"E E", pages:300, added:"2027-01-01", release:"2027-01-01", relManual:true}; };
  const {browser,page,errs}=await open("beta/",{hash:"statistik", init, wait:5000});
  const w=id=>page.evaluate(id=>{ const out={}; for(const [p,d] of (window.__writes||[])) if(d&&d.items&&d.items[id]) Object.assign(out,d.items[id]); return out; }, id);
  const j1=await w("j1"), j2=await w("j2"), j3=await w("j3"), j4=await w("j4"), j5=await w("j5");
  ok(j1.release==="kommande" && j1.added==="" && String(j1.year)==="2027", "1 jan som både utgivning och tillagd blir kommande 2027");
  ok(j2.release==="kommande" && String(j2.year)==="2027", "tillagd 1 jan 2027 utan utgivning blir kommande 2027");
  ok(!("release" in j3), "riktigt datum orört");
  ok(!("release" in j4), "läst bok orörd");
  ok(!("release" in j5), "manuellt datum orört");
  ok(errs.length===0, "inga fel"+(errs.length?": "+errs.join(" | "):""));
  await browser.close(); if(srv) srv.kill(); process.exit(bad?1:0); })();
