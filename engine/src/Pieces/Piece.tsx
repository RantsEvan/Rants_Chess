type Color = "white" | "black"
type Position = { x: number; y: number }

abstract class Piece {
    constructor(
        public readonly color: Color,
        public position: Position
    ) {}

    abstract getMoves(board: Board): Position[]
}

export default Piece