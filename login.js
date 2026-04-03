import { auth } from"./config.js";
import { signInWithEmailAndPassword }
from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

window.login = function(){

const email = document.getElementById("email").value;

const password = document.getElementById("password").value;

signInWithEmailAndPassword(auth,email,password)

.then(()=>{

alert("login successfully");
window.location.href="Chat.html";

})

.catch((error)=>{

alert(error.message);

});

}