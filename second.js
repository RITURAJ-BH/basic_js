let cout=document.querySelector("#counter")
let incr=document.querySelector("#increase")
let dec=document.querySelector("#decrease")
let res=document.querySelector("#reset")

 let count=0;
incr.addEventListener("click",()=>{
   
    count++;
    cout.textContent=count;
})

dec.addEventListener("click",()=>{
   if(count>0){
    count--;
    cout.textContent=count;}
})
res.addEventListener("click",()=>{
   
    cout.textContent=0;
})

