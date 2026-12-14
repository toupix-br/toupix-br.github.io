// conexão com o Firebase (conta pessoal, projeto "digathlon"). Essa config é pública por natureza; quem protege são as regras do banco.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { initializeAuth, browserSessionPersistence, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getDatabase, ref, get, set, update, remove, push, onValue, onDisconnect } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
const app = initializeApp({
  apiKey:"AIzaSyDOfqkrP02aFFLE91rGfHSw2zNH417Pe3U", authDomain:"digathlon.firebaseapp.com", databaseURL:"https://digathlon-default-rtdb.firebaseio.com",
  projectId:"digathlon", storageBucket:"digathlon.firebasestorage.app", messagingSenderId:"722791842502", appId:"1:722791842502:web:8d2df35d5d39c6cf218dc7" });
const auth = initializeAuth(app, { persistence:browserSessionPersistence });   // cada aba = um jogador anônimo
const db = getDatabase(app);
let OFF = 0; onValue(ref(db, ".info/serverTimeOffset"), s => { OFF = s.val() || 0; });   // diferença entre o relógio do celular e o do servidor
window.FB = { ref:p => ref(db, p), get, set, update, remove, push, onValue, onDisconnect, now:() => Date.now() + OFF,
  login: async () => (auth.currentUser || (await signInAnonymously(auth)).user).uid };
