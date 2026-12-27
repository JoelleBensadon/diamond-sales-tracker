import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import DiamondImage from '../components/DiamondImage'

describe('DiamondImage', () => {
  it('displays a round diamond', () => {
    render(<DiamondImage shape="Round" color="D" />)
    expect(screen.getByRole('img')).toHaveAttribute(
      'src', '/diamonds/round.jpg'
    )
  })

  it('displays a pink cushion diamond', () => {
    render(<DiamondImage shape="Cushion" color="Pink" />)
    expect(screen.getByRole('img')).toHaveAttribute(
      'src', '/diamonds/pink-cushion.jpg'
    )
  })

  it('displays a blue heart diamond', () => {
    render(<DiamondImage shape="Heart" color="Blue" />)
    expect(screen.getByRole('img')).toHaveAttribute(
      'src', '/diamonds/blue-heart.jpg'
    )
  })

  it('displays a yellow radiant diamond', () => {
    render(<DiamondImage shape="Radiant" color="Yellow" />)
    expect(screen.getByRole('img')).toHaveAttribute(
      'src', '/diamonds/yellow-radiant.jpg'
    )
  })
})
