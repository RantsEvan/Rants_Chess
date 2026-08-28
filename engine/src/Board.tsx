class Board {
    // eventually I will add conditional logic to this. 
    // Ex: for game modes that allow you to put your king in check, we will not use the isKingInCheck function in getLegalMoves.

    getPiece(position: Position): Piece | null {
        // will handle the player clicking a piece
    }
    

    isInside() {
        // will determine if moves are within the board boundaries
    }

    isKingInCheck(color: Color): boolean {
        // makes sure the players OWN king is not (still) in check after a move
    }

    simulateMove(piece: Piece, destination: Position): Board {    
        // combines previous functions to simulate all potential moves of a selected piece
    } 

    getLegalMoves(piece: Piece): Position[] {
        // only returns legal moves
        return piece
            .getMoves(this)
            .filter(destination => {
                const nextBoard = this.simulateMove(piece, destination)
                return !nextBoard.isKingInCheck(piece.color)
            })
    }


}