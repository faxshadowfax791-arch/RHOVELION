import Link from "next/link";

const items = [
  { href: "/wallet", n: "01", title: "Wallet", desc: "Connect a compatible wallet and view supported native assets." },
  { href: "/token", n: "02", title: "RHOVE Token", desc: "Token information and deployment status." },
  { href: "/intel", n: "03", title: "Intel", desc: "A workspace for market data and research tools." },
  { href: "/guard", n: "04", title: "Guard", desc: "A workspace for smart-contract and wallet safety checks." },
  { href: "/pay", n: "05", title: "Pay", desc: "Payment experience concept. Fiat and QR payments are not active." },
];

export default function Home() {
  return <main className="shell">
    <header className="topbar"><Link className="brand" href="/">RHOVELION<span>®</span></Link><span className="network">MULTICHAIN ECOSYSTEM</span></header>
    <section className="hero">
      <div className="eyebrow"><i /> DIGITAL ASSET ECOSYSTEM</div>
      <h1>Move value.<br/><em>With purpose.</em></h1>
      <p className="lead">One ecosystem for self-custody, token utility, intelligence and safer on-chain experiences.</p>
      <div className="hero-actions"><Link className="primary" href="/wallet">Open wallet <span>↗</span></Link><Link className="secondary" href="/token">Explore RHOVE</Link></div>
      <div className="hero-mark">R</div>
    </section>
    <section className="section-head"><div><div className="eyebrow">THE PLATFORM</div><h2>Built in modules.</h2></div><span className="muted">01 — 05</span></section>
    <section className="module-grid">{items.map(x => <Link className="module" href={x.href} key={x.href}><div className="module-no">{x.n}</div><h3>{x.title}<span>↗</span></h3><p>{x.desc}</p></Link>)}</section>
    <footer><span>RHOVELION © 2026</span><span>Early development · Not audited</span></footer>
  </main>;
}
