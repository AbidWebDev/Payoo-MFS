document.getElementById('add-money-btn').addEventListener('click', function () {
    // bank acount get
    const bankAcount = getValueFromInput('add-money-bank')
    console.log(bankAcount);
    if (bankAcount === 'Select back') {
        alert('pleace select a bank')
        return
    }

    const accno = getValueFromInput('add-money-number')
    if (accno.length !== 11) {
        alert('pleace valid account number')
        return
    }

    const amount = getValueFromInput('add-money-amount')
    const newBalance = getBalence() + Number(amount)
    console.log(newBalance);

    const pin = getValueFromInput('add-money-pin')
    if (pin === '1234') {
        alert(`add money successful from
             ${bankAcount} 
             at ${new Date()}`)
        setBalance(newBalance)
        // 1.history containar ke ante hobe
        const history = document.getElementById('history-container')
        //2. new div banabo
        const newHistory = document.createElement('div')
        //3. new div innerHTML
        newHistory.innerHTML = `
         <div
                    class="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow-sm border border-gray-200 max-w-sm">
                    <span class="text-2xl"><i class="fa-solid fa-wallet"></i></span>
                    <div class="flex-1">
                        <h3 class="text-sm font-semibold text-gray-700">Add Money: ${amount}</h3>
                        <p class="text-xs text-gray-500 mt-1">${new Date().toLocaleString()}</p>
                    </div>
                    <span class="text-gray-500 text-xl">⋮</span>
                </div>
        
        `
        //4.history continar e new div append korbo
        history.append(newHistory)
    }
    else {
        alert('invalid pin')
        return
    }
})