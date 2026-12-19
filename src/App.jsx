import { useState, useEffect } from 'react'
import { SEED, klasemen } from './data'

const KEY = 'arenakampus-v2'
const SKEY = 'arenakampus-session'
const load = () => {
  try {
    const d = JSON.parse(localStorage.getItem(KEY)); if (!d) return SEED
    const extra = (d.users || []).filter(u => !SEED.users.some(x => x.id === u.id))
    return { ...d, users: [...SEED.users, ...extra] }
  } catch { return SEED }
}
const tgl = d => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
const cls = s => ({ 'Pendaftaran Dibuka': 'b-ok', Berlangsung: 'b-warn', Selesai: 'b-mute', Disetujui: 'b-ok', Menunggu: 'b-warn', Ditolak: 'b-bad' }[s])
const Badge = ({ s }) => <span className={`badge ${cls(s)}`}>{s}</span>

export default function App() {
  const [db, setDb] = useState(load)
  const [uid, setUid] = useState(() => localStorage.getItem(SKEY))
  const [page, setPage] = useState('')
  const [sel, setSel] = useState('t1')
  const [toast, setToast] = useState('')
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(db)) }, [db])
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t) } }, [toast])
  const up = (patch, msg) => { setDb(d => ({ ...d, ...patch(d), log: msg ? [msg, ...d.log].slice(0, 6) : d.log })); if (msg) setToast(msg) }
  const tn = id => db.teams.find(t => t.id === id)?.nama || id
  const user = db.users.find(u => u.id === uid)
  const team = user && db.teams.find(t => t.id === user.teamId)
  const enter = u => { localStorage.setItem(SKEY, u.id); setUid(u.id); setPage(u.role === 'admin' ? 'dashboard' : 'turnamen') }
  const out = () => { localStorage.removeItem(SKEY); setUid(null) }

  if (!user) return <Auth db={db} setDb={setDb} enter={enter} toast={toast} setToast={setToast} />
  const role = user.role
  const menu = role === 'admin'
    ? [['dashboard', 'Dashboard'], ['kelola', 'Kelola Turnamen'], ['verifikasi', 'Verifikasi Pendaftaran'], ['skor', 'Input Skor']]
    : [['turnamen', 'Turnamen'], ['liga', 'Jadwal dan Klasemen'], ['profil', 'Profil Tim']]
  const Page = Pages[page] || Pages[menu[0][0]]
  const cur = Pages[page] ? page : menu[0][0]
  return (
    <div className="shell">
      <aside className="side">
        <div className="brand">Arena<i>Kampus</i></div>
        <div className="sec">{role === 'admin' ? 'Panel panitia' : 'Area peserta'}</div>
        {menu.map(([k, l]) => <button key={k} className={`nav ${cur === k ? 'on' : ''}`} onClick={() => setPage(k)}>{l}</button>)}
        <div className="who"><span className="av">{user.nama[0]}</span><div><b>{user.nama}</b>{role === 'admin' ? 'Admin panitia' : team?.nama}<br />
          <button className="nav" style={{ padding: '4px 0' }} onClick={out}>Keluar</button></div></div>
      </aside>
      <main className="main"><Page db={db} up={up} tn={tn} sel={sel} setSel={setSel} setPage={setPage} team={team} /><p className="foot">Data bersifat fiktif untuk keperluan praktikum.</p></main>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

const Pages = {}

function Auth({ db, setDb, enter, toast, setToast }) {
  const [mode, setMode] = useState('masuk'); const [err, setErr] = useState('')
  const [f, setF] = useState({ nama: '', email: '', pass: '', tim: '', kampus: '' })
  const set = k => e => { setF({ ...f, [k]: e.target.value }); setErr('') }
  const submit = e => {
    e.preventDefault(); const email = f.email.trim().toLowerCase()
    if (mode === 'masuk') {
      const u = db.users.find(x => x.email === email && x.pass === f.pass)
      return u ? enter(u) : setErr('Email atau kata sandi salah.')
    }
    if (Object.entries(f).some(([, v]) => !v.trim())) return setErr('Semua kolom wajib diisi.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Format email tidak valid.')
    if (f.pass.length < 6) return setErr('Kata sandi minimal 6 karakter.')
    if (db.users.some(x => x.email === email)) return setErr('Email ini sudah terdaftar. Silakan masuk.')
    const tid = 'tm' + Date.now(); const u = { id: 'u' + Date.now(), nama: f.nama.trim(), email, pass: f.pass, role: 'client', teamId: tid }
    const t = { id: tid, nama: f.tim.trim(), tag: f.tim.trim().slice(0, 3).toUpperCase(), kampus: f.kampus.trim(), kapten: f.nama.trim(), turnamenId: '', anggota: [f.nama.trim()], kontak: '' }
    setDb(d => ({ ...d, users: [...d.users, u], teams: [...d.teams, t] })); enter(u)
  }
  const fill = (email, pass) => { setMode('masuk'); setF({ ...f, email, pass }); setErr('') }
  return (
    <div className="login">
      <div className="login-art"><span className="eyebrow">Turnamen e-sport mahasiswa</span><h1>Arena<i>Kampus</i></h1>
        <p>Tempat tim-tim kampus se-Makassar mendaftar, bertanding, dan memantau klasemen dalam satu platform.</p>
        <ul className="pts"><li>Pendaftaran tim online</li><li>Klasemen otomatis dari skor</li><li>Verifikasi dan jadwal oleh panitia</li></ul></div>
      <div className="login-box">
        <div className="tabs"><button className={`tab ${mode === 'masuk' ? 'on' : ''}`} onClick={() => { setMode('masuk'); setErr('') }}>Masuk</button><button className={`tab ${mode === 'daftar' ? 'on' : ''}`} onClick={() => { setMode('daftar'); setErr('') }}>Daftar sebagai peserta</button></div>
        <form className="f" onSubmit={submit}>
          {mode === 'daftar' && <><label>Nama lengkap<input value={f.nama} onChange={set('nama')} /></label>
            <label>Nama tim<input value={f.tim} onChange={set('tim')} /></label><label>Asal kampus<input value={f.kampus} onChange={set('kampus')} /></label></>}
          <label>Email<input type="email" value={f.email} onChange={set('email')} /></label>
          <label>Kata sandi<input type="password" value={f.pass} onChange={set('pass')} /></label>
          {err && <div className="err">{err}</div>}
          <button className="btn">{mode === 'masuk' ? 'Masuk' : 'Buat akun'}</button>
        </form>
        <div className="demo"><b>Akun demo</b>
          <button className="lnk" onClick={() => fill('admin@arenakampus.id', 'admin123')}>Admin: admin@arenakampus.id / admin123</button>
          <button className="lnk" onClick={() => fill('dimas@peserta.id', 'peserta123')}>Peserta: dimas@peserta.id / peserta123</button>
          <button className="lnk" onClick={() => { localStorage.removeItem(KEY); localStorage.removeItem(SKEY); setDb(SEED); setToast('Data dikembalikan ke awal') }}>Reset data demo</button></div>
        <p className="foot" style={{ margin: 0 }}>Data bersifat fiktif. Akun admin disiapkan panitia, akun peserta bisa dibuat sendiri.</p>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

const Head = ({ t, d, children }) => <div className="head"><div><h1>{t}</h1><p>{d}</p></div>{children}</div>

function Dashboard({ db }) {
  const menunggu = db.regs.filter(r => r.status === 'Menunggu').length
  const hari = db.matches.filter(m => m.skorA === null).length
  const S = [[db.tournaments.length, 'Total turnamen'], [db.teams.length, 'Tim terdaftar'], [menunggu, 'Pendaftaran menunggu'], [hari, 'Pertandingan akan datang']]
  const max = Math.max(...db.tournaments.map(t => t.terisi), 1)
  return <>
    <Head t="Dashboard" d="Ringkasan seluruh turnamen yang sedang dikelola." />
    <div className="stats">{S.map(([n, l]) => <div key={l} className="card stat"><b>{n}</b><span>{l}</span></div>)}</div>
    <div className="two">
      <div className="card"><h2>Tim terdaftar per turnamen</h2>
        {db.tournaments.map(t => <div className="hbar" key={t.id}><span>{t.game}</span><i style={{ width: `${(t.terisi / max) * 100}%`, background: t.c }} /><b>{t.terisi}</b></div>)}</div>
      <div className="card"><h2>Aktivitas terbaru</h2><ul className="log">{db.log.map((l, i) => <li key={i}>{l}</li>)}</ul></div>
    </div>
  </>
}

function Kelola({ db, up }) {
  const [f, setF] = useState({ nama: '', game: 'Mobile Legends', hadiah: '', slot: 8 })
  const add = e => {
    e.preventDefault()
    if (!f.nama.trim() || !f.hadiah.trim()) return up(() => ({}), 'Nama dan hadiah wajib diisi')
    const t = { id: 't' + Date.now(), ...f, slot: +f.slot, terisi: 0, mulai: '2027-03-01', selesai: '2027-03-15', status: 'Pendaftaran Dibuka', format: 'Ditentukan panitia', aturan: ['Aturan menyusul'], c: '#1F3A5F' }
    up(d => ({ tournaments: [...d.tournaments, t] }), `Turnamen ${f.nama} ditambahkan`); setF({ ...f, nama: '', hadiah: '' })
  }
  return <>
    <Head t="Kelola Turnamen" d="Tambah turnamen baru, ubah status, atau hapus." />
    <div className="wrap"><table><thead><tr><th>Turnamen</th><th>Game</th><th>Hadiah</th><th className="n">Slot</th><th>Status</th><th /></tr></thead><tbody>
      {db.tournaments.map(t => <tr key={t.id}><td><b>{t.nama}</b></td><td>{t.game}</td><td>{t.hadiah}</td><td className="n">{t.terisi}/{t.slot}</td>
        <td><select value={t.status} onChange={e => up(d => ({ tournaments: d.tournaments.map(x => x.id === t.id ? { ...x, status: e.target.value } : x) }), 'Status turnamen diperbarui')}>
          {['Pendaftaran Dibuka', 'Berlangsung', 'Selesai'].map(s => <option key={s}>{s}</option>)}</select></td>
        <td><button className="btn bad sm" onClick={() => confirm(`Hapus ${t.nama}?`) && up(d => ({ tournaments: d.tournaments.filter(x => x.id !== t.id) }), 'Turnamen dihapus')}>Hapus</button></td></tr>)}
    </tbody></table></div>
    <h2 style={{ margin: '32px 0 14px' }}>Tambah turnamen</h2>
    <form className="f card" onSubmit={add}>
      <label>Nama turnamen<input value={f.nama} onChange={e => setF({ ...f, nama: e.target.value })} /></label>
      <label>Game<select value={f.game} onChange={e => setF({ ...f, game: e.target.value })}>{['Mobile Legends', 'Valorant', 'Free Fire', 'PUBG Mobile', 'eFootball'].map(g => <option key={g}>{g}</option>)}</select></label>
      <label>Total hadiah<input placeholder="Rp 5.000.000" value={f.hadiah} onChange={e => setF({ ...f, hadiah: e.target.value })} /></label>
      <label>Jumlah slot tim<input type="number" min="2" value={f.slot} onChange={e => setF({ ...f, slot: e.target.value })} /></label>
      <button className="btn" style={{ width: 'fit-content' }}>Simpan turnamen</button>
    </form>
  </>
}

function Verifikasi({ db, up }) {
  const set = (r, status) => up(d => ({
    regs: d.regs.map(x => x.id === r.id ? { ...x, status } : x),
    tournaments: d.tournaments.map(t => t.id === r.turnamenId && status === 'Disetujui' ? { ...t, terisi: t.terisi + 1 } : t),
  }), `Pendaftaran ${r.namaTim} ${status.toLowerCase()}`)
  return <>
    <Head t="Verifikasi Pendaftaran" d="Setujui atau tolak tim yang mendaftar." />
    <div className="wrap"><table><thead><tr><th>Tim</th><th>Kampus</th><th>Turnamen</th><th>Tanggal</th><th>Status</th><th /></tr></thead><tbody>
      {db.regs.map(r => <tr key={r.id}><td><b>{r.namaTim}</b><br /><small>Kapten {r.kapten}</small></td><td>{r.kampus}</td>
        <td>{db.tournaments.find(t => t.id === r.turnamenId)?.game}</td><td>{tgl(r.tanggalDaftar)}</td><td><Badge s={r.status} /></td>
        <td>{r.status === 'Menunggu' && <div className="row"><button className="btn ok sm" onClick={() => set(r, 'Disetujui')}>Setujui</button><button className="btn bad sm" onClick={() => set(r, 'Ditolak')}>Tolak</button></div>}</td></tr>)}
    </tbody></table></div>
  </>
}

function Skor({ db, up, tn }) {
  const [id, setId] = useState('m11'); const [a, setA] = useState(''); const [b, setB] = useState('')
  const m = db.matches.find(x => x.id === id)
  const save = e => {
    e.preventDefault()
    if (a === '' || b === '' || +a < 0 || +b < 0) return up(() => ({}), 'Isi kedua skor dengan angka 0 atau lebih')
    if (+a === +b) return up(() => ({}), 'Skor tidak boleh seri pada format BO3')
    up(d => ({ matches: d.matches.map(x => x.id === id ? { ...x, skorA: +a, skorB: +b } : x) }), `Skor ${tn(m.timA)} ${a}-${b} ${tn(m.timB)} tersimpan`); setA(''); setB('')
  }
  return <>
    <Head t="Input Skor" d="Skor yang disimpan langsung memperbarui klasemen di sisi peserta." />
    <form className="f card" onSubmit={save}>
      <label>Pertandingan<select value={id} onChange={e => setId(e.target.value)}>
        {db.matches.map(x => <option key={x.id} value={x.id}>{x.ronde}: {tn(x.timA)} vs {tn(x.timB)}{x.skorA !== null ? ` (${x.skorA}-${x.skorB})` : ''}</option>)}</select></label>
      <div className="row"><label style={{ flex: 1 }}>{tn(m.timA)}<input type="number" min="0" value={a} onChange={e => setA(e.target.value)} /></label>
        <label style={{ flex: 1 }}>{tn(m.timB)}<input type="number" min="0" value={b} onChange={e => setB(e.target.value)} /></label></div>
      <button className="btn" style={{ width: 'fit-content' }}>Simpan skor</button>
    </form>
  </>
}

function Turnamen({ db, up, setSel, sel, team }) {
  const [game, setGame] = useState('Semua'); const [q, setQ] = useState(''); const [open, setOpen] = useState(null)
  const list = db.tournaments.filter(t => (game === 'Semua' || t.game === game) && t.nama.toLowerCase().includes(q.toLowerCase()))
  const t = db.tournaments.find(x => x.id === open)
  if (t) return <Detail t={t} db={db} up={up} team={team} back={() => setOpen(null)} />
  const buka = db.tournaments.filter(x => x.status === 'Pendaftaran Dibuka').length
  return <>
    <div className="hero"><div><span className="eyebrow">Musim 2026/2027</span><h1>Bertanding mewakili kampusmu</h1><p>Pilih turnamen, daftarkan tim, lalu pantau jadwal dan klasemen langsung dari sini.</p></div>
      <div className="hs">{[[db.tournaments.length, 'Turnamen'], [buka, 'Dibuka'], [db.teams.length, 'Tim']].map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div></div>
    <Head t="Daftar turnamen" d="Pilih turnamen yang ingin diikuti tim kamu.">
      <div className="row"><input placeholder="Cari turnamen" value={q} onChange={e => setQ(e.target.value)} style={{ width: 200 }} />
        <select value={game} onChange={e => setGame(e.target.value)} style={{ width: 170 }}>{['Semua', 'Mobile Legends', 'Valorant', 'Free Fire', 'PUBG Mobile', 'eFootball'].map(g => <option key={g}>{g}</option>)}</select></div>
    </Head>
    {list.length === 0 ? <div className="card empty">Tidak ada turnamen yang cocok. Ubah kata kunci atau pilih game lain.</div> :
      <div className="grid">{list.map(t => <div key={t.id} className="card tcard"><div className="band" style={{ background: t.c }}><span className="emb">{t.game.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span>{t.game}</span></div>
        <div className="in"><h3>{t.nama}</h3><Badge s={t.status} />
          <div className="meta"><span>Hadiah</span><b>{t.hadiah}</b></div><div className="meta"><span>Mulai</span><span>{tgl(t.mulai)}</span></div>
          <div className="prog"><i style={{ width: `${(t.terisi / t.slot) * 100}%` }} /></div><div className="meta"><span>Slot terisi</span><span>{t.terisi} dari {t.slot}</span></div>
          <button className="btn" style={{ marginTop: 'auto' }} onClick={() => { setOpen(t.id); setSel(t.id) }}>Lihat detail</button></div></div>)}</div>}
  </>
}

function Detail({ t, db, up, back, team }) {
  const [f, setF] = useState({ nama: team.nama, kampus: team.kampus, kapten: team.kapten, kontak: team.kontak || '' })
  const mine = db.regs.find(r => r.turnamenId === t.id && r.namaTim === team.nama)
  const send = e => {
    e.preventDefault()
    if (Object.values(f).some(v => !v.trim())) return up(() => ({}), 'Lengkapi semua kolom pendaftaran')
    if (!/^0\d{9,13}$/.test(f.kontak.replace(/\D/g, ''))) return up(() => ({}), 'Nomor kontak tidak valid')
    up(d => ({ regs: [...d.regs, { id: 'r' + Date.now(), turnamenId: t.id, namaTim: f.nama, kampus: f.kampus, kapten: f.kapten, tanggalDaftar: new Date().toISOString().slice(0, 10), status: 'Menunggu' }] }), `Pendaftaran ${f.nama} terkirim`)
  }
  return <>
    <Head t={t.nama} d={`${t.game}, hadiah ${t.hadiah}`}><button className="btn alt" onClick={back}>Kembali</button></Head>
    <div className="two"><div className="card"><h2>Format dan aturan</h2><p>{t.format}. Periode {tgl(t.mulai)} sampai {tgl(t.selesai)}.</p><ul>{t.aturan.map(a => <li key={a}>{a}</li>)}</ul></div>
      <div className="card"><h2>Pendaftaran</h2>
        {mine ? <p>Status pendaftaran tim kamu: <Badge s={mine.status} /></p> : t.status !== 'Pendaftaran Dibuka' ? <p>Pendaftaran untuk turnamen ini sudah ditutup.</p> :
          <form className="f" onSubmit={send}>
            {[['nama', 'Nama tim'], ['kampus', 'Asal kampus'], ['kapten', 'Nama kapten'], ['kontak', 'Nomor kontak']].map(([k, l]) => <label key={k}>{l}<input value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></label>)}
            <button className="btn">Kirim pendaftaran</button></form>}
      </div></div>
  </>
}

function Liga({ db, tn, sel, setSel, team }) {
  const [tab, setTab] = useState('klasemen')
  const lig = db.tournaments.filter(t => db.matches.some(m => m.turnamenId === t.id))
  const cur = lig.find(t => t.id === sel) ? sel : lig[0].id
  const rows = klasemen(cur, db.matches, db.teams)
  const ms = db.matches.filter(m => m.turnamenId === cur)
  const B = ({ a, b, d }) => <div className="bm"><div>{a}</div><div>{b}</div><div><small>{d}</small></div></div>
  return <>
    <Head t="Jadwal dan Klasemen" d="Klasemen dihitung otomatis dari skor pertandingan.">
      <select value={cur} onChange={e => setSel(e.target.value)} style={{ width: 280 }}>{lig.map(t => <option key={t.id} value={t.id}>{t.nama}</option>)}</select></Head>
    <div className="tabs">{[['klasemen', 'Klasemen'], ['jadwal', 'Jadwal'], ['bracket', 'Bracket playoff']].map(([k, l]) => <button key={k} className={`tab ${tab === k ? 'on' : ''}`} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === 'klasemen' && <div className="wrap"><table><thead><tr><th className="n">#</th><th>Tim</th><th className="n">Main</th><th className="n">Menang</th><th className="n">Kalah</th><th className="n">Selisih</th><th className="n">Poin</th></tr></thead><tbody>
      {rows.map((r, i) => <tr key={r.id} className={i < 3 ? 'top3' : ''}><td className="n">{i + 1}</td><td><span className="tag">{db.teams.find(x => x.id === r.id)?.tag}</span>{tn(r.id)}{r.id === team?.id && <small> (tim kamu)</small>}</td><td className="n">{r.main}</td><td className="n">{r.menang}</td><td className="n">{r.kalah}</td><td className="n">{r.selisih > 0 ? '+' : ''}{r.selisih}</td><td className="n"><b>{r.poin}</b></td></tr>)}</tbody></table></div>}
    {tab === 'jadwal' && <div className="wrap"><table><thead><tr><th>Ronde</th><th>Tanggal</th><th>Pertandingan</th><th className="n">Hasil</th></tr></thead><tbody>
      {ms.map(m => <tr key={m.id}><td>{m.ronde}</td><td>{tgl(m.tanggal)}, {m.jam}</td><td>{tn(m.timA)} vs {tn(m.timB)}</td><td className="n">{m.skorA === null ? <Badge s="Menunggu" /> : <b>{m.skorA} - {m.skorB}</b>}</td></tr>)}</tbody></table></div>}
    {tab === 'bracket' && (cur === 't1' ? <div className="bracket"><div style={{ display: 'grid', gap: 18 }}><B a="Garuda Siber" b="Phoenix Informatika" d="Semifinal 1, 5 Jan 2027" /><B a="Badik Esports" b="Rajawali Teknik" d="Semifinal 2, 5 Jan 2027" /></div>
      <div style={{ textAlign: 'center', color: 'var(--mute)' }}>Pemenang maju ke final</div><B a="Pemenang SF1" b="Pemenang SF2" d="Final, 10 Jan 2027" /></div> : <div className="card empty">Turnamen ini memakai sistem liga tanpa playoff.</div>)}
  </>
}

function Profil({ db, tn, team }) {
  const ms = db.matches.filter(m => m.timA === team.id || m.timB === team.id)
  const done = ms.filter(m => m.skorA !== null)
  const win = done.filter(m => (m.timA === team.id) === (m.skorA > m.skorB)).length
  const ikut = db.regs.filter(r => r.namaTim === team.nama)
  return <>
    <Head t={team.nama} d={`${team.kampus}, kapten ${team.kapten}`} />
    <div className="stats">{[[done.length, 'Pertandingan'], [win, 'Menang'], [done.length - win, 'Kalah'], [ikut.length, 'Turnamen diikuti']].map(([n, l]) => <div className="card stat" key={l}><b>{n}</b><span>{l}</span></div>)}</div>
    <div className="two"><div className="card"><h2>Anggota tim</h2><ul>{team.anggota.map(a => <li key={a}>{a}</li>)}</ul></div>
      <div className="card"><h2>Riwayat pertandingan</h2>{done.length === 0 ? <p className="empty" style={{ padding: 16 }}>Belum ada pertandingan. Daftar turnamen untuk mulai bertanding.</p> :
        done.slice(-5).reverse().map(m => <div className="meta" key={m.id} style={{ margin: '10px 0' }}><span>{tn(m.timA === team.id ? m.timB : m.timA)}</span><b>{m.timA === team.id ? `${m.skorA}-${m.skorB}` : `${m.skorB}-${m.skorA}`}</b></div>)}</div></div>
  </>
}

Object.assign(Pages, { dashboard: Dashboard, kelola: Kelola, verifikasi: Verifikasi, skor: Skor, turnamen: Turnamen, liga: Liga, profil: Profil })
