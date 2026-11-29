(function(){
var y=document.getElementById("y");if(y)y.textContent=new Date().getFullYear();
var f=document.getElementById("f");if(!f)return;
var KEY="380ad04c-4127-41f2-a505-800351a00ecb";
var st=document.getElementById("status"),btn=document.getElementById("send");
function say(t,c){st.textContent=t;st.className=c||""}
f.addEventListener("submit",function(ev){
ev.preventDefault();
if(document.getElementById("bot").checked)return;
if(!f.checkValidity()){say("Please fill in your name, a valid email and your message.","err");return}

btn.disabled=true;say("Sending...");
var d={access_key:KEY,subject:"Website enquiry: "+f.service.value,from_name:"Morgan Bett Website",name:f.name.value,email:f.email.value,service:f.service.value,message:f.message.value};
fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)})
.then(function(r){return r.json()}).then(function(j){
if(j.success){f.reset();say("Thank you. Your message was sent.","ok")}else{say("Could not send. Please call or WhatsApp 0741 807 773.","err")}})
.catch(function(){say("Network problem. Please try again or call 0741 807 773.","err")})
.then(function(){btn.disabled=false})});
})();
