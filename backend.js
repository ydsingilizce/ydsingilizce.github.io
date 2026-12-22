/* Hesap ve veri katmanı. Firebase ayarı varsa Firebase, yoksa (önizleme/test) tarayıcı içi yerel sürüm kullanılır. */
(function(){
const CFG=window.APP_CONFIG||{};const FB=CFG.firebase||{};
const DOMAIN='ydsingilizce.app';
const TRMAP={'ç':'c','ğ':'g','ı':'i','i̇':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'};
function loginKey(s){return String(s||'').trim().toLocaleLowerCase('tr-TR').replace(/[çğıöşüâîû]/g,c=>TRMAP[c]||c).replace(/i̇/g,'i').replace(/\s+/g,'.').replace(/[^a-z0-9._-]/g,'')}
const emailOf=l=>loginKey(l)+'@'+DOMAIN;
const loginOf=e=>String(e||'').split('@')[0];
const adminKey=loginKey(CFG.adminLogin||'');
const isAdminLogin=l=>!!adminKey&&loginKey(l)===adminKey;
const TR_ERR={'auth/email-already-in-use':'Bu rumuz zaten kullanılıyor. Başka bir rumuz seç.','auth/invalid-credential':'Rumuz veya şifre hatalı.','auth/wrong-password':'Rumuz veya şifre hatalı.','auth/user-not-found':'Rumuz veya şifre hatalı.','auth/invalid-login-credentials':'Rumuz veya şifre hatalı.','auth/weak-password':'Şifre en az 6 karakter olmalı.','auth/too-many-requests':'Çok fazla deneme yapıldı. Biraz bekleyip tekrar dene.','auth/network-request-failed':'İnternet bağlantısı yok gibi görünüyor.','auth/requires-recent-login':'Güvenlik için şifreni tekrar girmen gerekiyor.','auth/invalid-email':'Rumuz geçersiz.','permission-denied':'Bu işlem için yetkin yok.','unavailable':'Sunucuya ulaşılamıyor. İnternet bağlantını kontrol et.'};
const errText=e=>TR_ERR[e&&e.code]||(e&&e.message)||'Bir hata oluştu.';

function firebaseBackend(){
  firebase.initializeApp(FB);const auth=firebase.auth();const db=firebase.firestore();
  try{db.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}
  const U=u=>u?{uid:u.uid,login:loginOf(u.email)}:null;
  const snapData=s=>s.exists?s.data():null;
  return{kind:'firebase',
    onAuth:cb=>auth.onAuthStateChanged(u=>cb(U(u))),
    current:()=>U(auth.currentUser),
    signUp:async(l,pw)=>U((await auth.createUserWithEmailAndPassword(emailOf(l),pw)).user),
    signIn:async(l,pw)=>U((await auth.signInWithEmailAndPassword(emailOf(l),pw)).user),
    signOut:()=>auth.signOut(),
    reauth:async pw=>{const u=auth.currentUser;await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,pw))},
    deleteAuth:async()=>{await auth.currentUser.delete()},
    get:async p=>snapData(await db.doc(p).get()),
    set:(p,d,merge)=>db.doc(p).set(d,merge?{merge:true}:{}),
    update:(p,d)=>db.doc(p).update(d),
    del:p=>db.doc(p).delete(),
    watch:(p,cb,err)=>db.doc(p).onSnapshot(s=>cb(snapData(s)),err||(()=>{})),
    list:async c=>(await db.collection(c).get()).docs.map(d=>({id:d.id,...d.data()}))
  }
}

function localBackend(){
  const K='yds_localdb',A='yds_localauth';
  const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{users:{},docs:{}}}catch(e){return{users:{},docs:{}}}};
  const saveDb=d=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}};
  let cur=null;try{cur=JSON.parse(localStorage.getItem(A))}catch(e){}
  const subs=[];const watchers={};
  const fire=()=>subs.forEach(cb=>cb(cur));
  const notify=p=>{(watchers[p]||[]).forEach(cb=>cb(load().docs[p]||null))};
  const hash=async s=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return 'x'+s}};
  const E=code=>{const e=new Error(code);e.code=code;return e};
  return{kind:'local',
    onAuth:cb=>{subs.push(cb);setTimeout(()=>cb(cur),0)},
    current:()=>cur,
    signUp:async(l,pw)=>{const d=load();const k=loginKey(l);if(d.users[k])throw E('auth/email-already-in-use');if(pw.length<6)throw E('auth/weak-password');const uid='u'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);d.users[k]={uid,h:await hash(pw)};saveDb(d);cur={uid,login:k};localStorage.setItem(A,JSON.stringify(cur));fire();return cur},
    signIn:async(l,pw)=>{const d=load();const u=d.users[loginKey(l)];if(!u||u.h!==await hash(pw))throw E('auth/invalid-credential');cur={uid:u.uid,login:loginKey(l)};localStorage.setItem(A,JSON.stringify(cur));fire();return cur},
    signOut:async()=>{cur=null;localStorage.removeItem(A);fire()},
    reauth:async pw=>{const d=load();const u=d.users[cur.login];if(!u||u.h!==await hash(pw))throw E('auth/invalid-credential')},
    deleteAuth:async()=>{const d=load();delete d.users[cur.login];saveDb(d);cur=null;localStorage.removeItem(A);fire()},
    get:async p=>load().docs[p]||null,
    set:async(p,data,merge)=>{const d=load();d.docs[p]=merge?Object.assign({},d.docs[p]||{},data):data;saveDb(d);notify(p)},
    update:async(p,data)=>{const d=load();if(!d.docs[p])throw E('not-found');Object.assign(d.docs[p],data);saveDb(d);notify(p)},
    del:async p=>{const d=load();delete d.docs[p];saveDb(d);notify(p)},
    watch:(p,cb)=>{(watchers[p]=watchers[p]||[]).push(cb);setTimeout(()=>cb(load().docs[p]||null),0);return()=>{watchers[p]=watchers[p].filter(x=>x!==cb)}},
    list:async c=>Object.entries(load().docs).filter(([p])=>p.startsWith(c+'/')&&p.split('/').length===2).map(([p,v])=>({id:p.split('/')[1],...v}))
  }
}

const useFb=!!(FB.apiKey&&FB.projectId&&window.firebase);
window.Backend=Object.assign(useFb?firebaseBackend():localBackend(),{loginKey,isAdminLogin,errText,hasAdmin:!!adminKey});
})();
