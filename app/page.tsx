"use client";

import { useEffect, useState } from "react";
import {
  Activity, ArrowDownToLine, ArrowUpRight, Bell, Check, ChevronRight,
  CircleHelp, Clock3, Coins, Copy, Gift, History, Home, LogOut,
  Menu, Pickaxe, Settings, ShieldCheck, Sparkles, Users, Wallet,
  X, Zap, UserRound, CreditCard, Link2, CircleDollarSign
} from "lucide-react";

const fmt = (n:number) => new Intl.NumberFormat("id-ID",{maximumFractionDigits:4}).format(n);
const menu = [
  {name:"Dashboard", icon:Home, group:"MAIN"},
  {name:"Mining", icon:Pickaxe, group:"MAIN"},
  {name:"Wallet", icon:Wallet, group:"MAIN"},
  {name:"Referral", icon:Users, group:"EARN"},
  {name:"Rewards", icon:Gift, group:"EARN"},
  {name:"Withdraw", icon:ArrowDownToLine, group:"EARN"},
  {name:"History", icon:History, group:"ACCOUNT"},
  {name:"Profile", icon:UserRound, group:"ACCOUNT"},
  {name:"Settings", icon:Settings, group:"ACCOUNT"},
  {name:"Help Center", icon:CircleHelp, group:"ACCOUNT"},
];

export default function HomePage() {
  const [balance,setBalance] = useState(1250);
  const [mining,setMining] = useState(false);
  const [seconds,setSeconds] = useState(0);
  const [tab,setTab] = useState("Dashboard");
  const [notice,setNotice] = useState("Prototype aktif — saldo dan aktivitas saat ini hanya simulasi.");
  const [moreOpen,setMoreOpen] = useState(false);
  const [copied,setCopied] = useState(false);
  useEffect(() => {
    if (!mining) return;
    const id = window.setInterval(() => { setSeconds(s => s + 1); setBalance(b => b + 0.5/3600); },1000);
    return () => window.clearInterval(id);
  },[mining]);
  const elapsed = `${String(Math.floor(seconds/3600)).padStart(2,"0")}:${String(Math.floor(seconds%3600/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
  const navigate = (name:string) => { setTab(name); setMoreOpen(false); };
  const claim = () => setNotice("Reward demo berhasil ditampilkan pada saldo simulasi. Belum ada transaksi blockchain.");
  const copyCode = async () => { try { await navigator.clipboard.writeText("PURFS-PFS-0001"); setCopied(true); setTimeout(()=>setCopied(false),1600); } catch { setNotice("Kode referral: PURFS-PFS-0001"); } };

  const PageIcon = menu.find(m=>m.name===tab)?.icon || Home;
  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">P</div><div><b>PURFS<span>COIN</span></b><small>COMMUNITY ECOSYSTEM</small></div></div>
      <div className="sidebar-scroll">
        {["MAIN","EARN","ACCOUNT"].map(group=><div className="nav-group" key={group}>
          <div className="nav-label">{group}</div>
          {menu.filter(m=>m.group===group).map(({name,icon:Icon})=><button key={name} className={`nav-item ${tab===name?"active":""}`} onClick={()=>navigate(name)}><Icon size={17}/><span>{name}</span>{tab===name&&<i className="active-mark"/>}</button>)}
        </div>)}
      </div>
      <div className="side-bottom">
        <div className="network"><span className="dot"/> Prototype mode <small>TON network · Not connected</small></div>
        <div className="side-user"><div className="avatar">P</div><div><b>Guest Miner</b><small>Community member</small></div><button aria-label="Settings" onClick={()=>navigate("Settings")}><Settings size={16}/></button></div>
        <small className="copyright">PURFS COIN © 2026</small>
      </div>
    </aside>

    <section className="main-area">
      <header className="topbar">
        <div className="page-heading"><div className="eyebrow">PURFS ECOSYSTEM <span>/</span> {tab.toUpperCase()}</div><h1>{tab}</h1></div>
        <div className="top-actions"><div className="network-pill"><i/> Test environment</div><button className="icon-button" aria-label="Notifications" onClick={()=>setNotice("Belum ada notifikasi baru.")}><Bell size={18}/></button><div className="profile-chip"><div className="avatar">P</div><div><b>Guest Miner</b><small>Member</small></div></div></div>
      </header>

      <div className="notice"><ShieldCheck size={16}/><span>{notice}</span><button onClick={()=>setNotice("Prototype aktif — saldo dan aktivitas saat ini hanya simulasi.")} aria-label="Dismiss"><X size={14}/></button></div>

      {tab==="Dashboard" && <div className="page-content page-enter">
        <section className="hero">
          <div className="hero-copy"><div className="eyebrow gold"><Sparkles size={13}/> WELCOME TO PURFS COIN</div><h2>Mine together.<br/><em>Build the future.</em></h2><p>One community. One growing ecosystem.</p><button className="hero-cta" onClick={()=>navigate("Mining")}>Explore mining <ArrowUpRight size={16}/></button></div>
          <div className="coin-stage"><div className="coin-halo"/><div className="coin">P</div><div className="coin-ring ring-a"/><div className="coin-ring ring-b"/></div>
          <div className="hero-index">01 <span>/ ECOSYSTEM</span></div>
        </section>
        <div className="stats">
          <article className="stat-card featured"><div className="stat-head"><span>Total balance</span><Coins size={18}/></div><div className="big-number">{fmt(balance)} <small>PFS</small></div><div className="stat-foot">Simulated balance <span>● Demo</span></div></article>
          <article className="stat-card"><div className="stat-head"><span>Mining rate</span><Zap size={18}/></div><div className="number">0.5 <small>PFS / hour</small></div><div className="stat-foot">Illustrative rate only</div></article>
          <article className="stat-card"><div className="stat-head"><span>Invited friends</span><Users size={18}/></div><div className="number">0 <small>friends</small></div><div className="stat-foot">Referral preview</div></article>
        </div>
        <div className="dashboard-grid">
          <MiningPanel mining={mining} setMining={setMining} elapsed={elapsed} claim={claim} setNotice={setNotice}/>
          <article className="panel activity-panel"><div className="panel-title"><div><div className="eyebrow">SHORTCUTS</div><h3>Quick access</h3></div><Activity size={18}/></div><div className="action-list">
            {[["Wallet","Connect and manage wallet",Wallet],["Referral","Invite your community",Users],["Rewards","Explore available rewards",Gift],["Withdraw","Review withdrawal options",ArrowDownToLine]].map(([name,desc,Icon]:any)=><button key={name} onClick={()=>navigate(name)}><span className="action-icon"><Icon size={17}/></span><span><b>{name}</b><small>{desc}</small></span><ChevronRight size={16}/></button>)}
          </div></article>
        </div>
      </div>}

      {tab==="Mining" && <div className="page-content page-enter"><PageIntro eyebrow="REWARD ENGINE" title="Mining center" desc="Kelola sesi mining komunitas dan pantau estimasi reward."/><div className="wide-grid"><MiningPanel mining={mining} setMining={setMining} elapsed={elapsed} claim={claim} setNotice={setNotice}/><article className="panel info-panel"><div className="panel-title"><div><div className="eyebrow">MINING DETAILS</div><h3>Session overview</h3></div><Pickaxe size={18}/></div><InfoRow label="Estimated rate" value="0.5 PFS / hour"/><InfoRow label="Session duration" value={elapsed}/><InfoRow label="Network" value="TON · Not connected"/><InfoRow label="Reward status" value="Demo only"/><div className="soft-note">Mining pada halaman ini adalah simulasi antarmuka. Reward belum dicatat ke server atau blockchain.</div></article></div></div>}

      {tab==="Wallet" && <div className="page-content page-enter"><PageIntro eyebrow="ASSET MANAGEMENT" title="Your wallet" desc="Hubungkan dompet TON untuk mengakses aset digital saat fitur blockchain tersedia."/><div className="wallet-card"><div className="wallet-card-top"><span>PURFS COIN WALLET</span><Wallet size={20}/></div><div className="wallet-balance">{fmt(balance)} <small>PFS</small></div><p>Displayed demo balance</p><div className="wallet-address">Wallet belum terhubung <span>NOT CONNECTED</span></div><button className="primary" onClick={()=>setNotice("TON Connect belum dikonfigurasi. Tidak ada dompet yang diakses.")}>Connect TON wallet <ArrowUpRight size={16}/></button></div><div className="two-cards"><article className="panel"><div className="eyebrow">SUPPORTED NETWORK</div><h3>TON Network</h3><p className="muted-text">Integrasi TON Connect akan ditambahkan setelah konfigurasi aplikasi.</p></article><article className="panel"><div className="eyebrow">ASSET</div><h3>PFS · PURFS COIN</h3><p className="muted-text">Token belum diterbitkan. Saldo yang terlihat bukan aset kripto.</p></article></div></div>}

      {tab==="Referral" && <div className="page-content page-enter"><PageIntro eyebrow="GROW THE COMMUNITY" title="Referral program" desc="Ajak teman bergabung dan kembangkan komunitas PURFS COIN."/><article className="panel referral-card"><div className="ref-icon"><Users size={23}/></div><div className="eyebrow gold">YOUR INVITE CODE</div><div className="ref-code">PURFS-PFS-0001</div><p>Bagikan kode referral kamu kepada teman.</p><button className="primary compact" onClick={copyCode}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?"Copied":"Copy invite code"}</button></article><div className="stats referral-stats"><article className="stat-card"><div className="stat-head">Total invited <Users size={17}/></div><div className="number">0 <small>people</small></div></article><article className="stat-card"><div className="stat-head">Referral reward <Gift size={17}/></div><div className="number">0 <small>PFS</small></div></article></div></div>}

      {tab==="Rewards" && <div className="page-content page-enter"><PageIntro eyebrow="REWARD HUB" title="Rewards" desc="Temukan aktivitas komunitas dan reward yang akan tersedia."/><div className="reward-grid">{[["Daily check-in","Check in setiap hari untuk menjaga aktivitas akun.",Clock3],["Mining session","Jalankan sesi mining simulasi.",Pickaxe],["Invite a friend","Ajak teman bergabung ke komunitas PURFS.",Users]].map(([title,desc,Icon]:any)=><article className="panel reward-card" key={title}><span className="action-icon"><Icon size={19}/></span><div><h3>{title}</h3><p>{desc}</p></div><span className="coming-tag">COMING SOON</span></article>)}</div></div>}

      {tab==="Withdraw" && <div className="page-content page-enter"><PageIntro eyebrow="PAYOUT CENTER" title="Withdraw" desc="Kelola permintaan penarikan aset PFS."/><article className="panel withdraw-panel"><div className="withdraw-symbol"><ArrowDownToLine size={24}/></div><h3>Withdrawal unavailable</h3><p>Penarikan belum dapat dilakukan karena token PFS belum diterbitkan dan belum ada sistem transaksi blockchain yang aktif.</p><div className="withdraw-balance"><span>Demo balance</span><b>{fmt(balance)} PFS</b></div><button className="primary" onClick={()=>setNotice("Withdraw dinonaktifkan sampai token dan sistem transaksi resmi tersedia.")}>Withdraw unavailable</button></article></div>}

      {tab==="History" && <div className="page-content page-enter"><PageIntro eyebrow="ACCOUNT ACTIVITY" title="Transaction history" desc="Riwayat aktivitas akun dan transaksi."/><article className="panel empty-state"><History size={28}/><h3>No activity yet</h3><p>Aktivitas mining dan transaksi akan muncul di sini setelah sistem backend aktif.</p></article></div>}

      {tab==="Profile" && <div className="page-content page-enter"><PageIntro eyebrow="YOUR ACCOUNT" title="Profile" desc="Informasi dasar akun komunitas kamu."/><article className="panel profile-panel"><div className="profile-large">P</div><div><h3>Guest Miner</h3><p>Community member · Demo account</p></div><span className="coming-tag">UNVERIFIED</span></article><article className="panel form-panel"><InfoRow label="Username" value="guest_miner"/><InfoRow label="Member ID" value="PFS-DEMO-0001"/><InfoRow label="Account status" value="Prototype"/></article></div>}

      {tab==="Settings" && <div className="page-content page-enter"><PageIntro eyebrow="PREFERENCES" title="Settings" desc="Pengaturan aplikasi dan preferensi akun."/><article className="panel settings-list">{[["Notifications","Manage account notifications",Bell],["Security","Wallet and account security",ShieldCheck],["Appearance","Dark interface enabled",Sparkles]].map(([title,desc,Icon]:any)=><div className="setting-row" key={title}><span className="action-icon"><Icon size={17}/></span><span><b>{title}</b><small>{desc}</small></span><span className="setting-state">DEFAULT</span></div>)}</article></div>}

      {tab==="Help Center" && <div className="page-content page-enter"><PageIntro eyebrow="SUPPORT" title="Help center" desc="Informasi dasar seputar PURFS COIN prototype."/><div className="help-grid">{[["What is PFS?","PURFS COIN (PFS) adalah proyek ekosistem aset digital yang masih dalam tahap prototype."],["Is mining real?","Belum. Fitur mining yang tersedia saat ini hanya simulasi pada browser."],["Can I withdraw?","Belum. Token dan sistem transaksi blockchain belum aktif."],["How do I connect a wallet?","Integrasi TON Connect akan tersedia setelah konfigurasi dan pengujian keamanan."]].map(([q,a])=><article className="panel faq" key={q}><h3>{q}</h3><p>{a}</p></article>)}</div></div>}

      <footer><span>© 2026 PURFS COIN</span><span>Community-first digital asset project</span><span>Prototype interface</span></footer>
    </section>

    <nav className="mobile-nav">
      {["Dashboard","Mining","Wallet","Referral"].map(name=>{const Icon=menu.find(m=>m.name===name)!.icon;return <button key={name} className={tab===name?"selected":""} onClick={()=>navigate(name)}><Icon size={19}/><span>{name}</span></button>})}
      <button className={moreOpen||!["Dashboard","Mining","Wallet","Referral"].includes(tab)?"selected":""} onClick={()=>setMoreOpen(!moreOpen)}><Menu size={19}/><span>More</span></button>
    </nav>
    {moreOpen&&<><button className="sheet-backdrop" onClick={()=>setMoreOpen(false)} aria-label="Close menu"/><div className="mobile-sheet"><div className="sheet-head"><b>All pages</b><button onClick={()=>setMoreOpen(false)}><X size={18}/></button></div><div className="sheet-grid">{menu.filter(m=>!["Dashboard","Mining","Wallet","Referral"].includes(m.name)).map(({name,icon:Icon})=><button key={name} onClick={()=>navigate(name)}><Icon size={18}/>{name}</button>)}</div></div></>}
  </main>;
}

function PageIntro({eyebrow,title,desc}:{eyebrow:string,title:string,desc:string}){return <div className="page-intro"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2><p>{desc}</p></div>}
function InfoRow({label,value}:{label:string,value:string}){return <div className="info-row"><span>{label}</span><b>{value}</b></div>}
function MiningPanel({mining,setMining,elapsed,claim,setNotice}:any){return <article className="panel mining-panel"><div className="panel-title"><div><div className="eyebrow">REWARD ENGINE</div><h3>Mining session</h3></div><span className={`status ${mining?"live":""}`}><i/> {mining?"ACTIVE":"INACTIVE"}</span></div><div className="mining-center"><div className={`pickaxe ${mining?"active-mining":""}`}><Pickaxe size={31}/></div><div className="timer">{elapsed}</div><p>{mining?"Mining simulasi sedang berjalan":"Mulai sesi untuk melihat simulasi reward"}</p></div><div className="rate-row"><span>Estimated rate</span><b>0.5 PFS / hour</b></div><button className={`primary ${mining?"stop":""}`} onClick={()=>{setMining(!mining);setNotice(!mining?"Sesi mining simulasi dimulai. Reward hanya dihitung di browser.":"Sesi mining simulasi dihentikan.");}}>{mining?"Stop mining":"Start mining"} <ArrowUpRight size={16}/></button><button className="secondary" onClick={claim}><Gift size={15}/> Claim demo reward</button></article>}
