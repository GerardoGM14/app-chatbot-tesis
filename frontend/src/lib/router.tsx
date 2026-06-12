// src/lib/router.tsx
// Wrapper sobre react-router-dom que mantiene la API del prototipo: useRouter() devuelve { path, navigate, role, params }
// Esto evita tener que reescribir cada llamada en las páginas migradas.

import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

type Role = 'superadmin' | 'admin' | 'worker' | null

type RouterCtxValue = {
  path: string
  navigate: (to: string) => void
  role: Role
  params: Record<string, string | undefined>
}

const RouterCtx = createContext<RouterCtxValue>({
  path: '/login',
  navigate: () => {},
  role: null,
  params: {},
})

export function useRouter() {
  return useContext(RouterCtx)
}

export function RouterCompatProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigateFn = useNavigate()
  const params = useParams()
  const path = location.pathname

  const role: Role = useMemo(() => {
    if (path.startsWith('/superadmin')) return 'superadmin'
    if (path.startsWith('/admin')) return 'admin'
    if (path.startsWith('/worker')) return 'worker'
    return null
  }, [path])

  const value = useMemo<RouterCtxValue>(
    () => ({
      path,
      navigate: (to: string) => navigateFn(to.startsWith('#') ? to.slice(1) : to),
      role,
      params: params as Record<string, string | undefined>,
    }),
    [path, navigateFn, role, params],
  )

  return <RouterCtx.Provider value={value}>{children}</RouterCtx.Provider>
}

export default useRouter
