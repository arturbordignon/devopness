import { render, screen } from 'tests-utils/custom-render'

import { BannerNotFoundContent } from './index'

describe('BannerNotFoundContent', () => {
  it('shows accessible not-found copy without operation status chips', () => {
    render(<BannerNotFoundContent />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Page not found' })
    ).toHaveFocus()
    expect(screen.queryByText(/failed/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/action/i)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go home' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go back' })).toBeInTheDocument()
  })
})
