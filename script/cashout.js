
// new style
document.getElementById('cashout-btn').addEventListener('click', function () {
    const cashoutNumber = getValueFromInput('cashOut-number')

    if (cashoutNumber.length != 11) {
        alert('invalid agent number');
        return;
    }

    const cashoutAmount = getValueFromInput('cashOut-amount')

   const currentBalance = getBalence()

    const newBalance = currentBalance - Number(cashoutAmount);

    if (newBalance < 0) {
        alert('Invalid Amount');
        return;
    }
    const pin = getValueFromInput('cashout-pin')

     if (pin === '1234') {
        //5.1 . if true show an alert > set the new balance
        alert('cashout successfull');
       setBalance(newBalance)
        const history = document.getElementById('history-container')
        //2. new div banabo
        const newHistory = document.createElement('div')
        //3. new div innerHTML
        newHistory.innerHTML = `
        <div
                    class="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow-sm border border-gray-200 max-w-sm">
                    <span class="text-2xl"><i class="fa-solid fa-wallet"></i></span>
                    <div class="flex-1">
                        <h3 class="text-sm font-semibold text-gray-700">Cash Out: ${cashoutAmount}</h3>
                        <p class="text-xs text-gray-500 mt-1">${new Date().toLocaleString()}</p>
                    </div>
                    <span class="text-gray-500 text-xl">⋮</span>
                </div>
        `
        //4.history continar e new div append korbo
        history.append(newHistory)
    }
    else {
        //5.2 . if fulse show error an alert > return
        alert('invalid Pin');
        return;
    }


})


// document.getElementById('cashout-btn').addEventListener('click', function () {

//     //1.get the agent number & validate
//     const cashoutNumberInput = document.getElementById('cashOut-number')

//     const cashoutNumber = cashoutNumberInput.value;

//     if (cashoutNumber.length != 11) {
//         alert('invalid agent number');
//         return;
//     }

//     //2. get the amount , validate, convart to number

//     const cashoutAmountInput = document.getElementById('cashOut-amount');

//     const cashoutAmount = cashoutAmountInput.value;

//     //3. get the current balance, validate, convart to number

//     const balanceElement = document.getElementById('balance');

//     const balance = balanceElement.innerText;

//     //4. calculate new balance

//     const newBalance = Number(balance) - Number(cashoutAmount);



//     if (newBalance < 0) {
//         alert('Invalid Amount');
//         return;
//     }

//     //5. get the pin and varify

//     const cashoutPinInput = document.getElementById('cashout-pin');

//     const cashoutPin = cashoutPinInput.value;

//     if (cashoutPin === '1234') {
//         //5.1 . if true show an alert > set the new balance
//         alert('cashout successfull');
//         balanceElement.innerText = newBalance;
//     }
//     else {
//         //5.2 . if fulse show error an alert > return
//         alert('invalid Pin');
//         return;
//     }

// })