document.getElementById('transfer-money-btn').addEventListener("click", function () {
    const usarnumber = getValueFromInput("transfer-money-number");

    if (usarnumber.length != 11) {
        alert("Please enter a valid 11-digit user number.");
        return;
    }

    const transferAmount = getValueFromInput("transfer-money-amount");
    const currentBalance = getBalence();

    const newBalance = currentBalance - Number(transferAmount);

    if (newBalance < 0) {
        alert("Invalid Amount");
        return;
    }

    const transferPin = getValueFromInput("transfer-money-pin");

    if (transferPin === "1234") {
        alert("Transfer successful");
        setBalance(newBalance);
        const history = document.getElementById('history-container')
        const newHistory = document.createElement('div')
        newHistory.innerHTML = `
        <div
                    class="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow-sm border border-gray-200 max-w-sm">
                    <span class="text-2xl"><i class="fa-solid fa-wallet"></i></span>
                    <div class="flex-1">
                        <h3 class="text-sm font-semibold text-gray-700">Transfer Money: ${transferAmount}</h3>
                        <p class="text-xs text-gray-500 mt-1">${new Date().toLocaleString()}</p>
                    </div>
                    <span class="text-gray-500 text-xl">⋮</span>
                </div>
        
        `
        history.append(newHistory)
    } else {
        alert("Invalid Pin");
        return;
    }

})