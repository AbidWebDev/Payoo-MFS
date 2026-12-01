document.getElementById("pay-bill-btn").addEventListener("click", function () {
    const billType = getValueFromInput("pay-bill-type");
    if (billType === "Select bill type") {
        alert("Please select a bill type");
        return;
    }
    const billNumber = getValueFromInput("pay-bill-number");
    if(billNumber.length !== 11){
        alert("Please enter a valid 11 digit account number");
        return;
    }
    const billAmount = getValueFromInput("pay-bill-amount");
    if (billAmount <= 0) {
        alert("Please enter a valid amount to pay");
        return;
    }
    const billPin = getValueFromInput("pay-bill-pin");
    if (billPin === "1234") {
        alert("Payment successful");
        const newBalance = getBalence() - Number(billAmount);
        setBalance(newBalance);
        const history = document.getElementById('history-container')
          const newHistory = document.createElement('div')
        //3. new div innerHTML
        newHistory.innerHTML = `
        <div
                    class="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow-sm border border-gray-200 max-w-sm">
                    <span class="text-2xl"><i class="fa-solid fa-wallet"></i></span>
                    <div class="flex-1">
                        <h3 class="text-sm font-semibold text-gray-700">${billType} : ${billAmount}</h3>
                        <p class="text-xs text-gray-500 mt-1">${new Date().toLocaleString()}</p>
                    </div>
                    <span class="text-gray-500 text-xl">⋮</span>
                </div>
        
        `
        history.append(newHistory)
    }
    console.log(billType,billNumber,billAmount,billPin);
    
    
})