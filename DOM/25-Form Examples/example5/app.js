let myForm = document.myfrm;
let list = myForm.lngnames;

list.addEventListener("change", ()=>{
	alert("you selected : " +list.value)
});