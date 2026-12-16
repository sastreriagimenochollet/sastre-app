import { useState } from 'react'
import { useSesion } from '../lib/sesion'

export default function Login() {
  const { entrar } = useSesion()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(e) {
    e.preventDefault()
    setError('')
    setEnviando(true)
    const { error } = await entrar(email.trim(), password)
    setEnviando(false)
    if (error) setError('Correo o contraseña incorrectos.')
  }

  const caja = 'w-full bg-white border border-bronce-100 rounded-lg px-3 py-3 text-sm outline-none focus:border-bronce-300'
  return (
    <div className="min-h-screen textura-lino flex items-center justify-center px-5">
      <form onSubmit={enviar} className="w-full max-w-sm bg-white rounded-card border border-bronce-100 p-6 space-y-3 shadow-sm">
        <h1 className="font-serif text-2xl text-tinta text-center mb-2">Sastrería</h1>
        <input type="email" autoComplete="username" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} className={caja} required />
        <input type="password" autoComplete="current-password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className={caja} required />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={enviando} className="w-full py-3 rounded-lg text-white font-medium disabled:opacity-60" style={{ backgroundColor: '#7C9473' }}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}
