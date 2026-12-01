// document.getElementById('cashout-btn').addEventListener('click', function(){
//     const agentNumberInput = document.getElementById('cashOut-number')
//     const agentNumber = agentNumberInput.value;
//     console.log(agentNumber);

//     if(agentNumber.length != 11){
//         alert('invalid number')
//         return;
//     }

//     const cashOutAmountInput = document.getElementById('cashOut-amount')
//     const cashOutAmount = cashOutAmountInput.value;


//     const carrentBalamceElement = document.getElementById('balance')

//     const newBalance = carrentBalamceElement.innerText

//     const Balance = Number(newBalance)- Number(cashOutAmount)


   
//     if(Balance < 0){
//         alert('invalid balance')
//         return
//     }
    


//     const cashOutPinInput = document.getElementById('cashout-pin')
//     const cashOutPin = cashOutPinInput.value;

//     if(cashOutPin === '1234'){
//         alert('cash out successfull')
//         carrentBalamceElement.innerText =Balance
        
//     }
//     else{
//         alert('invalid pin')
//         return
//     }


// })

document.getElementById('cashout-btn').addEventListener('click', function(){
    // 1 numbwe valid and varifation
    const cashoutNumberInput = document.getElementById('cashOut-number')
    const cashoutNumber = cashoutNumberInput.value;
    if(cashoutNumber.length != 11){
        alert('plz entar your currect number ')
        return
    }
    // 2. amount calculation
     const cashoutAmountInput = document.getElementById('cashOut-amount')
     const cashoutAmount = cashoutAmountInput.value;
    const currentBalanceElement = document.getElementById('balance')
    const currentBalance = currentBalanceElement.innerText
     const newbalance = Number(currentBalance)- Number(cashoutAmount) 

     if(newbalance < 0 ){
        alert('invalid amount')
        return
     }

    // 3.pin validation
     const cashoutPinInput = document.getElementById('cashout-pin')
     const cashoutPin = cashoutPinInput.value;
     if(cashoutPin === '1234'){
        alert('cashout successfull')
        currentBalanceElement.innerText = newbalance
     }
     else{
        alert('invalid pement')
        return;
     }

})