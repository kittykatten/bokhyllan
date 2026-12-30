// One-off: The Good Daughter moved from December to January without a trace. Run: node dev/gd-test.js
const {serve, open}=require("./lib");
(async()=>{ const srv=await serve();
  const {browser,page,errs}=await open("beta/",{hash:"plan", wait:4500, init:()=>{ const B=window.FAKE_DOCS.books_0.items; B.gd={kind:"bok", title:"The Good Daughter", author:"Karin Slaughter", pages:500, added:"2024-01-01"};
    window.FAKE_DOCS.plans.months["2612"].push({title:"The Good Daughter", pages:500, from:["2611"]}); window.FAKE_DOCS.plans.months["2701"]=[{title:"Annan bok"}]; window.FAKE_DOCS.plans.past={"2611":[{title:"The Good Daughter", to:"2612"},{title:"Kvar", to:""}]}; } });
  const w=await page.evaluate(()=>(window.__writes||[]).filter(([p])=>/plans$/.test(p)).pop()); console.log(JSON.stringify(w&&w[1]));
  console.log(errs); await browser.close(); if(srv) srv.kill(); })();
