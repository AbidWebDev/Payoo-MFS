document.getElementById('login-btn').addEventListener('click', function(){
    // get the number input
     const numberInput = document.getElementById('input-number')
     const contractNumber = numberInput.value;
     console.log(contractNumber);
     
    // get the pin
    const pinInput = document.getElementById('input-pin')
    const pinNumber = pinInput.value;
    console.log(pinNumber);
    
    // match pin and mobile bunver
    if(contractNumber=== "01770164793" && pinNumber === "1234"){
        // if true ====> alert > homepage
        alert('login success')

       // window.location.replace('/home.html')
        window.location.assign('home.html')
    }
    else{
        // if fulse ====> alert > return
         alert('login faild')
         return
    }
    
    
})
