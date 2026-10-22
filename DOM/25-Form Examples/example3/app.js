let myForm = document.myfrm;
let txtFno = myForm.txtfno;
let txtSno = myForm.txtsno;
let txtRes = myForm.txtresult;
let span1 = document.querySelector("#fnoerror");
let span2 = document.querySelector("#snoerror");
let btn1 = myForm.btnadd;
let btn2 = myForm.btnclear;

const validate = (fnum,snum) => {
	let status = true;
if (fnum ==="" || isNaN(fnum)){
	if(fnum === ""){
		span1.innerText = "Input Required";
	}
	else{
		span1.innerText = "Only Digits";
	}
	span1.style.color = "crimson";
	txtFno.classList.add("error");
	status = false;
}else{
	span1.innerText="";
	txtFno.classList.remove("error");
}

if (snum ==="" || isNaN(snum)){
	if(snum === ""){
		span2.innerText = "Input Required";
	}
	else{
		span2.innerText = "Only Digits";
	}
	span2.style.color = "crimson";
	txtSno.classList.add("error");
	status = false;
}else{
	span2.innerText="";
	txtSno.classList.remove("error");
}
return status;
};


btn1.addEventListener("click",()=>{
	let fnum =txtFno.value;
	let snum = txtSno.value;
	let status = validate(fnum,snum);
	if(status){
		let sum = Number(fnum) + Number(snum);
		txtRes.value = sum;
	}
});
