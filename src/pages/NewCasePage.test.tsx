import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { NewCasePage } from './NewCasePage'
import { useCaseStore } from '../store/useCaseStore'

beforeEach(() => useCaseStore.getState().reset())

describe('NewCasePage wizard', () => {
  it('step 1 lists the real case documents and a detect-types CTA', () => {
    render(<MemoryRouter><NewCasePage /></MemoryRouter>)
    expect(screen.getByText('01_Florida_Crash_Report')).toBeInTheDocument()
    expect(screen.getByText('31_b_responses_to_interrogatories_to_lone_star')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /detect document types/i })).toBeInTheDocument()
  })

  it('walks add docs → detect/confirm types → review details → create case (flips the autofill flag)', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><NewCasePage /></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: /detect document types/i }))
    // after the "detecting…" pass, the type-confirm step appears
    await user.click(await screen.findByRole('button', { name: /confirm types/i }))
    // review step exposes AI-generated, editable case details
    expect(screen.getByText(/ai-generated/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /create case/i }))
    expect(useCaseStore.getState().autofillComplete).toBe(true)
  })
})
