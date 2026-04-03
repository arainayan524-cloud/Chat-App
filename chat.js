import { db, auth } from "./config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { collection, query, onSnapshot, addDoc, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const usersList = document.getElementById("usersList");
const selectedUserDiv = document.getElementById("selectedUser");
const messagesArea = document.getElementById("messagesArea");
const inputArea = document.getElementById("inputArea");
const messageInput = document.getElementById("messageInput");

let currentUserId = null;
let selectedUserId = null;
let currentChatUnsubscribe = null;

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUserId = user.uid;
    getUsers();
  } else {
    window.location.href = "Login.html";
  }
});

function getUsers() {
  onSnapshot(collection(db, "users"), (snapshot) => {
    usersList.innerHTML = "";
    snapshot.forEach((doc) => {
      const data = doc.data();
      const uid = doc.id; // safer fallback
      // Exclude current user from the list
      if (uid !== currentUserId) {
        const li = document.createElement("li");
        li.textContent = `${data.fullName || 'Unknown'} - ${data.email || 'No email'}`;
        li.onclick = () => selectUser(uid, data.fullName || 'Unknown User');
        usersList.appendChild(li);
      }
    });
  });
}

function selectUser(uid, name) {
  selectedUserId = uid;
  selectedUserDiv.textContent = `Chatting with ${name}`;
  inputArea.style.display = "flex";
  loadMessages();
}

function getChatId(uid1, uid2) {
  return uid1 < uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
}

function loadMessages() {
  if (currentChatUnsubscribe) {
    currentChatUnsubscribe();
  }
  
  const chatId = getChatId(currentUserId, selectedUserId);
  const q = query(collection(db, "chats", chatId, "messages"), orderBy("timestamp", "asc"));
  
  currentChatUnsubscribe = onSnapshot(q, (snapshot) => {
    messagesArea.innerHTML = "";
    snapshot.forEach((doc) => {
      const data = doc.data();
      const isOutgoing = data.senderId === currentUserId;
      
      const div = document.createElement("div");
      div.className = `msg-bubble ${isOutgoing ? 'msg-outgoing' : 'msg-incoming'}`;
      div.textContent = data.text;
      
      messagesArea.appendChild(div);
    });
    messagesArea.scrollTop = messagesArea.scrollHeight; // Auto-scroll to bottom
  });
}

window.sendMessage = async function() {
  const text = messageInput.value.trim();
  if (!text || !selectedUserId || !currentUserId) return;
  
  const chatId = getChatId(currentUserId, selectedUserId);
  messageInput.value = "";
  
  try {
    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: text,
      senderId: currentUserId,
      receiverId: selectedUserId,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    alert("Error sending message: " + error.message);
  }
}

window.logout = async function() {
  await signOut(auth);
  window.location.href = "Login.html";
}
