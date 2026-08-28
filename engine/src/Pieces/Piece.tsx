abstract class  Piece {
    public constructor(public color: "white" | "black", public position = { x: 0, y: 0 }) {
    }
}


export default Piece