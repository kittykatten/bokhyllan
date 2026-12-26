// Stand-in for firebase-auth.js in tests: always signed in as the test user.
export function getAuth(app){ return {app}; }
export function onAuthStateChanged(auth, cb){ setTimeout(()=>cb({uid:"u1", email:"test@example.com", displayName:"Test"}), 0); return ()=>{}; }
export class GoogleAuthProvider{ setCustomParameters(){} }
export async function signInWithPopup(){ return null; }
export async function signInWithRedirect(){ return null; }
export async function getRedirectResult(){ return null; }
export async function signOut(){ return null; }
