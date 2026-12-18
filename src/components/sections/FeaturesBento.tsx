import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Monitor, Moon, Music2, ShieldCheck, Smartphone, Tv } from 'lucide-react'
import { Count, Connector, Meter, Phone, Stage, States, Text, useReducedMotion } from '@/kit'
import type { Act, Rect } from '@/kit'
import './features-bento.css'

// Tile plan (references/bento.md): one hero UI, one stat, one component, one
// diagram, one statement. Each picture is its own Stage at 1:1; the copy is
// page text. Each tile plays one beat once as the grid scrolls in.
//
//   Tile       Span   Kind       The one thing                    Moves
//   Skip       2 x 1  Hero UI    a sponsor segment skipped        the "Skipped" pill lands
//   Themes     1 x 1  Stat       "27 themes"                      counts up
//   Sleep      1 x 1  Component  a 30 minute sleep timer          the bar fills
//   Sync       1 x 1  Diagram    phone linked to TV and desktop   the lines draw in
//   Private    1 x 1  Statement  no account, no tracking          still

const STEP = 110
const LEAD = 450

type Beat = { on: boolean }
const before: Beat = { on: false }
const after: Beat = { on: true }
const beat = (i: number) => async (a: Act<Beat>) => {
    await a.wait(LEAD + i * STEP)
    await a.set({ on: true })
}

function Tile({ area, title, children, picture, dark }: { area: string; title: ReactNode; children?: ReactNode; picture?: ReactNode; dark?: boolean }) {
    return (
        <section
            className={`fb-tile fb-tile--${area}`}
            data-dark={dark || undefined}
            onPointerMove={e => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
            }}
        >
            {title ? <p className="fb-copy">{title} {children}</p> : children}
            {picture}
        </section>
    )
}

function useInView<T extends Element>(delay: number) {
    const ref = useRef<T>(null)
    const [seen, setSeen] = useState(false)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        let t = 0
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return
            io.disconnect()
            t = window.setTimeout(() => setSeen(true), delay)
        }, { threshold: 0.4 })
        io.observe(el)
        return () => { io.disconnect(); clearTimeout(t) }
    }, [delay])
    return [ref, seen] as const
}

/* Hero: the real video player, a skip landing on it, a clickbait title corrected */
function Skip() {
    return (
        <Tile
            area="hero"
            title={<b>Skips the sponsors for you.</b>}
            picture={
                <div className="fb-picture fb-picture--hero">
                    <Stage<Beat>
                        width={540}
                        height={310}
                        compact={{ below: 480, width: 340, height: 300 }}
                        theme="dark"
                        accent="#ff2a2a"
                        initial={before}
                        poster={after}
                        play="once"
                        script={beat(0)}
                        className="fb-stage"
                    >
                        {(s, _rect, layout) => (
                            <>
                                <Phone width={250} frame="pro" dark className="fb-phone" data-layout={layout}>
                                    <img className="fb-shot" src="/screenshots/VideoPlayer.webp" alt="" width={575} height={1280} />
                                </Phone>
                                <span className="fb-skip" data-on={s.on || undefined}>
                                    <span className="fb-skip-dot" />
                                    <States
                                        value={s.on ? 'done' : 'wait'}
                                        states={{ wait: 'Sponsor ahead', done: 'Skipped sponsor · 0:48' }}
                                    />
                                </span>
                                {layout !== 'compact' && (
                                    <span className="fb-title-card" data-on={s.on || undefined}>
                                        <span className="fb-title-kicker">DeArrow</span>
                                        <span className="fb-title-old">You won&rsquo;t believe this squirrel</span>
                                        <span className="fb-title-new">
                                            <States
                                                value={s.on ? 'done' : 'wait'}
                                                states={{ wait: 'Community title loading', done: 'Big Buck Bunny (2008)' }}
                                            />
                                        </span>
                                    </span>
                                )}
                            </>
                        )}
                    </Stage>
                </div>
            }
        >
            SponsorBlock, DeArrow and real dislike counts, built in.
        </Tile>
    )
}

/* Stat */
function Themes() {
    const reduced = useReducedMotion()
    const [ref, seen] = useInView<HTMLDivElement>(LEAD + STEP)
    return (
        <Tile area="stat" dark title={null}>
            <div ref={ref} className="fb-stat">
                <span className="fb-stat-lead">Make it yours with</span>
                <span className="fb-stat-number">
                    <Count value={seen || reduced ? 27 : 0} duration={1100} />
                    <span className="fb-stat-unit"> themes</span>
                </span>
                <span className="fb-stat-label">Catppuccin, Dracula, Tokyo Night, plus colors from your wallpaper.</span>
            </div>
        </Tile>
    )
}

/* Equalizer: a parametric curve settling in */
const EQ_FLAT = [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]
const EQ_SET = [0.78, 0.66, 0.5, 0.42, 0.58, 0.74, 0.62]
const EQ_LABELS = ['60', '150', '400', '1k', '2.4k', '6k', '12k']

function Equalizer() {
    return (
        <Tile
            area="eq"
            title={<b>Shape the sound.</b>}
            picture={
                <div className="fb-picture fb-picture--centered">
                    <Stage<Beat> width={300} height={190} theme="dark" accent="#ff2a2a" initial={before} poster={after} play="once" script={beat(1)} className="fb-stage">
                        {(s) => (
                            <div className="fb-eq">
                                {(s.on ? EQ_SET : EQ_FLAT).map((v, i) => (
                                    <span key={i} className="fb-eq-col">
                                        <span className="fb-eq-track">
                                            <span className="fb-eq-fill" style={{ height: `${v * 100}%`, transitionDelay: `${i * 60}ms` }} />
                                        </span>
                                        <span className="fb-eq-label">{EQ_LABELS[i]}</span>
                                    </span>
                                ))}
                            </div>
                        )}
                    </Stage>
                </div>
            }
        >
            Parametric EQ, band by band.
        </Tile>
    )
}

/* Lyrics: the current line moves down the page */
type LyricBeat = { line: number }
const LYRICS = ['Hold the night a little longer', 'Let the quiet carry us home', 'Every light is on the way']

function Lyrics() {
    return (
        <Tile
            area="lyrics"
            title={<b>Lyrics in time.</b>}
            picture={
                <div className="fb-picture fb-picture--centered">
                    <Stage<LyricBeat>
                        width={300}
                        height={190}
                        theme="dark"
                        accent="#ff2a2a"
                        initial={{ line: 0 }}
                        poster={{ line: 1 }}
                        play="once"
                        script={async a => {
                            await a.wait(LEAD + 2 * STEP)
                            await a.set({ line: 1 })
                            await a.wait(1500)
                            await a.set({ line: 2 })
                        }}
                        className="fb-stage"
                    >
                        {s => (
                            <div className="fb-lyrics">
                                <span className="fb-lyrics-head"><Music2 size={14} aria-hidden /> Now playing</span>
                                {LYRICS.map((l, i) => (
                                    <span key={l} className="fb-lyric" data-state={i === s.line ? 'on' : i < s.line ? 'past' : 'next'}>{l}</span>
                                ))}
                            </div>
                        )}
                    </Stage>
                </div>
            }
        >
            Synced lyrics that scroll with the song.
        </Tile>
    )
}

/* Component */
function Sleep() {
    return (
        <Tile
            area="sleep"
            title={<b>Sleep timer.</b>}
            picture={
                <div className="fb-picture fb-picture--centered">
                    <Stage<Beat> width={300} height={190} theme="dark" accent="#ff2a2a" initial={before} poster={after} play="once" script={beat(3)} className="fb-stage">
                        {(s) => (
                            <div className="fb-timer">
                                <span className="fb-timer-head">
                                    <Moon size={16} aria-hidden />
                                    <Text>Stop playback in</Text>
                                </span>
                                <span className="fb-timer-value">30 min</span>
                                <Meter value={s.on ? 0.62 : 0.04} className="fb-meter" />
                            </div>
                        )}
                    </Stage>
                </div>
            }
        >
            Stop playback after 5 to 120 minutes.
        </Tile>
    )
}

/* Diagram */
function Sync() {
    return (
        <Tile
            area="sync"
            title={<b>One Flow, every screen.</b>}
            picture={
                <div className="fb-picture fb-picture--centered">
                    <Stage<Beat> width={300} height={190} theme="dark" accent="#ff2a2a" initial={before} poster={after} play="once" script={beat(4)} className="fb-stage">
                        {(s, rect) => {
                            const right = (r: Rect) => ({ x: r.x + r.width, y: r.y + r.height / 2 })
                            const left = (r: Rect) => ({ x: r.x, y: r.y + r.height / 2 })
                            const from = rect('phone')
                            return (
                                <>
                                    <span className="fb-node fb-node--phone" data-target="phone"><Smartphone size={22} aria-hidden /></span>
                                    <span className="fb-node fb-node--tv" data-target="tv"><Tv size={22} aria-hidden /></span>
                                    <span className="fb-node fb-node--desk" data-target="desk"><Monitor size={22} aria-hidden /></span>
                                    {from && ['tv', 'desk'].map(id => {
                                        const to = rect(id)
                                        return to ? <Connector key={id} from={right(from)} to={left(to)} route="step" show={s.on} className="fb-line" /> : null
                                    })}
                                </>
                            )
                        }}
                    </Stage>
                </div>
            }
        >
            Android TV, desktop and widgets, synced over local Wi-Fi.
        </Tile>
    )
}

/* Statement */
function Private() {
    return (
        <Tile area="private" title={null}>
            <div className="fb-statement">
                <ShieldCheck size={28} className="fb-statement-icon" aria-hidden />
                <p className="fb-statement-text">
                    <b>No account. No tracking.</b> No Google sign-in, no ads, no analytics.
                </p>
            </div>
        </Tile>
    )
}

export function FeaturesBento() {
    return (
        <div className="flow-bento">
            <div className="fb-grid">
                <Skip />
                <Themes />
                <Equalizer />
                <Lyrics />
                <Sleep />
                <Sync />
                <Private />
            </div>
        </div>
    )
}

export default FeaturesBento
