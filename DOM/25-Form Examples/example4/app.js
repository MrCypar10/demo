let myForm = document.frmlogin;
let txtUser = myForm.txtuser;
let txtPwd = myForm.txtpwd;
let span1 = document.querySelector("#unameerror");
let span2 = document.querySelector("#pwderror");


const validate = (username,password)=>{
	let status = true;
	
	if(username.length===0){
		span1.innerText="Username is required !"
		span1.style.color="crimson";
		status = false;
	}else{
		span1.innerText="";
	}

	if(password.length===0){
		span2.innerText="Password is required !"
		span2.style.color="crimson";
		status = false;
	}else{
		span2.innerText="";
	}
	return status;
};

myForm.addEventListener("submit", (e)=>{
	let username = txtUser.value;
	let password = txtPwd.value;
	let status = validate(username,password);
	if(!status){
		e.preventDefault();
	}
});