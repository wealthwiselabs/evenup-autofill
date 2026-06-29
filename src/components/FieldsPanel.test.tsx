import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { FieldsPanel } from './FieldsPanel'
import { useCaseStore } from '../store/useCaseStore'
import { POLICY_LIMIT_ID } from '../data/averyMonroe'

beforeEach(() => useCaseStore.getState().reset())

describe('FieldsPanel', () => {
  it('bulk-approve bar reads 14 after Policy Limit is confirmed', async () => {
    const user = userEvent.setup()
    useCaseStore.getState().confirmField(POLICY_LIMIT_ID)
    render(<FieldsPanel />)
    expect(screen.getByRole('button', { name: /approve 14 clean fields/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /approve 14 clean fields/i }))
    // after bulk approve, the bar disappears (0 clean left)
    expect(screen.queryByRole('button', { name: /approve .* clean fields/i })).not.toBeInTheDocument()
  })

  it('[Needs review] filter hides calm rows', async () => {
    const user = userEvent.setup()
    render(<FieldsPanel />)
    expect(screen.getByText('Incident Summary')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /needs review/i }))
    expect(screen.queryByText('Incident Summary')).not.toBeInTheDocument()
    expect(screen.getByText('Liability Conclusion')).toBeInTheDocument()
  })
})
