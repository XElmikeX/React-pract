export function guardarLocal({board,turn}){
    window.localStorage.setItem('board',JSON.stringify(board))
    window.localStorage.setItem('turn',turn)
}

export function resetGameLocal(){
    window.localStorage.removeItem('board')
    window.localStorage.removeItem('turn')
}