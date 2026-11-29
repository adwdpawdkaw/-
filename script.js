const form=document.querySelector("#contact-form");
form.addEventListener("submit",function(event){
 event.preventDefault();
 const email=document.querySelector("#email").value.trim();
 const status=document.querySelector("#form-status");
 if(!email.includes("@")){status.textContent="Проверьте email: в адресе должен быть символ @.";return;}
 if(!form.reportValidity()) return;
 const name=document.querySelector("#name").value.trim();
 const message=document.querySelector("#message").value.trim();
 const subject=encodeURIComponent("Сообщение с сайта «Тёплый угол»");
 const body=encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\n${message}`);
 status.textContent="Откроется почтовая программа для отправки сообщения.";
 window.location.href=`mailto:hello@teply-ugol.example?subject=${subject}&body=${body}`;
});
