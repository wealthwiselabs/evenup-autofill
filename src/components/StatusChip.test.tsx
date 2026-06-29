import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StatusChip } from './StatusChip'

describe('StatusChip', () => {
  it('renders human-readable labels per status', () => {
    render(<StatusChip status="auto_accepted" />)
    expect(screen.getByText(/auto-accepted/i)).toBeInTheDocument()
  })
  it('renders the conflict label', () => {
    render(<StatusChip status="conflict" />)
    expect(screen.getByText(/conflict/i)).toBeInTheDocument()
  })
})
