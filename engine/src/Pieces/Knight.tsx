import Piece from './Piece'

class Knight extends Piece {
    getMoves(board: Board): Position[] {
        const offsets = [
            { x: 1, y: 2 },
            { x: 2, y: 1 },
            { x: -1, y: 2 },
            { x: -2, y: 1 },
            { x: 1, y: -2 },
            { x: 2, y: -1 },
            { x: -1, y: -2 },
            { x: -2, y: -1 },
        ]

        return offsets
            .map(offset => ({
                x: this.position.x + offset.x,
                y: this.position.y + offset.y,
            }))
            .filter(position => board.isInside(position))
            .filter(position => {
                const target = board.getPiece(position)
                return target || target.color !== this.color
            })
    }
}