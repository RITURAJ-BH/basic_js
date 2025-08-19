
setInterval(()=>{

let clock=document.querySelector('#clock');
let now=new Date()
let hour=now.getHours()
let min=now.getMinutes()
let sec=now.getSeconds()

hour=String(hour).padStart(2,"0");
min=String(min).padStart(2,"0");
sec=String(sec).padStart(2,"0");

let currenttime=hour+":"+min+":"+sec;
clock.textContent=currenttime;
},1000);