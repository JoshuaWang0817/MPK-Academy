// Storage adapter: replace these methods with authenticated API calls in Phase 2.
const DB='mpk-academy-v1', STORE='learning';
let dbPromise;
function open(){return dbPromise??=(new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{r.result.createObjectStore(STORE)};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('Database is blocked by another tab.'));}));}
export async function load(){
 const db=await open();return new Promise((resolve,reject)=>{let r=db.transaction(STORE,'readonly').objectStore(STORE).get('state');r.onsuccess=()=>resolve(r.result??null);r.onerror=()=>reject(r.error)});
}
export async function save(value){
 const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(value,'state');tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error??new Error('Save aborted'));});
}
export function preference(key,fallback){try{return localStorage.getItem('mpk-'+key)??fallback}catch{return fallback}}
export function setPreference(key,value){try{localStorage.setItem('mpk-'+key,value)}catch{}}
export function id(){return globalThis.crypto?.randomUUID?.()??(Date.now().toString(36)+'-'+Math.random().toString(36).slice(2))}
