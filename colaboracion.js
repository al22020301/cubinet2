const chatBox=document.getElementById("chatBox");
const input=document.getElementById("messageInput");
const sendBtn=document.getElementById("sendBtn");

sendBtn.onclick=()=>{
const msg=input.value.trim();
if(!msg) return;

const div=document.createElement("div");
div.className="msg";
div.textContent=msg;
chatBox.appendChild(div);
input.value="";
};