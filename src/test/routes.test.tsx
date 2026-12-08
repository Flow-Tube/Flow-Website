import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '@/App'

const routes = ['/', '/about', '/how-it-works', '/download', '/patrons', '/changelog', '/privacy', '/dmca', '/does-not-exist']

describe('routes', () => {
    it.each(routes)('%s renders without crashing', (path) => {
        const { container } = render(
            <MemoryRouter initialEntries={[path]}>
                <App />
            </MemoryRouter>,
        )
        expect(container.querySelector('h1, h2')).not.toBeNull()
    })
})
