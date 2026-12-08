import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const SRC = join(__dirname, '..')

function walk(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const full = join(dir, name)
        return statSync(full).isDirectory() ? walk(full) : [full]
    })
}

const ours = walk(SRC).filter((f) => /\.(tsx?|css)$/.test(f) && !f.includes(`${join(SRC, 'kit')}`) && !f.includes(`${join(SRC, 'test')}`))

describe('design rules', () => {
    it('uses no emoji anywhere in the site source', () => {
        const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u
        const offenders = ours.filter((f) => emoji.test(readFileSync(f, 'utf8')))
        expect(offenders).toEqual([])
    })

    it('uses Mona Sans as the only font family', () => {
        const fontFamily = /font-family:\s*([^;]+);/g
        const offenders: string[] = []
        for (const f of ours.filter((x) => x.endsWith('.css'))) {
            for (const m of readFileSync(f, 'utf8').matchAll(fontFamily)) {
                if (!/Mona Sans|var\(--font/.test(m[1])) offenders.push(`${f}: ${m[1]}`)
            }
        }
        expect(offenders).toEqual([])
    })
})
