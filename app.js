let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#newGamebtn");
let newmsgcontainer=document.querySelector(".msg-container");
let newmsg=document.querySelector("#msg");
let turnO=true;
let count=0;
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
  ];
  
    boxes.forEach((box) => {
            box.addEventListener("click", () => {
              if (turnO) {
                //playerO
                box.innerText = "O";
                turnO = false;
              } else {
                //playerX
                box.innerText = "X";
                turnO = true;
              }
              box.disabled = true;
              count++;
              let iswinner=checkwinner();
              if(count===9 && !iswinner){
                gamedraw();
              }
    })

  });

const resetgame=()=>{
  turnO=true;
  enableboxes();
  count=0;
  newmsgcontainer.classList.add("hide");
}

const disableboxes=()=>{
  for(let box of boxes){
    box.disabled=true;
  }
};

const enableboxes=()=>{
  for(let box of boxes){
    box.disabled=false;
    box.innerText="";
  }
};


const showwinner=(winner)=>{
  newmsg.innerText=`Congratulations Winner is ${winner}`;
  newmsgcontainer.classList.remove("hide");
  disableboxes();
}

const gamedraw=()=>{
  newmsg.innerText="Game is drawn";
  newmsgcontainer.classList.remove("hide");
  disableboxes();
}
const checkwinner=()=>{
    for(let pattern of winPatterns){
        let posval1=boxes[pattern[0]].innerText;
        let posval2=boxes[pattern[1]].innerText;
        let posval3=boxes[pattern[2]].innerText;

        if(posval1!="" && posval2!="" && posval3!=""){
            if(posval1===posval2 && posval2===posval3){
                showwinner(posval1);
                return true;
               
            }
        }

    }
}
newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);