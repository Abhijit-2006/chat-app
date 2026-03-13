const socket = io();

let username = prompt("Enter your name");

socket.emit("join", username);

const chat = document.getElementById("chat");
const status = document.getElementById("status");

function sendMessage(){

let message = document.getElementById("msg").value;

if(message.trim()=="") return;

socket.emit("send_message",{
message:message,
sender:username
});

document.getElementById("msg").value="";

}

socket.on("receive_message",(data)=>{

let div = document.createElement("div");

div.classList.add("msg");

div.id = data.id;

/* LEFT RIGHT MESSAGE */

if(data.sender === username){

div.classList.add("my-msg");   // RIGHT SIDE

}else{

div.classList.add("other-msg"); // LEFT SIDE

}

div.innerText = data.message;

chat.appendChild(div);

/* RIGHT CLICK DELETE MENU */

div.addEventListener("contextmenu",function(e){

e.preventDefault();

let action = prompt(
"1 = Delete for Me\n2 = Delete for Everyone"
);

if(action=="1"){
deleteForMe(data.id);
}

if(action=="2"){
deleteForEveryone(data.id);
}

});

});

function deleteForMe(id){

let msg = document.getElementById(id);

if(msg) msg.remove();

}

function deleteForEveryone(id){

socket.emit("delete_everyone",id);

}

socket.on("delete_message",(id)=>{

let msg = document.getElementById(id);

if(msg) msg.remove();

});

/* ONLINE STATUS */

socket.on("user_online",(name)=>{

if(name !== username){

status.innerHTML = name + " is online";

}

});

/* OFFLINE STATUS */

socket.on("user_offline",(name)=>{

if(name !== username){

status.innerHTML = name + " is offline";

}

});