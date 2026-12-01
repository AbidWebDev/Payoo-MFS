//  machine id > input value 

function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value
    console.log(id , value);
    return value

    
}

function getBalence(){
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText
    console.log('curent balance:', Number(balance));
    return Number(balance)
}

// machine value > set balance

function setBalance (value){
     const balanceElement = document.getElementById('balance');
     balanceElement.innerText = value
}

// machine id > hide ll >show id
function showOnly(id){
    const addmoney =document.getElementById('add-mony')
    const sendMoney = document.getElementById('cash-out')
    const transferMoney = document.getElementById('transafar-money')
    const getBonus = document.getElementById('get-bonus')
    const payBill = document.getElementById('pay-bill')
    const history = document.getElementById('history')
    addmoney.classList.add('hidden')
    sendMoney.classList.add('hidden')
    transferMoney.classList.add('hidden')
    getBonus.classList.add('hidden')
    payBill.classList.add('hidden')
     history.classList.add('hidden')

    // id wala element show koro
    
    const selected = document.getElementById(id)
    selected.classList.remove('hidden')
}


// bonus code snippet:

function getBonus(code){
    
    if (code === 'abid100'){
        alert('bonus added');
         const abid100 = getBalence() + 100;
        setBalance(abid100);
        return abid100;
    }
    else if (code === 'abid200'){
        alert('bonus added');
         const abid200 = getBalence() + 200;
        setBalance(abid200);
        return abid200;
    }
    else if (code === 'abid300'){
        alert('bonus added');
         const abid300 = getBalence() + 300;
        setBalance(abid300);
        return abid300;
    }
    else if (code === 'abid400'){
        alert('bonus added');
         const abid400 = getBalence() + 400;
        setBalance(abid400);
        return abid400;
    }
    else {
        alert('invalid coupon');
        return;
    }
}

