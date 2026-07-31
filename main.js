
function populateBoard(size){

    let board = document.querySelector(".board");

    board.style.gridTemplateColumns(`repeat(${size},1fr)`);
    board.style.gridTemplateRows(`repeat(${size},1fr)`);

    let amount= size*size;
    for(i=0; i<amount; i++){
        

    }

}
