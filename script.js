let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let magcontainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg");

let turnO  = true;
const winpattern  = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    turn0 = true;
    enableBoxes();
    magcontainer.classList.add("hide");
};

boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        console.log("box was clicked");
        if(turnO){
            box.innerText="O";
            turnO = false;
        }else{
            box.innerText="X"
            turnO= true;
        }
        box.disabled = true;
        checkWinner();
    });
});

const disableBox = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const  enableBoxes= () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showwinner = (winner)=>{
    msg.innerText = `Congratulation , winner is ${winner}`;
    magcontainer.classList.remove("hide");
    disableBox();
}

const checkWinner = ()=> {
    for(let patter of winpattern){
        let pos1Val = boxes[patter[0]].innerText;
        let pos2Val = boxes[patter[1]].innerText;
        let pos3Val = boxes[patter[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val=== pos3Val){
                console.log("winner");
                showwinner(pos1Val);
            }
        }
    }
}
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);