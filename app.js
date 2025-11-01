let baseUrl="https://v6.exchangerate-api.com/v6/b57adc53f14b3215d62b3255/latest";
let dropdowns=document.querySelectorAll(".dropdowns");
let btn=document.querySelector("#btn");
let fromCurr=document.querySelector(".from select");
let toCurr=document.querySelector(".to select");
let result=document.querySelector("#result");
for(let select of dropdowns){
    for(code in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=code;
        newOption.value=code;
if(select.name==="from"&&code==="USD"){
    newOption.selected="selected";
}
if(select.name==="to"&&code==="INR"){
    newOption.selected="selected";
}
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
let currCode=select.value;
changeFlag(evt.target);
    });
}
let changeFlag=(event)=>{
let currCode=event.value;
let countryCode=countryList[currCode];
let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
let img=event.parentElement.querySelector("img");
img.src=newSrc;
}
let getRate= async (evt)=>{
evt.preventDefault();
let amount=document.querySelector("#input").value;
let url=`${baseUrl}/${fromCurr.value}`;
let response=await fetch(url);
let data= await response.json();
let obj= data.conversion_rates;
result.innerText=`${amount} ${fromCurr.value}=${obj[`${toCurr.value}`]*amount} ${toCurr.value}`;
}

btn.addEventListener("click",getRate);

window.addEventListener("load",getRate)