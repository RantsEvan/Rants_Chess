import ChessBoard from '../components/chess/ChessBoard'

function GamePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen items-center justify-center p-8">
        <ChessBoard />
      </div>
    </main>
  )
}

export default GamePage