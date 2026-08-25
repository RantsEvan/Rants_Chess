import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-bold">
          Rants Chess
        </h1>

        <Link
          to="/game"
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
        >
          Start Game
        </Link>
      </div>
    </main>
  )
}

export default HomePage