// 1. Replace this with your Firebase configuration
const firebaseConfig = {
apiKey: "YOUR_API_KEY",
authDomain: "YOUR_PROJECT.firebaseapp.com",
projectId: "YOUR_PROJECT_ID",
};

// 2. Initialize Firebase
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

// 3. Authentication functions
function register() {
auth.createUserWithEmailAndPassword(
email.value, password.value
).catch(alert);
}

function login() {
auth.signInWithEmailAndPassword(
email.value, password.value
).catch(alert);
}

function logout() {
auth.signOut();
}

// 4. Add note
function addNote() {
const user = auth.currentUser;
if (!user) {
alert("Login required");
return;
}

db.collection("notes").add({
text: note.value,
uid: user.uid,
time: firebase.firestore.FieldValue.serverTimestamp()
});

note.value = "";
}

// 5. Load notes securely
auth.onAuthStateChanged(user => {
if (user) {
db.collection("notes")
.where("uid", "==", user.uid)
.onSnapshot(snapshot => {
noteList.innerHTML = "";
snapshot.forEach(doc => {
noteList.innerHTML += `<li>${doc.data().text}</li>`;
});
});
}
});
