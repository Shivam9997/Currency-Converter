const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");



for(let Select of dropdowns){
       for(currcode in countryList){
       let newOption = document.createElement("option");
       newOption.innerText = currcode;
       newOption.value = currcode;
       if(Select.name ==="from" && currcode ==="USD"){
        newOption.selected = "selected"
       } else if(Select.name ==="to" && currcode ==="INR"){
        newOption.selected = "selected"
       }
        Select.append(newOption);
}
Select.addEventListener("change",(evt) =>{
       flagupdate(evt.target);
       updateExchangeRate();
})
}

const flagupdate = (element)=>{
      let currCode = element.value;
    //    console.log(currCode);
      let countryCode =  countryList[currCode]
    //   console.log(countryCode)
          let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`
         let img =  element.parentElement.querySelector("img");
            img.src = newsrc;

    }
    const updateExchangeRate = async () => {
        let amount = document.querySelector(".amount input");
        let amtval = amount.value;
        
        if (amtval === "" || amtval <= 0) {
            amtval = 1;
            amount.value = "1";
        }

        try {
            // Show loading state
            btn.disabled = true;
            btn.innerText = "Loading...";
            msg.innerText = "Fetching exchange rate...";
            
            const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
            let response = await fetch(URL);
            
            if (!response.ok) {
                throw new Error("Failed to fetch exchange rates");
            }
            
            let data = await response.json();
            let rates = data[fromCurr.value.toLowerCase()];
            let rate = rates[toCurr.value.toLowerCase()];

            if (!rate) {
                throw new Error("Exchange rate not available");
            }

            let finalAmount = (amtval * rate).toFixed(2);
            msg.innerText = `${amtval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
        } catch (error) {
            msg.innerText = `Error: ${error.message}`;
            console.error("Exchange rate error:", error);
        } finally {
            btn.disabled = false;
            btn.innerText = "Get Exchange Rate";
        }
    };

    btn.addEventListener("click", (evt) => {
        evt.preventDefault();
        updateExchangeRate();
    });

    // Update exchange rate on page load
    window.addEventListener("load", () => {
        updateExchangeRate();
    });
