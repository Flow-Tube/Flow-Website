import { FadeIn } from '@/components/ui/TextReveal'

const mobileScreens = [
    { src: '/screenshots/Shorts.webp', label: 'Shorts' },
    { src: '/screenshots/Music.webp', label: 'Music' },
    { src: '/screenshots/YourTaste.webp', label: 'Your Taste' },
    { src: '/screenshots/Library.webp', label: 'Library' },
    { src: '/screenshots/Playlist.webp', label: 'Playlist' },
    { src: '/screenshots/Artist.webp', label: 'Artist' },
    { src: '/screenshots/Album.webp', label: 'Album' },
    { src: '/screenshots/Channel.webp', label: 'Channel' },
    { src: '/screenshots/Subscriptions.webp', label: 'Subscriptions' },
    { src: '/screenshots/Home.webp', label: 'Home Feed' },
    { src: '/screenshots/VideoPlayer.webp', label: 'Video Player' },
    { src: '/screenshots/MusicPlayer.webp', label: 'Music Player' },
    { src: '/screenshots/Lyrics.webp', label: 'Lyrics' },
]

const desktopScreens = [
    { src: '/screenshots/desktop/Home.webp', label: 'Home' },
    { src: '/screenshots/desktop/Watch.webp', label: 'Video Player' },
    { src: '/screenshots/desktop/Music.webp', label: 'Music' },
    { src: '/screenshots/desktop/MusicPlayer.webp', label: 'Music Player' },
    { src: '/screenshots/desktop/Library.webp', label: 'Library' },
    { src: '/screenshots/desktop/Playlist.webp', label: 'Playlist' },
    { src: '/screenshots/desktop/Artist.webp', label: 'Artist' },
    { src: '/screenshots/desktop/Album.webp', label: 'Album' },
    { src: '/screenshots/desktop/Channel.webp', label: 'Channel' },
    { src: '/screenshots/desktop/Search.webp', label: 'Search' },
    { src: '/screenshots/desktop/Shorts.webp', label: 'Shorts' },
    { src: '/screenshots/desktop/ControlCenter.webp', label: 'Control Center' },
    { src: '/screenshots/desktop/Subs.webp', label: 'Subscriptions' },
]

function StripLabel({ title, note }: { title: string; note: string }) {
    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-baseline justify-between gap-4 mb-6">
            <span className="kicker text-text-secondary">{title}</span>
            <span className="kicker">{note}</span>
        </div>
    )
}

export function AppShowcase() {
    return (
        <section id="showcase" className="py-16 md:py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12 md:mb-16">
                <FadeIn>
                    <p className="kicker mb-4">01 &middot; Every Screen</p>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text-primary mb-6">
                        From pocket to desktop.
                    </h2>
                    <p className="text-lg text-text-secondary max-w-2xl leading-relaxed">
                        The same engine, native everywhere. Flow runs on Android and Android TV today,
                        and the desktop app for Windows, Linux, and macOS, written in Rust
                        on Tauri 2, is in beta.
                    </p>
                </FadeIn>
            </div>

            <FadeIn>
                <StripLabel title="Android" note="Available Now" />
            </FadeIn>
            <div className="marquee marquee-fade w-full mb-16 md:mb-20 py-6">
                <div className="marquee-track flex w-max gap-6 md:gap-8 items-start">
                    {[...mobileScreens, ...mobileScreens].map((screen, i) => (
                        <figure key={i} className="shot shot-phone shrink-0 w-[170px] md:w-[210px]" data-offset={i % 2}>
                            <div className="shot-frame aspect-[1/2.16] rounded-[28px] overflow-hidden">
                                <img
                                    src={screen.src}
                                    alt={`Flow on Android: ${screen.label}`}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <figcaption className="shot-caption kicker mt-4 text-center">{screen.label}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>

            <FadeIn>
                <StripLabel title="Windows &middot; Linux &middot; macOS" note="Rust + Tauri 2 &middot; Beta" />
            </FadeIn>
            <div className="marquee marquee-fade w-full py-6">
                <div className="marquee-track marquee-track-reverse flex w-max gap-6 md:gap-8 items-start" style={{ animationDuration: '70s' }}>
                    {[...desktopScreens, ...desktopScreens].map((screen, i) => (
                        <figure key={i} className="shot shot-desktop shrink-0 w-[340px] md:w-[440px]" data-offset={i % 2}>
                            <div className="shot-frame relative rounded-xl overflow-hidden">
                                <div className="shot-bar" aria-hidden="true"><i /><i /><i /></div>
                                <div className="relative aspect-[16/10]">
                                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                                        <img src="/flow-icon.svg" alt="" className="w-8 h-8 opacity-40" />
                                        <span className="kicker">{screen.label}</span>
                                    </div>
                                    <img
                                        src={screen.src}
                                        alt={`Flow on desktop: ${screen.label}`}
                                        loading="lazy"
                                        className="relative w-full h-full object-cover"
                                        onError={(e) => { e.currentTarget.style.display = 'none' }}
                                    />
                                </div>
                            </div>
                            <figcaption className="shot-caption kicker mt-4 text-center">{screen.label}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AppShowcase
