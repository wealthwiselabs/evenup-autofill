import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { SmartFieldRow } from './SmartFieldRow'
import { useCaseStore } from '../store/useCaseStore'
import { POLICY_LIMIT_ID, POLICY_NUMBER_ID } from '../data/averyMonroe'

const field = (id: string) => useCaseStore.getState().fields.find((f) => f.id === id)!
beforeEach(() => useCaseStore.getState().reset())

describe('SmartFieldRow — citation peek (moment 2)', () => {
  it('confirms a fact in one click from the source peek', async () => {
    const user = userEvent.setup()
    render(<SmartFieldRow field={field(POLICY_LIMIT_ID)} />)
    await user.click(screen.getByRole('button', { name: /policy limit/i }))
    expect(screen.getByText(/31_b_responses_to_interrogatories/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^confirm$/i }))
    expect(field(POLICY_LIMIT_ID).status).toBe('confirmed')
  })
})

describe('SmartFieldRow — inline edit', () => {
  it('edits a field value inline WITHOUT auto-confirming it', async () => {
    const user = userEvent.setup()
    render(<SmartFieldRow field={field('defendant-name')} />)
    await user.click(screen.getByRole('button', { name: /edit value/i }))
    const input = screen.getByRole('textbox', { name: /edit defendant name/i })
    await user.clear(input)
    await user.type(input, 'Lone Star Logistics, LLC')
    await user.click(screen.getByRole('button', { name: /save/i }))
    expect(field('defendant-name').value).toBe('Lone Star Logistics, LLC')
    // editing only changes the value; confirmation stays an explicit, separate step
    expect(field('defendant-name').status).toBe('auto_accepted')
  })
})

describe('SmartFieldRow — conflict resolve (moment 3)', () => {
  it('pre-selects the highest-authority candidate and resolves to it', async () => {
    const user = userEvent.setup()
    render(<SmartFieldRow field={field(POLICY_NUMBER_ID)} />)
    await user.click(screen.getByRole('button', { name: /plaintiff policy/i }))
    // rank-1 candidate value is pre-selected
    const chosen = screen.getByRole('radio', { name: /FL-M524-789-91-611/ }) as HTMLInputElement
    expect(chosen.checked).toBe(true)
    await user.click(screen.getByRole('button', { name: /^resolve$/i }))
    expect(field(POLICY_NUMBER_ID).status).toBe('confirmed')
    expect(field(POLICY_NUMBER_ID).value).toBe('FL-M524-789-91-611')
  })
})
