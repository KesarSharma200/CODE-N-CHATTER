
// chat.js - simple group chat using Firestore
const msgList = document.getElementById('messages');
const msgForm = document.getElementById('message-form');
const msgInput = document.getElementById('msg-input');
const authBtn = document.getElementById('auth-btn');
const userInfo = document.getElementById('user-info');

let currentUser = null;

// Auth with Google
authBtn?.addEventListener('click', async () => {
  if (!currentUser) {
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
      const res = await auth.signInWithPopup(provider);
      currentUser = res.user;
      authBtn.textContent = 'Sign Out';
      userInfo.textContent = `Signed in as ${currentUser.displayName}`;
    } catch (err) {
      alert('Auth error: ' + err.message);
    }
  } else {
    await auth.signOut();
    currentUser = null;
    authBtn.textContent = 'Sign In (Google)';
    userInfo.textContent = '';
  }
});

auth.onAuthStateChanged(user => {
  if (user) {
    currentUser = user;
    authBtn.textContent = 'Sign Out';
    userInfo.textContent = `Signed in as ${currentUser.displayName}`;
  } else {
    currentUser = null;
    authBtn.textContent = 'Sign In (Google)';
    userInfo.textContent = '';
  }
});

// Listen to messages (collection: "groupMessages")
db.collection('groupMessages')
  .orderBy('createdAt')
  .limitToLast(200)
  .onSnapshot(snapshot => {
    msgList.innerHTML = '';
    snapshot.forEach(doc => {
      const data = doc.data();
      const el = document.createElement('div');
      el.className = 'message';
      el.innerHTML = `<div class="meta">${escapeHtml(data.name || 'Anon')} • ${new Date(data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt).toLocaleTimeString()}</div>
                      <div class="text">${escapeHtml(data.text)}</div>`;
      msgList.appendChild(el);
    });
    msgList.scrollTop = msgList.scrollHeight;
  });

// Send message
msgForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!msgInput.value.trim()) return;
  if (!currentUser) {
    alert('Sign in first (click Sign In).');
    return;
  }
  await db.collection('groupMessages').add({
    name: currentUser.displayName,
    uid: currentUser.uid,
    text: msgInput.value.trim(),
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  msgInput.value = '';
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
