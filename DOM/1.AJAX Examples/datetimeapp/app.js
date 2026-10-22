let btn = document.querySelector("button");
let Dspan = document.querySelector("#currentdatetime");

let xhr = new XMLHttpRequest();
btn.addEventListener("click" , ()=>{
xhr.onreadystatechange = resp;
xhr.open("GET","https://timeapi.io/api/Time/current/zone?timeZone=Asia/Kolkata","true");
xhr.send(null);
});

const resp = ()=>{
if(xhr.readyState===4 && xhr.status===200){
    let JsonStr = xhr.responseText;
    let JSobj = JSON.parse(JsonStr);     
    let DateTime = JSobj.dateTime;
    let JSdate = new Date(DateTime);
    let FDate = JSdate.toDateString() +" , "+JSdate.toLocaleTimeString();
    Dspan.innerHTML= FDate;





}else if(xhr.readyState===4 && xhr.status!==200){
    alert("Error ! In reciving the Date")
}
}