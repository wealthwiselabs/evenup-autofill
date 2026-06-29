import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { CasePage } from './CasePage'
import { useCaseStore } from '../store/useCaseStore'

beforeEach(() => useCaseStore.getState().reset())
const renderPage = () => render(<MemoryRouter><CasePage /></MemoryRouter>)

describe('CasePage', () => {
  it('moment 5: advancing surfaces investigation fields + the what\'s-new digest', () => {
    // The Advance button plays a timed "extracting…" modal before advancing; this test
    // drives the underlying store transition directly (the modal timing is UI theater).
    renderPage()
    expect(screen.queryByText('Early Medical Packet & Bills')).not.toBeInTheDocument()
    act(() => useCaseStore.getState().advanceStage())
    expect(screen.getByText(/what's new since your last review/i)).toBeInTheDocument()
    expect(screen.getByText('Early Medical Packet & Bills')).toBeInTheDocument()
  })

  it('moment 6: simulating a PT note badges only the 3 treatment fields', async () => {
    const user = userEvent.setup()
    useCaseStore.getState().advanceStage()
    renderPage()
    await user.click(screen.getByRole('button', { name: /simulate new doc/i }))
    const badges = screen.getAllByText('updated')
    expect(badges.length).toBe(3)
    // policy-number and liability-conclusion are intake-only — confirm not rendered
    expect(screen.queryByText('Liability Conclusion')).not.toBeInTheDocument()
    expect(screen.queryByText('Insurance — Plaintiff Policy # (State Farm)')).not.toBeInTheDocument()
  })
})
