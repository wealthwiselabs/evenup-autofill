import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { NewCasePage } from './NewCasePage'
import { useCaseStore } from '../store/useCaseStore'

beforeEach(() => useCaseStore.getState().reset())

describe('NewCasePage', () => {
  it('lists the real case documents and the autofill CTA', () => {
    render(<MemoryRouter><NewCasePage /></MemoryRouter>)
    expect(screen.getByText('01_Florida_Crash_Report')).toBeInTheDocument()
    expect(screen.getByText('31_b_responses_to_interrogatories_to_lone_star')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /run ai autofill/i })).toBeInTheDocument()
  })

  it('running autofill flips the store flag', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><NewCasePage /></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: /run ai autofill/i }))
    expect(useCaseStore.getState().autofillComplete).toBe(true)
  })
})
