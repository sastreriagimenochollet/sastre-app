import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase'

// Sesión + perfil. rol: 'dueno' (todo) | 'taller' (sin importes) | null (sin permisos)
const Ctx = createContext({ cargando: true, usuario: null, rol: null, esDueno: false, esTaller: false })

export function SesionProvider({ children }) {
  const [estado, setEstado] = useState({ cargando: true, usuario: null, rol: null })

  async function resolver(session) {
    const usuario = session?.user ?? null
    if (!usuario) {
      setEstado({ cargando: false, usuario: null, rol: null })
      return
    }
    const { data } = await supabase.rpc('rol_actual')
    setEstado({ cargando: false, usuario, rol: data ?? null })
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => resolver(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((evento, session) => {
      // setTimeout evita bloquear el cliente de auth dentro del callback
      setTimeout(() => resolver(session), 0)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const valor = {
    ...estado,
    esDueno: estado.rol === 'dueno',
    esTaller: estado.rol === 'taller',
    entrar: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    salir: () => supabase.auth.signOut(),
  }
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

export const useSesion = () => useContext(Ctx)
