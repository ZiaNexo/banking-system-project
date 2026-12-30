    // Accounts:
    const accHolder = document.getElementById("accHolder");    
    const accNumber = document.getElementById("accNumber");    
    const accType = document.getElementById("accType");    
    const initBalance = document.getElementById("initBalance");    
    
            let accountData =JSON.parse(localStorage.getItem("user data")) || [];
            let nextAccountNumber = Number(localStorage.getItem("nextAccountNumber")) || 100;
            accNumber.value = nextAccountNumber;
            let createAccount = function() {

        if(accHolder.value === "" && initBalance.value === "" || accType.value === ""){
            console.log("Your are not acceseable");
        }else{
            let userData = {
                name:accHolder.value,
                accountNumber:nextAccountNumber,
                accountType:accType.value,
                initBalance:+(initBalance.value)
            };
            accountData.push(userData);

            
            let arrToJson =JSON.stringify(accountData);
            let JsonToLocalStorage = localStorage.setItem("user data" , arrToJson); 

            nextAccountNumber++;

            localStorage.setItem("nextAccountNumber" , nextAccountNumber);
            
            accNumber.value = nextAccountNumber;


            accHolder.value = "";
            initBalance.value = "";
            accType.value = ""
        }
    }

    console.log(accType.value);



















