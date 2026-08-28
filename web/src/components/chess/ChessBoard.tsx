const BOARD_SIZE = 8

function ChessBoard() {
  return (
    <div className="grid w-full max-w-[900px] grid-cols-8">
      {Array.from({ length: BOARD_SIZE * BOARD_SIZE }).map((_, index) => {
        const row = Math.floor(index / BOARD_SIZE)
        const column = index % BOARD_SIZE

        const isLightSquare = (row + column) % 2 === 0

        return (
          <div
            key={index}
            className={`aspect-square ${
              isLightSquare ? 'bg-stone-200' : 'bg-stone-700'
            }`}
          />
        )
      })}
    </div>
  )
}

export default ChessBoard