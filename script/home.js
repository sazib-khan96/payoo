const phoneNumber = 123456789;
const pinNumber = 1234;

// get value number finction 

function getValueData(id) {
    const data = parseInt(document.getElementById(id).value)
    return data
}

// get inner text to number convert 
function getInnerText(id) {
    const textValue = parseInt(document.getElementById(id).innerText);
    return textValue;
}
// clear value function 
function clearValue(id) {
    document.getElementById(id).value = '';
}

// toggle function 

function getToggleItem(cls, targetId) {
    const items = document.getElementsByClassName(cls);
    for (let item of items) {
        item.classList.add("hidden")
    }

    document.getElementById(targetId).classList.remove("hidden")


}

// item toggle button style function 
function itemBox (cls, id){
 const itemsBtn = document.getElementsByClassName(cls);
 for(let item of itemsBtn){
  item.style.border = "none"
  item.style.boxShadow = "none"
  
 }
  const sectionBox = document.getElementById(id);

  sectionBox.style.border = "1px solid #3498db";
  sectionBox.style.boxShadow = "0 4px 10px rgba(52, 152, 219, 0.4)";

}



// add money --------------
document.getElementById('add_money_btn').addEventListener('click', function () {
    // pic item and get value 
    const mobileNumber = getValueData("Mobile_number")
    const amountToAdd = getValueData("Amount_to_add")
    const pin = getValueData("pin_number")
    const mainBalance = getInnerText("main_balance")
    // condition check 
    if (isNaN(mobileNumber)) {
        alert("Please enter a valid mobile number");
        return
    }
    else if (isNaN(amountToAdd)) {
        alert("Please enter a valid Amount");
        return
    }
    else if (pinNumber != pin) {
        alert("Please enter a valid pin");
        return
    }
    // get sum value 
    const sum = mainBalance + amountToAdd;
    document.getElementById("main_balance").innerText = sum

    clearValue("Mobile_number")
    clearValue("Amount_to_add")
    clearValue("pin_number")


})

// cash out -------------------
document.getElementById('cash_Out_btn').addEventListener("click", function () {
    const agentNumber = getValueData("agent_number")
    const withdrowAmount = getValueData("cash_out_Amount")
    const withdrowPin = getValueData("cash_out_pin")
    const balance = getInnerText("main_balance")


    // condition check 
    if (isNaN(agentNumber)) {
        alert("Please enter a valid mobile number");
        return
    }
    else if (balance < withdrowAmount || balance <= 0) {
        alert("Please enter a valid Amount");
        return
    }
    else if (isNaN(withdrowAmount)) {
        alert("Please enter a valid Amount");
        return
    }
    else if (withdrowPin != pinNumber) {
        alert("Please enter a valid pin");
        return
    }

    // get cash out  value 

    const totalBalance = balance - withdrowAmount
    document.getElementById("main_balance").innerText = totalBalance

    clearValue("agentNumber")
    clearValue("withdrowAmount")
    clearValue("withdrowPin")


})

// toggle system 
// add money 
document.getElementById("addMoneyItem").addEventListener("click", function () {
    getToggleItem("box", "Add_money_container")
    // document.getElementById("addMoneyItem").style.background="blue"
})
// Cashout

document.getElementById("cashOutItem").addEventListener("click", function () {
    getToggleItem("box", "Cash_Out_container")
})
// Transfer Money

document.getElementById("Transfer_money_container").addEventListener("click", function () {
    getToggleItem("box", "Transfer_Money_container")
})

// department style toggol -----------
document.getElementById('addMoneyItem').addEventListener('click',function(){
    itemBox("item_box","addMoneyItem")
})
document.getElementById('cashOutItem').addEventListener('click',function(){
    itemBox("item_box","cashOutItem")
})
document.getElementById('Transfer_money_container').addEventListener('click',function(){
    itemBox("item_box","Transfer_money_container")
})
document.getElementById('get_bonus').addEventListener('click',function(){
    itemBox("item_box","get_bonus")
})
document.getElementById('pay_bill').addEventListener('click',function(){
    itemBox("item_box","pay_bill")
})
document.getElementById('Transactions').addEventListener('click',function(){
    itemBox("item_box","Transactions")
})

