let boxes = document.querySelectorAll(".box");
let resetButt = document.querySelector(".reset");
let winnerp = document.querySelector(".pwinner");
let winner  = document.querySelector(".winner");
let newgame = document.querySelector(".newgame");
const winPattern = [[0,1,2],[3,4,5] ,[6, 7, 8],[0, 3, 6], [1, 4, 7],[2, 5, 8], [2, 4, 6],[0,4,8]];
let turno = true;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        
        if(turno){
            box.innerText = "o";
            turno= false;
        
        }
        else{
            box.innerText = "X";
            turno= true;
        }
        box.disabled = true;
        checkwinner();

    })

})
 
  const resetgame =() =>{
    turno =true;
    for( let box of boxes){
        box.innerText = "";
        box.disabled =false;
        winner.classList.add("hide");
    }
  }
const printwinnwe = (winnerx) =>{
   winnerp.innerText = ` winner is ${winnerx}`;
   winner.classList.remove("hide");

}

const checkwinner = () => 
{
for ( let pattern of winPattern) 
{   
    let val1 = boxes[pattern[0]].innerText;
    let val2= boxes[pattern[1]].innerText;
    let val3 = boxes[pattern[2]].innerText;
    if(val1 != "" && val2 != ""&& val3 != ""){
        if(val1===val2 && val2=== val3){
            printwinnwe(val1);
            for ( let box of boxes){
             box.disabled = true;
             return 1;
             
            }
        }

        
    }if ([...boxes].every(box => box.innerText !== "")) {
        draw();
    }
    
}

    
    
}


resetButt.addEventListener("click", resetgame);
newgame.addEventListener("click", resetgame);
const draw = () => {
winnerp.innerText = "draw";
winner.classList.remove("hide");
}