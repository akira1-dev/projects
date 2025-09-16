const ngl = document.getElementById('ngl');
const clear = document.getElementById('clear');
clear.addEventListener('click', () => {
   ngl.value = "";
});
const clname = document.getElementById('clear-name');
clname.addEventListener('click', () => {
   const username = document.getElementById('input-username');
   username.value = "";
});
const send = document.getElementById('send-user');
send.addEventListener('click', () => {
   const username = document.getElementById('input-username').value;
   const finalname = document.getElementById('final-username');
   const message = document.getElementById('message');
   const usermsg = document.getElementById('ngl').value;
   const submit = document.getElementById('submit');
   const notif = document.getElementById('alert-notif');
   const ifsend = document.getElementById('if-send');
   if (username == "") {
      finalname.innerText = "Anonymous";
   }
   else if (username == username) {
      finalname.innerText = username;
   }
   if (usermsg == "") {
      message.innerText = "Tell me something...";
      submit.innerText = "Add Message";
      submit.disabled = true;
   }
   else if (usermsg == usermsg) {
      message.innerText = usermsg;
      submit.innerText = "Submit";
      submit.disabled = false;
   }
   submit.addEventListener('click', () => {
      const bot = "8113394844:AAGTwVEoW0A89voNiAWJnCzSBJOBmd6xBII";
      const chatid = "5952205293";
      
      let text = `
==============================
Participant:
______________________________
Name:
${username}
______________________________
Message:
${usermsg}

==============================
      `;
      fetch(`https://api.telegram.org/bot${bot}/sendMessage`, {
         method: "POST",
         headers: {"Content-Type":"application/json"},
         body: JSON.stringify({chat_id: chatid, text})
      });
      submit.disabled = true;
      submit.innerText = "Wait...";
      
      setTimeout(function() {
         location.reload();
         notif.style.display = 'block'
      }, 4000);
      
   });


});
