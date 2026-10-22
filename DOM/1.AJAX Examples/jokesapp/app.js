let  xhr = new XMLHttpRequest();
let btn = document.getElementById("#get-joke-btn");
let setUp = document.getElementById("#joke-setup");
let jokePunchLine = document.getElementById("joke-punchline");

btn.addEventListener("click", ()=>{
xhr.onreadystatechange = proResp;
xhr.open("GET","https://official-joke-api.appspot.com/jokes/programming/random",true);
xhr.send(null);
});
const proResp = () =>{
    if(xhr.readyState===4 && xhr.status===200){
        let jokeArr = JSON.parse(xhr.responseText);
        let jokeObj = jokeArr[0];
        setUp.innerText=jokeObj.setup;
        jokePunchLine.innerText=jokeObj.jokePunchLine;
    }
    else if(xhr.readyState===4 && xhr.status !==200){
        alert("Error ! in api call :" ,xhr.status);
    }
    }
