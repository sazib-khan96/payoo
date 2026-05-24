const mobileNumber = 123456789;
const pinNumber = 1234;

// get input value and parseit function 
function getInputvalue(id){
 const value = parseInt(document.getElementById(id).value);
 return value
}
// blank value function 

function clearValu(id){
  document.getElementById(id).value = "";
}

document.getElementById('sign_in_btn').addEventListener('click',function(){
const phoneNumber = getInputvalue("phone-number")
 const pin = getInputvalue('pin_number')

// consition checked 

if(mobileNumber != phoneNumber || isNaN(phoneNumber)){
 alert("Wrong your phone number")
 return
}

if(pinNumber != pin || isNaN(pin) ){
 alert("Wrong your pin number")
 return
}

if(mobileNumber == phoneNumber && pinNumber == pin ){
  window.location.href = "home.html";
}

clearValu("phone-number") ;
clearValu("pin_number") ;



})