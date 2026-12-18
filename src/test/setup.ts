// jsdom has no layout engine, so stub the browser APIs the animated parts use.
class Noop {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return [] }
}
Object.assign(globalThis, { ResizeObserver: Noop, IntersectionObserver: Noop })

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
        matches: false,
        media: query,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
        dispatchEvent: () => false,
        onchange: null,
    }),
})

window.scrollTo = () => {}
globalThis.fetch = (() => Promise.reject(new Error('network disabled in tests'))) as typeof fetch
