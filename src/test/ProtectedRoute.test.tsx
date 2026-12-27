import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import { AuthProvider } from '../context/AuthContext'
import ProtectedRoute from '../components/ProtectedRoute'

function renderRoute(role?: 'admin' | 'employee', adminOnly = false) {
  if (role) {
    localStorage.setItem('token', 'test-token')
    localStorage.setItem('user', JSON.stringify({
      name: 'Test User',
      role
    }))
  }

  render(
    <MemoryRouter initialEntries={['/protected']}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<p>Login Page</p>} />
          <Route path="/dashboard" element={<p>Dashboard Page</p>} />
          <Route path="/protected" element={
            <ProtectedRoute adminOnly={adminOnly}>
              <p>Protected Content</p>
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  )
}

describe('ProtectedRoute', () => {
  it('redirects unauthenticated users to login', () => {
    renderRoute()
    expect(screen.getByText('Login Page')).toBeInTheDocument()
  })

  it('allows authenticated employees', () => {
    renderRoute('employee')
    expect(screen.getByText('Protected Content')).toBeInTheDocument()
  })

  it('blocks employees from admin routes', () => {
    renderRoute('employee', true)
    expect(screen.getByText('Dashboard Page')).toBeInTheDocument()
  })

  it('allows administrators into admin routes', () => {
    renderRoute('admin', true)
    expect(screen.getByText('Protected Content')).toBeInTheDocument()
  })
})
