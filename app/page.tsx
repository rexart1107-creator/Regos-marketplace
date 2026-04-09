import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="clay-section">
      <section className="clay-card max-w-3xl mx-auto text-center">
        <h1 className="text-[5rem] font-roobert font-semibold leading-[1.0] tracking-[-0.08em] mb-4" style={{fontFeatureSettings: '"ss01","ss03","ss10","ss11","ss12"'}}>Regos Comic Marketplace</h1>
        <p className="text-xl text-warmSilver mb-8">A vibrant platform for Rwandan comic creators and readers. Discover, unlock, and enjoy comics with a playful Clay-inspired design.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/explore" className="clay-btn px-8 py-3 rounded-pill bg-white text-black font-medium text-lg">Explore Comics</Link>
          <Link href="/creators" className="clay-btn px-8 py-3 rounded-pill bg-white text-black font-medium text-lg">Meet Creators</Link>
        </div>
      </section>
    </main>
  );
}
