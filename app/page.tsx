"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowDownToLine, ArrowUpRight, Coins, Gift, Home, Pickaxe, ShieldCheck, Users, Wallet, Zap } from "lucide-react";

const fmt = (n:number) => new Intl.NumberFormat("id-ID",{maximumFractionDigits:4}).format(n);

export default function HomePage() {
  const [balance,setBalance] = useState(1250);
  const [mining,setMining] = useState(false);
  const [seconds,setSeconds] = useState(0);
  const [tab,setTab] = useState("Dashboard");
  const [notice,setNotice] = useState("Prototype aktif — saldo ini hanya simulasi, belum merupakan token PFS.");
  useEffect(() => {
    if (!mining) return;
    const id = window.setInterval(() => { setSeconds(s => s + 1); setBalance(b => b + 0.5/3600); },1000);
    return () => window.clearInterval(id);
  },[mining]);
  const elapsed = `${String(Math.floor(seconds/3600)).padStart(2,"0")}:${String(Math.floor(seconds%3600/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
  function claim(){ setNotice("Reward simulasi ditambahkan ke saldo tampilan. Belum ada transaksi blockchain."); }
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">P</div><div><b>PURFS<span>COIN</span></b><small>COMMUNITY MINER</small></div></div>
      <div className="nav-label">MENU UTAMA</div>
      {[[Home,"Dashboard"],[Pickaxe,"Mining"],[Wallet,"Wallet"],[Users,"Referral"],[Gift,"Rewards"]].map(([Icon,label]:any)=><button key={label} className={`nav-item ${tab===label?"active":""}`} onClick={()=>{setTab(label);setNotice(`${label} merupakan bagian dari prototype antarmuka.`)}}><Icon size={18}/>{label}</button>)}
      <div className="side-bottom"><div className="network"><span className="dot"/> Prototype mode <small>Blockchain: belum terhubung</small></div><small className="muted">PURFS COIN © 2026</small></div>
    </aside>
    <section className="content">
      <header className="topbar"><div><div className="eyebrow">PURFS ECOSYSTEM / {tab.toUpperCase()}</div><h1>{tab}</h1></div><div className="profile"><div className="avatar">P</div><div><b>Guest Miner</b><small>Community member</small></div></div></header>
      <div className="welcome"><div><div className="eyebrow gold">WELCOME TO THE ECOSYSTEM</div><h2>Mine together.<br/><em>Build the future.</em></h2><p>Mulai perjalanan komunitas PURFS COIN.</p></div><div className="coin-art"><div className="coin">P</div><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div></div>
      <div className="notice"><ShieldCheck size={17}/><span>{notice}</span></div>
      <div className="stats">
        <article className="stat-card featured"><div className="stat-head"><span>Total balance</span><Coins size={18}/></div><div className="big-number">{fmt(balance)} <small>PFS</small></div><div className="stat-foot">Simulated balance <span>● Demo</span></div></article>
        <article className="stat-card"><div className="stat-head"><span>Mining rate</span><Zap size={18}/></div><div className="number">0.5 <small>PFS / hour</small></div><div className="stat-foot">Illustrative rate only</div></article>
        <article className="stat-card"><div className="stat-head"><span>Invited friends</span><Users size={18}/></div><div className="number">0 <small>friends</small></div><div className="stat-foot">Referral feature preview</div></article>
      </div>
      <div className="grid-main">
        <article className="panel mining-panel"><div className="panel-title"><div><div className="eyebrow">REWARD ENGINE</div><h3>Mining session</h3></div><span className={`status ${mining?"live":""}`}><i/> {mining?"ACTIVE":"INACTIVE"}</span></div><div className="mining-center"><div className={`pickaxe ${mining?"spin":""}`}><Pickaxe size={34}/></div><div className="timer">{elapsed}</div><p>{mining?"Mining simulasi sedang berjalan":"Mulai sesi untuk melihat simulasi reward"}</p></div><div className="rate-row"><span>Estimated rate</span><b>0.5 PFS / hour</b></div><button className={`primary ${mining?"stop":""}`} onClick={()=>{setMining(!mining);setNotice(!mining?"Sesi mining simulasi dimulai. Reward hanya dihitung di browser.":"Sesi mining simulasi dihentikan.");}}>{mining?"Stop mining":"Start mining"} <ArrowUpRight size={17}/></button><button className="secondary" onClick={claim}><Gift size={16}/> Claim demo reward</button></article>
        <article className="panel"><div className="panel-title"><div><div className="eyebrow">YOUR ACTIVITY</div><h3>Quick actions</h3></div><Activity size={19}/></div><div className="action-list"><button onClick={()=>setTab("Wallet")}><span className="action-icon"><Wallet/></span><span><b>My wallet</b><small>Wallet connection coming later</small></span><ArrowUpRight/></button><button onClick={()=>setTab("Referral")}><span className="action-icon"><Users/></span><span><b>Invite friends</b><small>Referral program preview</small></span><ArrowUpRight/></button><button onClick={()=>setTab("Rewards")}><span className="action-icon"><Gift/></span><span><b>Daily rewards</b><small>Tasks and rewards preview</small></span><ArrowUpRight/></button><button onClick={()=>setNotice("Withdraw belum tersedia. PFS belum diterbitkan di blockchain.")}><span className="action-icon"><ArrowDownToLine/></span><span><b>Withdraw</b><small>Unavailable in prototype</small></span><ArrowUpRight/></button></div><div className="coming">MORE UTILITIES <span>COMING SOON</span></div></article>
      </div>
      <footer><span>© 2026 PURFS COIN</span><span>Community-first digital asset project</span><span>Not financial advice</span></footer>
    </section>
  </main>;
}
