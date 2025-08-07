
function text(){
    const inputtext = document.getElementById("inputbox")
    if (inputtext.value == '')
         alert("You can't enter a empty here!!")
    else
    {
        const chatbox = document.querySelector(".chatbox")
        text1 = inputtext.value
        classname = "msg_1"
        chatbox.innerHTML += `<div class="${classname}">${text1}</div>`;
        chatbox.scrollTop = chatbox.scrollHeight;
    }
}
