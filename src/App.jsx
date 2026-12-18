import React, { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { materi, referensi, games, aksen } from './data.js'
import { SettingsProvider, useSettings, speak } from './utils.jsx'
import GameRunner from './games/Games.jsx'

function Header({ title, sub, icon = 'eye', onSettings }) {
  return (
    <header className="header">
      <div className="icon-box"><Icon name={icon} size={28} /></div>
      <div className="grow"><h1>{title}</h1>{sub && <p>{sub}</p>}</div>
      <button className="icon-box" onClick={onSettings} aria-label="Pengaturan tampilan"><Icon name="sliders" size={26} /></button>
    </header>
  )
}

function EyeArt() {
  return (
    <svg viewBox="0 0 200 120" width="80%">
      <g fill="none" stroke="#ffd23f" strokeWidth="6">
        <path d="M15 60 Q100 -5 185 60 Q100 125 15 60Z" />
      </g>
      <circle cx="100" cy="60" r="30" fill="#5c4e1a" />
      <circle cx="100" cy="60" r="15" fill="#ffd23f" />
      <circle cx="94" cy="53" r="4" fill="#fff" />
      <circle cx="175" cy="18" r="16" fill="#ffd23f" />
      <line x1="55" y1="112" x2="145" y2="112" stroke="#ffd23f" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

function useProgres() {
  const { riwayat } = useSettings()
  const dibaca = new Set(riwayat.filter((r) => r.tipe === 'materi').map((r) => r.game))
  const terbaik = {}
  riwayat.filter((r) => r.tipe !== 'materi' && r.status !== 'berhenti').forEach((r) => {
    terbaik[r.game] = Math.max(terbaik[r.game] ?? 0, r.nilai)
  })
  return { riwayat, dibaca, terbaik }
}

const sapaan = () => {
  const h = new Date().getHours()
  return h < 11 ? 'Selamat Pagi' : h < 15 ? 'Selamat Siang' : h < 18 ? 'Selamat Sore' : 'Selamat Malam'
}

function IconChip({ name, color = '#ffd23f', size = 24, box = 50 }) {
  return (
    <div className="grid flex-none place-items-center rounded-2xl" style={{ width: box, height: box, background: color + '24', color }}>
      <Icon name={name} size={size} />
    </div>
  )
}

function Beranda({ go, onSettings }) {
  const { dibaca, riwayat } = useProgres()
  const pct = Math.round((dibaca.size / materi.length) * 100)
  const lanjut = materi.find((m) => !dibaca.has(m.judul))
  const tips = materi.find((m) => m.id === 'tips').poin
  const tip = tips[Math.floor(Date.now() / 86400000) % tips.length]
  const mainHariIni = riwayat.filter((r) => r.tipe !== 'materi' && new Date(r.waktu).toDateString() === new Date().toDateString()).length
  return (
    <div className="page">
      <Header title={`Halo, ${sapaan()}!`} sub="Temani perjalanan menjaga kesehatan mata melalui edukasi dan aktivitas menyenangkan." onSettings={onSettings} />
      <section className="card hero">
        <div className="hero-art"><EyeArt /></div>
        <span className="badge"><Icon name="heart" size={16} /> Sensory Care Katarak</span>
        <h2 className="title-xl">Kenali Katarak, <span className="text-y">Jaga Kesehatan Mata.</span></h2>
        <p className="lead">Pelajari informasi kesehatan mata dan nikmati aktivitas sensorik yang dirancang untuk pengalaman yang lebih nyaman.</p>
        <button className="btn primary" onClick={() => go('edukasi')}><Icon name="book" /> Mulai Belajar</button>
        <button className="btn outline" onClick={() => go('play')}><Icon name="gamepad" /> Jelajahi Permainan</button>
      </section>

      <button className="continue" onClick={() => go('edukasi', lanjut?.id ?? null)}>
        <IconChip name={lanjut ? lanjut.icon : 'trophy'} />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <b className="text-cream">{lanjut ? 'Lanjutkan Belajar' : 'Semua materi selesai!'}</b>
            <span className="text-[.85rem] font-semibold text-y">{pct}%</span>
          </div>
          <small className="mb-2 block text-mute">{lanjut ? `Berikutnya: ${lanjut.judul}` : 'Hebat, kamu sudah membaca semua materi.'}</small>
          <div className="bar"><span style={{ width: `${pct}%` }} /></div>
        </div>
      </button>

      <div className="stat-row">
        <div className="stat"><b>{dibaca.size}/{materi.length}</b>Materi dibaca</div>
        <div className="stat"><b>{mainHariIni}</b>Main hari ini</div>
      </div>

      <h3 className="section-title">Akses Cepat</h3>
      <div className="grid2">
        {[['pengertian', 'eye', 'Apa Itu Katarak?', 'Pengertian singkat', '#ffd23f'],
          ['gejala', 'alert', 'Tanda & Gejala', 'Kenali sejak dini', '#ff8a7a'],
          ['pascaoperasi', 'heart', 'Setelah Operasi', 'Perawatan di rumah', '#5ee0a8']].map(([id, ic, j, k, c]) => (
          <button key={id} className="tile" onClick={() => go('edukasi', id)}>
            <IconChip name={ic} color={c} /><b>{j}</b><span>{k}</span>
          </button>
        ))}
        <button className="tile" onClick={() => go('play')}>
          <IconChip name="sparkle" color="#b69cff" /><b>Sensory Play</b><span>Main sambil latihan</span>
        </button>
      </div>

      <div className="tip-card">
        <IconChip name="bulb" box={44} size={20} />
        <div>
          <b className="mb-1 block text-y">Tips Hari Ini</b>
          <p className="leading-relaxed text-cream/90">{tip}</p>
        </div>
      </div>
    </div>
  )
}

function LensArt({ posisi }) {
  const spot = {
    tengah: <circle cx="50" cy="50" r="18" fill="#d9d6c8" />,
    pinggir: [0, 60, 120, 180, 240, 300].map((a) => (
      <path key={a} d="M50 14 L54 30 L46 30Z" fill="#d9d6c8" transform={`rotate(${a} 50 50)`} />
    )),
    belakang: <ellipse cx="50" cy="72" rx="22" ry="9" fill="#d9d6c8" />,
    bayi: <><circle cx="50" cy="50" r="10" fill="#d9d6c8" /><circle cx="35" cy="38" r="5" fill="#d9d6c8" /><circle cx="64" cy="62" r="6" fill="#d9d6c8" /></>,
    cedera: <path d="M30 30 L50 50 L42 58 L70 74 M50 50 L66 34" stroke="#d9d6c8" strokeWidth="5" fill="none" />,
  }[posisi]
  return (
    <svg viewBox="0 0 100 100" width="64" height="64" style={{ flex: 'none' }}>
      <circle cx="50" cy="50" r="42" fill="#2b3a4f" stroke="#ffd23f" strokeWidth="3" />
      {spot}
    </svg>
  )
}

function Detail({ m, onBack, onOpen }) {
  const { catat } = useSettings()
  useEffect(() => catat({ tipe: 'materi', game: m.judul }), [m.id])
  const idx = materi.findIndex((x) => x.id === m.id)
  const prev = materi[idx - 1], next = materi[idx + 1]
  const bacakan = () => {
    const parts = [m.judul, m.intro, ...(m.poin || []), ...(m.jenis || []).map((j) => `${j.nama}. ${j.ket}`), m.catatan || '', m.bahaya ? `Tanda bahaya. ${m.bahaya}` : '']
    speak(parts.join('. '), true)
  }
  return (
    <div className="page">
      <div className="topbar">
        <button className="round-btn" onClick={() => { window.speechSynthesis?.cancel(); onBack() }} aria-label="Kembali"><Icon name="back" /></button>
        <h2>{m.judul}</h2>
        <button className="round-btn" onClick={bacakan} aria-label="Bacakan materi"><Icon name="volume" /></button>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[.85rem] font-semibold text-mute">Materi {idx + 1} dari {materi.length}</span>
        <div className="bar flex-1"><span style={{ width: `${((idx + 1) / materi.length) * 100}%` }} /></div>
      </div>
      <section className="card flex flex-col gap-4">
        <div className="flex items-center gap-3.5">
          <IconChip name={m.icon} color={aksen[idx]} box={60} size={30} />
          <p className="lead">{m.intro}</p>
        </div>
        {m.poin && (
          <ul className="points">
            {m.poin.map((p, i) => <li key={i}><span className="dot">{i + 1}</span>{p}</li>)}
          </ul>
        )}
        {m.jenis && (
          <ul className="points">
            {m.jenis.map((j) => (
              <li key={j.nama} style={{ alignItems: 'center' }}>
                <LensArt posisi={j.posisi} />
                <div><b className="text-y">{j.nama}</b><br /><span className="text-cream/85">{j.ket}</span></div>
              </li>
            ))}
          </ul>
        )}
        {m.catatan && <div className="note flex gap-3"><span className="text-y"><Icon name="bulb" size={18} /></span><span>{m.catatan}</span></div>}
        {m.bahaya && <div className="danger"><b className="flex items-center gap-2"><Icon name="alert" size={18} /> Jangan abaikan tanda bahaya!</b>{m.bahaya}</div>}
      </section>
      <div className="pager">
        {prev ? <button onClick={() => onOpen(prev.id)}><Icon name="back" size={16} /> <span>{prev.judul}</span></button> : <span />}
        {next ? <button className="justify-end text-right" onClick={() => onOpen(next.id)}><span>{next.judul}</span> <Icon name="next" size={16} /></button>
              : <button className="justify-center" onClick={onBack}><Icon name="check" size={16} /> Selesai</button>}
      </div>
      <p className="small">Informasi ini untuk edukasi. Selalu ikuti petunjuk dokter dan rumah sakit masing-masing.</p>
    </div>
  )
}

function Edukasi({ open, setOpen, onSettings }) {
  const { dibaca } = useProgres()
  const m = materi.find((x) => x.id === open)
  if (m) return <Detail m={m} onBack={() => setOpen(null)} onOpen={setOpen} />
  const pct = Math.round((dibaca.size / materi.length) * 100)
  return (
    <div className="page">
      <Header title="Kenali Katarak" sub="Materi singkat, jelas, dan mudah dipahami." icon="book" onSettings={onSettings} />
      <div className="card flex flex-col gap-2.5">
        <div className="flex justify-between"><b>Progres Belajar</b><b className="text-y">{dibaca.size}/{materi.length} materi</b></div>
        <div className="bar"><span style={{ width: `${pct}%` }} /></div>
      </div>
      {materi.map((x, i) => {
        const sudah = dibaca.has(x.judul)
        return (
          <button key={x.id} className="row-item" onClick={() => setOpen(x.id)}>
            <IconChip name={x.icon} color={aksen[i]} box={48} size={22} />
            <div className="flex-1"><b>{x.judul}</b><small>{x.ringkas}</small></div>
            {sudah
              ? <span className="tag bg-ok/15 text-ok"><Icon name="check" size={12} /> Dibaca</span>
              : <span className="text-mute"><Icon name="next" size={16} /></span>}
          </button>
        )
      })}
      <section className="card">
        <h3 className="section-title mb-2 text-[1.05rem]">Referensi</h3>
        <ul className="small flex list-disc flex-col gap-1 pl-5">
          {referensi.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>
    </div>
  )
}

function SensoryPlay({ active, setActive, onSettings }) {
  const { terbaik } = useProgres()
  const g = games.find((x) => x.id === active)
  if (g) return <GameRunner game={g} onBack={() => setActive(null)} />
  return (
    <div className="page">
      <Header title="Sensory Play" sub="Yuk, main sambil melatih kemampuan indra!" icon="gamepad" onSettings={onSettings} />
      <p className="lead">Pilih permainan yang ingin kamu coba.</p>
      <div className="grid2">
        {games.map((x) => (
          <button key={x.id} className="tile" onClick={() => setActive(x.id)}>
            <div className="flex items-start justify-between">
              <IconChip name={x.icon} color={x.warna} size={26} box={54} />
              {terbaik[x.judul] != null && (
                <span className="tag bg-y/15 text-y"><Icon name="star" size={11} /> {terbaik[x.judul]}</span>
              )}
            </div>
            <b>{x.judul}</b><span>{x.ket}</span>
          </button>
        ))}
      </div>
      <div className="note flex gap-3">
        <span className="text-y"><Icon name="info" size={18} /></span>
        <span>Permainan ini untuk stimulasi dan hiburan, bukan terapi untuk menyembuhkan katarak. Main tanpa batas waktu, dan berhenti kalau mata terasa lelah. Pasien setelah operasi, ikuti batasan aktivitas dari dokter ya.</span>
      </div>
    </div>
  )
}

function Aktivitas({ onSettings }) {
  const { riwayat, setRiwayat } = useSettings()
  const { dibaca } = useProgres()
  const [filter, setFilter] = useState('semua')
  const main = riwayat.filter((r) => r.tipe !== 'materi')
  const selesai = main.filter((r) => r.status !== 'berhenti')
  const rata = selesai.length ? Math.round(selesai.reduce((s, r) => s + r.nilai, 0) / selesai.length) : 0
  const grafik = selesai.slice(0, 7).reverse()
  const daftar = riwayat.filter((r) => filter === 'semua' || (filter === 'materi' ? r.tipe === 'materi' : r.tipe !== 'materi'))
  const waktu = (t) => new Date(t).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
  const warnaGame = (nama) => games.find((g) => g.judul === nama)
  return (
    <div className="page">
      <Header title="Aktivitas" sub="Catatan permainan dan materi yang sudah kamu buka." icon="clock" onSettings={onSettings} />
      <div className="stat-row">
        <div className="stat"><b>{main.length}</b>Kali bermain</div>
        <div className="stat"><b>{rata}</b>Nilai rata-rata</div>
        <div className="stat col-span-2"><b>{dibaca.size} / {materi.length}</b>Materi sudah dibaca</div>
      </div>

      {grafik.length > 0 && (
        <>
          <h3 className="section-title">Perkembangan Nilai</h3>
          <div className="chart" role="img" aria-label="Grafik nilai permainan terakhir">
            {grafik.map((r, i) => (
              <div key={i} className="col">
                <small className="font-semibold text-cream">{r.nilai}</small>
                <i style={{ height: `${Math.max(r.nilai, 6) * 0.6}%` }} />
              </div>
            ))}
          </div>
          <p className="small">Nilai dari permainan yang selesai, paling kanan adalah yang terbaru.</p>
        </>
      )}

      <div className="chips">
        {[['semua', 'Semua'], ['game', 'Permainan'], ['materi', 'Materi']].map(([v, l]) => (
          <button key={v} className={`chip ${filter === v ? 'on' : ''}`} onClick={() => setFilter(v)}>{l}</button>
        ))}
      </div>

      {daftar.length === 0 ? (
        <div className="empty flex flex-col items-center gap-3">
          <IconChip name="clock" box={64} size={28} />
          Belum ada aktivitas.<br />Yuk, baca materi di Edukasi atau main di Sensory Play!
        </div>
      ) : (
        <>
          {daftar.map((r, i) => {
            const g = warnaGame(r.game)
            return (
              <div key={`${r.waktu}-${i}`} className="row-item">
                {r.tipe === 'materi'
                  ? <IconChip name="book" color="#6cc4ff" box={48} size={20} />
                  : <IconChip name={g?.icon ?? 'gamepad'} color={g?.warna} box={48} size={20} />}
                <div className="flex-1">
                  <b>{r.game}</b>
                  <small className="block">{r.tipe === 'materi' ? 'Materi dibaca' : r.status === 'berhenti' ? r.ket : 'Permainan selesai'}</small>
                  <small>{waktu(r.waktu)}</small>
                </div>
                {r.tipe !== 'materi' && <b className={`text-[1.3rem] ${r.status === 'berhenti' ? '!text-mute' : '!text-y'}`}>{r.nilai}</b>}
              </div>
            )
          })}
          <button className="btn outline" onClick={() => confirm('Hapus semua riwayat aktivitas?') && setRiwayat([])}>
            <Icon name="trash" /> Hapus Riwayat
          </button>
        </>
      )}
    </div>
  )
}

function SettingsSheet({ onClose }) {
  const { settings, setSettings } = useSettings()
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Pengaturan tampilan">
        <div className="topbar">
          <h2>Pengaturan</h2>
          <button className="round-btn" onClick={onClose} aria-label="Tutup"><Icon name="close" /></button>
        </div>
        <b>Ukuran Tulisan</b>
        <div className="seg">
          {[['Normal', 1], ['Besar', 1.15], ['Sangat Besar', 1.3]].map(([l, v]) => (
            <button key={v} className={settings.scale === v ? 'on' : ''} onClick={() => setSettings({ ...settings, scale: v })}>{l}</button>
          ))}
        </div>
        <b>Panduan Suara di Permainan</b>
        <div className="seg" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {[['Aktif', true], ['Mati', false]].map(([l, v]) => (
            <button key={l} className={settings.voice === v ? 'on' : ''} onClick={() => setSettings({ ...settings, voice: v })}>{l}</button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Shell() {
  const [tab, setTab] = useState('home')
  const [openMateri, setOpenMateri] = useState(null)
  const [activeGame, setActiveGame] = useState(null)
  const [showSettings, setShowSettings] = useState(false)
  const go = (t, sub = null) => {
    setTab(t)
    if (t === 'edukasi') setOpenMateri(sub)
    if (t === 'play') setActiveGame(null)
    window.scrollTo(0, 0)
  }
  const s = () => setShowSettings(true)
  const nav = [['home', 'home', 'Beranda'], ['edukasi', 'book', 'Edukasi'], ['play', 'grid', 'Sensory Play'], ['aktivitas', 'clock', 'Aktivitas']]
  return (
    <div className="app">
      {tab === 'home' && <Beranda go={go} onSettings={s} />}
      {tab === 'edukasi' && <Edukasi open={openMateri} setOpen={(v) => { setOpenMateri(v); window.scrollTo(0, 0) }} onSettings={s} />}
      {tab === 'play' && <SensoryPlay active={activeGame} setActive={setActiveGame} onSettings={s} />}
      {tab === 'aktivitas' && <Aktivitas onSettings={s} />}
      <nav className="nav">
        {nav.map(([id, ic, label]) => (
          <button key={id} className={tab === id ? 'active' : ''} onClick={() => go(id)} aria-current={tab === id}>
            <Icon name={ic} size={26} />{label}
          </button>
        ))}
      </nav>
      {showSettings && <SettingsSheet onClose={() => setShowSettings(false)} />}
    </div>
  )
}

export default function App() {
  return <SettingsProvider><Shell /></SettingsProvider>
}
