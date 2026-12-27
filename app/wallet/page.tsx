 "use client";
import Link from "next/link";
import { useState } from "react";

declare global { interface Window { ethereum?: any; solana?: any; } }

export default function WalletPage() {
  const [evm, setEvm] = useState("");
  const [sol, setSol] = useState("");
  const [status, setStatus] = useState("No wallet connected.");
  async function connectEvm() {
    try {
      if (!window.ethereum) return setStatus("No EVM wallet detected. Install a compatible wallet first.");
      const a = await window.ethereum.request({ method: "eth_requestAccounts" });
      setEvm(a?.[0] || ""); setStatus("EVM wallet connected.");
    } catch (e: any) { setStatus(e?.message || "EVM connection failed."); }
  }
  async function connectSol() {
    try {
      if (!window.solana?.connect) return setStatus("No Solana wallet detected. Install Phantom or another compatible wallet.");
      const a = await window.solana.connect();
      setSol(a?.publicKey?.toString?.() || ""); setStatus("Solana wallet connected.");
    } catch (e: any) { setStatus(e?.message || "Solana connection failed."); }
  }
  return <main className="shell inner"><header className="topbar"><Link className="brand" href="/">RHOVELION<span>®</span></Link><Link className="back" href="/">← Home</Link></header>
    <div className="eyebrow">SELF-CUSTODY INTERFACE</div><h1 className="page-title">Your <em>wallet.</em></h1>
    <p className="lead">Connect a wallet to view its public address. This starter does not store seed phrases or private keys.</p>
    <div className="wallet-grid">
      <section className="panel"><div className="eyebrow">EVM NETWORKS</div><h2>Ethereum compatible</h2><p>Connect MetaMask or another injected EVM wallet.</p><button className="primary" onClick={connectEvm}>Connect EVM wallet</button><div className="address">{evm || "Not connected"}</div></section>
      <section className="panel"><div className="eyebrow">SOLANA NETWORK</div><h2>Solana</h2><p>Connect Phantom or another injected Solana wallet.</p><button className="primary" onClick={connectSol}>Connect Solana wallet</button><div className="address">{sol || "Not connected"}</div></section>
    </div>
    <div className="notice"><strong>Status:</strong> {status}<br/>This is a development interface. No asset balances, swaps or transfers are enabled in this starter.</div>
    <footer><span>RHOVELION © 2026</span><span>Never share your recovery phrase.</span></footer>
  </main>;
}
