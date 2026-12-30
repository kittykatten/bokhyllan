// Smoke test: opens prod and beta with the test data, visits every view, checks for errors and a few known texts.
// Run: node dev/smoke.js   (exit code 1 on any error)
const {serve, open, writesFor}=require("./lib");
const VIEWS=["hem","bocker","plan","stada","statistik","bibliotek","mer"];
(async()=>{ const srv=await serve(); let bad=0;
  for(const app of ["","beta/"]){ for(const mobile of [false,true]){
    const {browser,page,errs}=await open(app,{mobile});
    const ver=(require("fs").readFileSync(require("path").join(__dirname,"..",app,"index.html"),"utf8").match(/APP_VERSION = "([^"]+)"/)||[])[1];
    for(const v of VIEWS){ await page.evaluate(h=>{ location.hash="#"+h; }, v); await page.waitForTimeout(500);
      const txt=await page.locator("#main").innerText().catch(()=>""); if(!txt.trim()){ errs.push("tom vy: "+v); } }
    await page.evaluate(()=>{ location.hash="#plan"; }); await page.waitForTimeout(500);
    { const t=new Date(); const ym=String(t.getFullYear()).slice(2)+String(t.getMonth()+1).padStart(2,"0"); try{ await page.locator(`[data-planmonth="${ym}"]`).first().click({timeout:3000}); await page.waitForTimeout(500); }catch(_){ errs.push("Plan: månaden gick inte att öppna"); } }
    const plan=await page.locator("#main").innerText();
    const t5=await writesFor(page,"t5"), r5=await writesFor(page,"r5");
    const checks={ "Plan: Finns på Broward": /Finns på Broward/.test(plan), "Plan: I kö på Göteborg": /I kö på Göteborg/.test(plan), "Plan: ingen Ska köpas": !/Ska köpas/.test(plan),
      "Infinity Gate: 499 sidor": t5.some(x=>x.pages===499), "Alamosa blir Colorado": r5.some(x=>x.source==="Colorado") };
    const fail=Object.entries(checks).filter(([,ok])=>!ok).map(([k])=>k);
    console.log(`${app||"prod "} ${mobile?"mobil":"dator"} ${ver||"(version?)"}: ${errs.length||fail.length?"FEL":"ok"}`);
    errs.forEach(e=>console.log("   fel: "+e)); fail.forEach(f=>console.log("   saknas: "+f)); bad+=errs.length+fail.length;
    await browser.close(); } }
  if(srv) srv.kill(); process.exit(bad?1:0); })();
