import { db, auth } from "./config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

let currentUid = null;

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUid = user.uid;
  } else {
    window.location.href = "Login.html";
  }
});

window.saveProfile = async function(){
  if (!currentUid) return alert("You are not logged in!");

  const fullname=document.getElementById("fullname").value;
  const picture=document.getElementById("picture").value;

  try {
    await setDoc(doc(db, "users", currentUid), {
      fullName: fullname,
      picture: picture
    }, { merge: true });

    alert("Profile Saved");
    window.location.href = "Chat.html";
  } catch (error) {
    alert(error.message);
  }
}
