import { auth,db } from "./config.js";

import {
createUserWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

import {
doc,
setDoc
}
from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

window.signup = async function(){
  try {
    const fullname=document.getElementById("fullname").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;

    const userCredential = await createUserWithEmailAndPassword(auth,email,password);
    const user = userCredential.user;

    await setDoc(doc(db,"users", user.uid),{
      fullName:fullname,
      email:email,
      uid: user.uid,
      password:password
    });

    alert("signup successfully");
    window.location.href="Profile.html";
  } catch(error) {
    alert(error.message);
  }
}
