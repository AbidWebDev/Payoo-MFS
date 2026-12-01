document.getElementById('get-bonus-btn').addEventListener('click', function () {
    const bonusCopon = getValueFromInput('get-bonus-coupon');

   
    if (bonusCopon === 'abid100' || bonusCopon === 'abid200' || bonusCopon === 'abid300' || bonusCopon === 'abid400') {
        // alert('bonus added');
         const newBalance = getBonus(bonusCopon);
          const history = document.getElementById('history-container')
        //2. new div banabo
        const newHistory = document.createElement('div')
        //3. new div innerHTML
        newHistory.innerHTML = `
         <div
                    class="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow-sm border border-gray-200 max-w-sm">
                    <span class="text-2xl"><i class="fa-solid fa-wallet"></i></span>
                    <div class="flex-1">
                        <h3 class="text-sm font-semibold text-gray-700">Get Bonus: ${newBalance}</h3>
                        <p class="text-xs text-gray-500 mt-1">${new Date().toLocaleString()}</p>
                    </div>
                    <span class="text-gray-500 text-xl">⋮</span>
                </div>
        
        `
        //4.history continar e new div append korbo
        history.append(newHistory)
    
    }
    else {
        alert('invalid coupon');
        return;
    }

      
})