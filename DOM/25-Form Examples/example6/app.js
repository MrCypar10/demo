let myForm = document.frmcontact;
let email = myForm.txtEmail;
let sp1 = document.querySelector("#error");

email.addEventListener("blur",()=>{
	if(!email.value.includes("@")){
		sp1.innerText = "Please input a Valid Email.";
	}
});

email.addEventListener("focus",()=>{
	sp1.innerText = "";
	email.value = "";

});