// Stand-in for firebase-firestore.js in tests. Data lives in window.FAKE_DOCS (doc id -> data, from dev/fake.js).
// Every write is logged in window.__writes as [path, data] and the collection listener fires again, like Firestore does.
const D = () => (window.FAKE_DOCS ||= {});
window.__writes = [];
const listeners = new Set();
const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
function merge(a, b){ for(const [k,v] of Object.entries(b)){ if(v && typeof v==="object" && !Array.isArray(v) && a[k] && typeof a[k]==="object" && !Array.isArray(a[k])) merge(a[k], v); else a[k]=clone(v); } return a; }
const idOf = path => path.split("/").pop();
function fire(){ const snap={ docs:Object.entries(D()).map(([id,d])=>({id, data:()=>clone(d)})), metadata:{fromCache:false, hasPendingWrites:false} }; listeners.forEach(f=>f(snap)); }
let pending=null; function fireSoon(){ clearTimeout(pending); pending=setTimeout(fire, 30); }
export function initializeFirestore(){ return {}; }
export function persistentLocalCache(){ return {}; }
export function persistentMultipleTabManager(){ return {}; }
export function doc(fs, path){ return {path}; }
export function collection(fs, path){ return {path}; }
export async function setDoc(ref, data, opts){ window.__writes.push([ref.path, clone(data)]); const id=idOf(ref.path);
  if(opts && opts.merge) D()[id]=merge(D()[id]||{}, data); else D()[id]=clone(data); fireSoon(); }
export async function getDoc(ref){ const d=D()[idOf(ref.path)]; return {exists:()=>d!==undefined, data:()=>clone(d)}; }
export async function deleteDoc(ref){ window.__writes.push([ref.path, null]); delete D()[idOf(ref.path)]; fireSoon(); }
export function onSnapshot(ref, next){ listeners.add(next); setTimeout(fire, 0); return ()=>listeners.delete(next); }
