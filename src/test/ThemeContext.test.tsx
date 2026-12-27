import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ThemeProvider, useTheme } from '../context/ThemeContext'

function ThemeButton() {
  const { dark, toggleTheme } = useTheme()
  return (
    <button onClick={toggleTheme}>
      {dark ? 'Dark' : 'Light'}
    </button>
  )
}

describe('ThemeContext', () => {
  it('defaults to dark mode', () => {
    render(<ThemeProvider><ThemeButton /></ThemeProvider>)
    expect(screen.getByRole('button')).toHaveTextContent('Dark')
  })

  it('toggles and saves light mode', () => {
    render(<ThemeProvider><ThemeButton /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('Light')
    expect(localStorage.getItem('theme')).toBe('light')
  })

  it('restores the saved theme', () => {
    localStorage.setItem('theme', 'light')
    render(<ThemeProvider><ThemeButton /></ThemeProvider>)
    expect(screen.getByRole('button')).toHaveTextContent('Light')
  })
})
