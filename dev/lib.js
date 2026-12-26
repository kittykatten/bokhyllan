// Shared test helpers: serve the repo locally, open the app with the stubbed Firebase and the test data.
const {chromium, devices}=require("playwright"); const fs=require("fs"); const path=require("path"); const {spawn}=require("child_process");
const ROOT=path.resolve(__dirname,".."), DEV=__dirname, PORT=8765;
async function serve(){ try{ await fetch(`http://localhost:${PORT}/index.html`); return null; }catch(_){}
  const p=spawn("python3",["-m","http.server",String(PORT)],{cwd:ROOT, stdio:"ignore"});
  for(let i=0;i<50;i++){ await new Promise(r=>setTimeout(r,100)); try{ await fetch(`http://localhost:${PORT}/index.html`); return p; }catch(_){} } throw new Error("server did not start"); }
// open(app, {hash, mobile, init}) -> {browser, page, errs}. app: "" for prod, "beta/" for beta. init: function run in the page before the app (to change FAKE_DOCS).
async function open(app="beta/", o={}){ const browser=await chromium.launch(); const ctx=await browser.newContext(o.mobile?{...devices["Pixel 7"]}:{viewport:{width:1200,height:1000}});
  await ctx.route(/^https?:\/\/(?!localhost)/, r=>r.abort());
  for(const [re,f] of [[/firebase-app\.js/,"app"],[/firebase-auth\.js/,"auth"],[/firebase-firestore\.js/,"fs"]]) await ctx.route(re, r=>r.fulfill({contentType:"text/javascript", body:fs.readFileSync(path.join(DEV,"stub",f+".js"),"utf8")}));
  await ctx.addInitScript({path:path.join(DEV,"fake.js")}); if(o.init) await ctx.addInitScript(o.init);
  const page=await ctx.newPage(); const errs=[]; page.on("pageerror",e=>errs.push(e.message)); page.on("console",m=>{ if(m.type()==="error" && !/Failed to load resource|net::ERR/.test(m.text())) errs.push("console: "+m.text()); });
  await page.goto(`http://localhost:${PORT}/${app}index.html#${o.hash||"hem"}`); await page.waitForTimeout(o.wait||2500);
  return {browser, page, errs}; }
const writesFor=(page,id)=>page.evaluate(id=>(window.__writes||[]).filter(([,d])=>d&&d.items&&d.items[id]).map(([,d])=>d.items[id]), id);
module.exports={serve, open, writesFor, ROOT, PORT};
