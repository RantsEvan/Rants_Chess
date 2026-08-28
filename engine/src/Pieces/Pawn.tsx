import Piece from './Piece'

class Pawn extends Piece {
    movePiece() {
        if (this.color === "white" && this.position.y <= 7) {
            this.position.y ++
            console.log(a2.position.y)
        }
        else {
            console.log("illegal move")
        }
    }
}

let a2 = new Pawn("white")
console.log(a2.color, a2.position) 
a2.movePiece()
a2.movePiece()
a2.movePiece()
a2.movePiece()
a2.movePiece()
a2.movePiece()
a2.movePiece()
a2.movePiece()
a2.movePiece()

console.log(a2.color, a2.position) 