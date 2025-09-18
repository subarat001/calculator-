const keys = document.querySelectorAll(".key");
const ans = document.querySelector("#answers");

//figerout which button was clicked by usser
keys.forEach((sins) => {
  sins.addEventListener("click", () => {
    const id1 = sins.getAttribute("id");
    findingEliment(id1);
  });
});

//For showing The answer out input 
const findingEliment = (id1) => {
  let num = []; 
  if (id1 === "EC") {
    ans.innerText = " ";
  }else if(CheckAlphanumeric(id1)){
    num.push(parseInt(id1))
  }else if(id1 === "="){
    ans.innerText = Result();
  }else{
    
  }
};

// checking if the number or not 

const CheckAlphanumeric = (n) => {
  if( parseInt(n) >= 0 && parseInt(n) <= 9){
    return true ; 
  }else {
    return false ;
  }
};

