const gameBoard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];
    return {board};


})();


const displayController = (() => {
    let currentPlayer = "one";
    let winner = "";

    const renderResult = (draw, winner) => {
        const header = document.getElementById("header");

        if (!header) return;

        header.textContent = "";

        const resultDisplay = document.createElement("h1");
        resultDisplay.classList.add("result-display");

        if (draw) {
            resultDisplay.textContent = "The game ended in a tie"
        } else {
            resultDisplay.textContent = `The winner is ${winner}`;
        }

        header.appendChild(resultDisplay);

    }

    

    const renderBoard = () => {
   console.log("Board");
   console.log(gameBoard.board.slice(0, 3));
   console.log(gameBoard.board.slice(3, 6));
   console.log(gameBoard.board.slice(6, 9));

   const board = document.getElementById("game-board");

   if (!board) return;

    board.textContent = "";

   for (let i=0; i < gameBoard.board.length; i++) {

    const cell = gameBoard.board[i];

    const boardCell = document.createElement("div");
        boardCell.classList.add("board-cell");

    const cellButton = document.createElement("button");

    cellButton.textContent = cell;
    cellButton.addEventListener("click", () => {
        playRound(i);
    })

    boardCell.appendChild(cellButton);
    board.appendChild(boardCell);


   }
};

    const playRound = ((coordinates) => {
        if (checkGameWin() || checkDraw()) {
            console.log("The game is already over")
            return;
        }
        if (gameBoard.board[coordinates] !== "") {
            console.log ("That coordinate isn't empty!")
            return;
        }
        if (currentPlayer === "one") {
            gameBoard.board[coordinates] = "X";
            if (checkGameWin()) {
                console.log("The winner is player one")
                renderResult(false, "player one");
            } else if (checkDraw()) {
                console.log("The game ended in a tie")
                renderResult(true, "");
            }
            
            currentPlayer = "two";
        } else {
            gameBoard.board[coordinates] = "O";
            if (checkGameWin()) {
                console.log("The winner is player two")
                renderResult(false, "player two");
            } else if (checkDraw()) {
                console.log("The game ended in a tie")
                renderResult(true, "");
            }

            currentPlayer = "one";

        }
        renderBoard();
    });

    const checkGameWin = (() => {

        /* horizontal win checks */

        if (gameBoard.board[0] !== "" && 
             gameBoard.board[0] === gameBoard.board[1] &&
             gameBoard.board[1] === gameBoard.board[2]) {
                winner = gameBoard.board[0];
                return true;
        } else if (gameBoard.board[3] !== "" && 
             gameBoard.board[3] === gameBoard.board[4] &&
             gameBoard.board[4] === gameBoard.board[5]) {
                winner = gameBoard.board[3];
                return true;
        } else if (gameBoard.board[6] !== "" && 
             gameBoard.board[6] === gameBoard.board[7] &&
             gameBoard.board[7] === gameBoard.board[8]) {
                winner = gameBoard.board[6];
                return true;

        /* vertical win checks */

        } else if (gameBoard.board[0] !== "" && 
             gameBoard.board[0] === gameBoard.board[3] &&
             gameBoard.board[3] === gameBoard.board[6]) {
                winner = gameBoard.board[0];
                return true;
        } else if (gameBoard.board[1] !== "" && 
             gameBoard.board[1] === gameBoard.board[4] &&
             gameBoard.board[4] === gameBoard.board[7]) {
                winner = gameBoard.board[1];
                return true;
        } else if (gameBoard.board[2] !== "" && 
             gameBoard.board[2] === gameBoard.board[5] &&
             gameBoard.board[5] === gameBoard.board[8]) {
                winner = gameBoard.board[2];
                return true;
                
        /* diagonal win checks */

        } else if (gameBoard.board[0] !== "" && 
             gameBoard.board[0] === gameBoard.board[4] &&
             gameBoard.board[4] === gameBoard.board[8]) {
                winner = gameBoard.board[0];
                return true;
        } else if (gameBoard.board[2] !== "" && 
             gameBoard.board[2] === gameBoard.board[4] &&
             gameBoard.board[4] === gameBoard.board[6]) {
                winner = gameBoard.board[2];
                return true;
        } else {
            return false;
        }
    })

    const checkDraw = (() => {
        return !checkGameWin() && gameBoard.board.every(cell => cell !== "");

    });

    return {currentPlayer, winner, checkGameWin, checkDraw, renderBoard, playRound};


})(); 


function restart() {
    gameBoard.board = ["", "", "", "", "", "", "", "", ""];
    displayController.renderBoard();
    const header = document.getElementById("header");

        if (!header) return;

    header.textContent = "";
}


displayController.renderBoard();