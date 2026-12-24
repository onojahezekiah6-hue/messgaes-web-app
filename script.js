// A loop that constantly checks for new messages
function setUserid(){
    localStorage.setItem("senderId", document.getElementById("msgid").value)
}
function checkMessage() {
  if (localStorage.getItem("senderId") ?? "" === document.getElementById("userId").value) {
    alert('update')
  }
}

checkMessage();
setInterval(checkMessage, 500);

// A funtion for sending messages

function sendMessage(){
    localStorage.setItem("senderName", document.getElementById("userName").value)
    localStorage.setItem("Message", document.getElementById("draft").value)
}


// document.getElementById("senderName").textContent =
//       localStorage.getItem("senderName") ?? "";

//     document.getElementById("Message").textContent =
//       localStorage.getItem("Message") ?? "";