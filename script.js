const text = document.querySelector("#text");
const Send = document.querySelector("#send");
const messagebox = document.querySelector(".message");

// Empty array to store the pending function.
let pendingmessages = [];

// status check
function CheckStatus() {
    const dot = document.querySelector("#dot");
    const StatusText = document.querySelector("#status-text");
        if(navigator.onLine){
            StatusText.textContent = "You are online";
            dot.style.backgroundColor = "#00ff99";
            dot.style.color = "#00ff99";
        }else{
            StatusText.textContent = "You are offline";
            dot.style.backgroundColor = "#ff4b5c";
            dot.style.color = "#ff4b5c";
        }
}

const Textboxs = () => {

    const Textbox = text.value.trim();

    if(Textbox.length === 0){
        alert("You must write something in the message ");
        return;                 //stops the function immediately
    } 
    
    if(navigator.onLine){
        addmessage(Textbox);
    }else{
        pendingmessages.push(Textbox);
    }
    text.value = "";
}

// Add the message to UI
function addmessage(messageText) {
    const li = document.createElement("li");
    li.textContent = messageText;
    messagebox.appendChild(li);
}

const pendingmessage = () => {

    if(pendingmessages.length === 0){
        alert("You must write something in the message ");
        return;
    }
    pendingmessages.forEach((element, index)=> {
        setTimeout (() => {
            addmessage(element);
        }, index*1000);
    });
    pendingmessages = [];
}

window.addEventListener("online", () => {
    CheckStatus();
    pendingmessage();
});
window.addEventListener("offline", CheckStatus);
Send.addEventListener("click", Textboxs);
CheckStatus();