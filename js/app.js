    // Accounts:
    const accHolder = document.getElementById("accHolder");    
    const accNumber = document.getElementById("accNumber");    
    const accType = document.getElementById("accType");    
    const initBalance = document.getElementById("initBalance");    
    
            let accountData =JSON.parse(localStorage.getItem("user data")) || [];
            let nextAccountNumber = Number(localStorage.getItem("nextAccountNumber")) || 100;
            accNumber.value = nextAccountNumber;

            let activeStatus = "Active";
            let blockedStatus = "Blocked";


            const createAccount = function() {

        if(accHolder.value === "" && initBalance.value === "" || accType.value === ""){
            console.log("Your are not acceseable");
        }else{
            let userData = {
                name:accHolder.value,
                accountNumber:nextAccountNumber,
                accountType:accType.value,
                initBalance:+(initBalance.value),
                createdDate:new Date().toLocaleDateString()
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

            showAccount(userData);
  
        
        }
    }


    const showAccount = function(userData){
            let tbody = document.getElementById("tbody");
            let tr = document.createElement("tr");
            let td1 = document.createElement("td");
            let td2 = document.createElement("td");
            let td3 = document.createElement("td");
            let td4 = document.createElement("td");
            let td5 = document.createElement("td");
            let td6 = document.createElement("td");
            let td7 = document.createElement("td");

            td1.innerText = userData.name;
            td2.innerText = userData.accountNumber;
            td3.innerText = userData.accountType;
            td4.innerText = userData.initBalance;
            td5.innerText = activeStatus;
            td6.innerText = userData.createdDate;
            
            tbody.appendChild(tr);
            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tr.appendChild(td4);
            tr.appendChild(td5);
            tr.appendChild(td6);

            
    }



accountData.forEach(function(account) {

    showAccount(account);

});















