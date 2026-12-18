import React, { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../Icon.jsx'
import { speak, sounds, shuffle, useSettings } from '../utils.jsx'

const ROUNDS = 5

const SHAPES = {
  Lingkaran: <circle cx="50" cy="50" r="38" fill="#e8222a" />,
  Segitiga: <polygon points="50,10 92,88 8,88" fill="#14a44d" />,
  Persegi: <rect x="14" y="14" width="72" height="72" fill="#0b7de0" />,
  Bintang: <polygon points="50,6 62,38 96,38 68,58 79,92 50,72 21,92 32,58 4,38 38,38" fill="#f5b400" />,
  'Persegi Panjang': <rect x="6" y="28" width="88" height="44" fill="#8e2de2" />,
}
const PICTURES = {
  Apel: ['apple', '#e8222a'], Wortel: ['carrot', '#ff7a00'], Kucing: ['cat', '#555'], Mobil: ['car', '#0b7de0'],
  Rumah: ['home', '#8b4513'], Matahari: ['sun', '#f5a400'], Ikan: ['fish', '#0b9de0'], Pohon: ['tree', '#16a34a'],
}
const Star = ({ n }) => <span className="inline-flex items-center gap-2"><Icon name="star" size={20} /> {n}</span>
const COLORS = { Merah: '#e8222a', Kuning: '#ffd400', Biru: '#0b7de0', Hijau: '#16a34a', Oranye: '#ff7a00', Ungu: '#8e2de2' }
const SOUNDS = { Lonceng: 'lonceng', Drum: 'drum', Peluit: 'peluit', Piano: 'piano', Sirine: 'sirine' }

function makeRound(type) {
  const bank = { bentuk: SHAPES, gambar: PICTURES, warna: COLORS, suara: SOUNDS }[type]
  const keys = Object.keys(bank)
  const answer = keys[Math.floor(Math.random() * keys.length)]
  const options = shuffle([answer, ...shuffle(keys.filter((k) => k !== answer)).slice(0, 3)])
  return { answer, options }
}

const prompts = {
  bentuk: () => 'Apa bentuk gambar di bawah ini?',
  gambar: () => 'Gambar apakah ini?',
  warna: (a) => `Temukan warna ${a.toLowerCase()}!`,
  suara: () => 'Dengarkan, lalu tebak suara apa ini?',
}

function ChoiceGame({ type, onFinish, onProgress }) {
  const { settings } = useSettings()
  const [round, setRound] = useState(1)
  const [score, setScore] = useState(0)
  const [q, setQ] = useState(() => makeRound(type))
  const [picked, setPicked] = useState(null)

  useEffect(() => {
    speak(prompts[type](q.answer), settings.voice)
    if (type === 'suara') setTimeout(() => sounds[SOUNDS[q.answer]](), 1800)
  }, [q])

  const choose = (opt) => {
    if (picked) return
    setPicked(opt)
    const ok = opt === q.answer
    if (ok) { sounds.benar(); setScore((s) => s + 1) } else sounds.salah()
    onProgress(score + (ok ? 1 : 0), round)
    speak(ok ? 'Hebat, benar!' : `Jawabannya ${q.answer}`, settings.voice)
    setTimeout(() => {
      if (round >= ROUNDS) onFinish(score + (ok ? 1 : 0), ROUNDS)
      else { setRound((r) => r + 1); setPicked(null); setQ(makeRound(type)) }
    }, 1800)
  }
  const cls = (opt) => (!picked ? '' : opt === q.answer ? 'correct' : opt === picked ? 'wrong' : '')

  return (
    <div className="game-stage">
      <div className="progress"><span>Soal {round} dari {ROUNDS}</span><Star n={score} /></div>
      <div className="dots">{Array.from({ length: ROUNDS }, (_, i) => <span key={i} className={i < round ? 'on' : ''} />)}</div>
      <p className="question">{prompts[type](q.answer)}</p>

      {type === 'bentuk' && (
        <div className="big-display"><svg viewBox="0 0 100 100" width="75%">{SHAPES[q.answer]}</svg></div>
      )}
      {type === 'gambar' && <div className="big-display"><Icon name={PICTURES[q.answer][0]} color={PICTURES[q.answer][1]} size={150} /></div>}
      {type === 'suara' && (
        <button className="play-btn" onClick={() => sounds[SOUNDS[q.answer]]()} aria-label="Putar suara">
          <div style={{ textAlign: 'center' }}><Icon name="volume" size={64} /><div>Putar Suara</div></div>
        </button>
      )}

      {type === 'warna' ? (
        <div className="color-grid">
          {q.options.map((o) => (
            <button key={o} aria-label={o} className={`color-btn ${cls(o)}`}
              style={{ background: COLORS[o] }} onClick={() => choose(o)} />
          ))}
        </div>
      ) : (
        <div className="answers">
          {q.options.map((o) => (
            <button key={o} className={`ans ${cls(o)}`} onClick={() => choose(o)}>{o}</button>
          ))}
        </div>
      )}
      <p className={`feedback ${picked ? (picked === q.answer ? 'ok' : 'no') : ''}`}>
        {picked && (picked === q.answer ? <><Icon name="check" /> Benar! Hebat!</> : <><Icon name="close" /> Jawabannya: {q.answer}</>)}
      </p>
    </div>
  )
}

function MemoryGame({ onFinish, onProgress }) {
  const { settings } = useSettings()
  const cards = useMemo(() => shuffle(['Apel', 'Ikan', 'Matahari', 'Apel', 'Ikan', 'Matahari']).map((e, i) => ({ id: i, e })), [])
  const [open, setOpen] = useState([])
  const [done, setDone] = useState([])
  const [tries, setTries] = useState(0)
  useEffect(() => speak('Cari dua gambar yang sama!', settings.voice), [])

  const flip = (c) => {
    if (open.length === 2 || open.includes(c.id) || done.includes(c.id)) return
    const next = [...open, c.id]
    setOpen(next)
    if (next.length === 2) {
      setTries((t) => t + 1)
      const [a, b] = next.map((id) => cards[id])
      setTimeout(() => {
        if (a.e === b.e) {
          sounds.benar()
          const d = [...done, a.id, b.id]
          setDone(d)
          onProgress(d.length / 2, tries + 1)
          if (d.length === cards.length) {
            speak('Hebat! Semua pasangan ketemu!', settings.voice)
            setTimeout(() => onFinish(3, Math.max(3, tries + 1)), 1200)
          }
        } else { sounds.salah(); onProgress(done.length / 2, tries + 1) }
        setOpen([])
      }, 1100)
    }
  }
  return (
    <div className="game-stage">
      <div className="progress"><span>Pasangan: {done.length / 2} / 3</span><span>Percobaan: {tries}</span></div>
      <p className="question">Cari dua gambar yang sama!</p>
      <div className="memory-grid">
        {cards.map((c) => {
          const isOpen = open.includes(c.id), isDone = done.includes(c.id)
          return (
            <button key={c.id} className={`mem ${isOpen ? 'open' : ''} ${isDone ? 'done' : ''}`}
              onClick={() => flip(c)} aria-label={isOpen || isDone ? c.e : 'Kartu tertutup'}>
              {isOpen || isDone ? <Icon name={PICTURES[c.e][0]} color={isDone ? '#111' : PICTURES[c.e][1]} size={52} /> : '?'}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function RhythmGame({ onFinish, onProgress }) {
  const { settings } = useSettings()
  const [round, setRound] = useState(1)
  const [score, setScore] = useState(0)
  const [target, setTarget] = useState(2)
  const [taps, setTaps] = useState(0)
  const [phase, setPhase] = useState('ready')
  const timer = useRef()

  const listen = () => {
    setPhase('listen'); setTaps(0)
    for (let i = 0; i < target; i++) sounds.beat(i * 0.7)
    setTimeout(() => { setPhase('tap'); speak('Sekarang giliranmu, ketuk!', settings.voice) }, target * 700 + 300)
  }
  const tap = () => {
    if (phase !== 'tap') return
    sounds.beat()
    const n = taps + 1
    setTaps(n)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => check(n), 1600)
  }
  const check = (n) => {
    const ok = n === target
    setPhase('result')
    if (ok) { sounds.benar(); setScore((s) => s + 1) } else sounds.salah()
    onProgress(score + (ok ? 1 : 0), round)
    speak(ok ? 'Pas sekali!' : `Tadi ada ${target} ketukan`, settings.voice)
    setTimeout(() => {
      if (round >= ROUNDS) onFinish(score + (ok ? 1 : 0), ROUNDS)
      else { setRound((r) => r + 1); setTarget(2 + Math.floor(Math.random() * 4)); setPhase('ready') }
    }, 2000)
  }
  useEffect(() => { speak('Dengarkan ketukan, lalu ikuti dengan mengetuk tombol', settings.voice); return () => clearTimeout(timer.current) }, [])

  return (
    <div className="game-stage">
      <div className="progress"><span>Ronde {round} dari {ROUNDS}</span><Star n={score} /></div>
      <div className="dots">{Array.from({ length: ROUNDS }, (_, i) => <span key={i} className={i < round ? 'on' : ''} />)}</div>
      <p className="question">
        {phase === 'ready' && 'Tekan tombol untuk mendengar ketukan'}
        {phase === 'listen' && <><Icon name="ear" /> Dengarkan baik-baik...</>}
        {phase === 'tap' && 'Ketuk tombol sebanyak yang kamu dengar!'}
        {phase === 'result' && (taps === target ? <><Icon name="check" /> Pas sekali!</> : `Tadi ada ${target} ketukan`)}
      </p>
      {phase === 'ready' ? (
        <button className="play-btn" onClick={listen}>
          <div style={{ textAlign: 'center' }}><Icon name="volume" size={60} /><div>Dengar</div></div>
        </button>
      ) : (
        <button className="play-btn" onClick={tap} disabled={phase !== 'tap'}
          style={{ opacity: phase === 'tap' ? 1 : 0.5 }}>
          <div style={{ textAlign: 'center' }}><Icon name="drum" size={60} /><div>KETUK</div></div>
        </button>
      )}
      <div className="tap-count">{phase === 'tap' || phase === 'result' ? taps : ''}</div>
    </div>
  )
}

export default function GameRunner({ game, onBack }) {
  const { catat, settings } = useSettings()
  const [result, setResult] = useState(null)
  const [key, setKey] = useState(0)
  const progress = useRef(null)
  const onProgress = (benar, dijawab) => { progress.current = { benar, dijawab } }
  const catatBerhenti = () => {
    const p = progress.current
    progress.current = null
    if (!p || p.dijawab === 0) return
    const memori = game.id === 'cocok'
    catat({
      tipe: 'game', status: 'berhenti', game: game.judul,
      nilai: Math.round(memori ? (p.benar / 3) * 100 : (p.benar / p.dijawab) * 100),
      ket: memori ? `Dihentikan, ${p.benar} dari 3 pasangan` : `Dihentikan di soal ${p.dijawab} dari ${ROUNDS}`,
    })
  }
  const latest = useRef(catatBerhenti)
  latest.current = catatBerhenti
  useEffect(() => () => latest.current(), [])

  const finish = (benar, total) => {
    progress.current = null
    const nilai = game.id === 'cocok' ? Math.round((3 / total) * 100) : Math.round((benar / total) * 100)
    setResult(nilai)
    catat({ tipe: 'game', status: 'selesai', game: game.judul, nilai })
    speak(nilai >= 80 ? 'Luar biasa!' : nilai >= 60 ? 'Bagus sekali!' : 'Tetap semangat!', settings.voice)
  }

  return (
    <div className="page">
      <div className="topbar">
        <button className="round-btn" onClick={() => { window.speechSynthesis?.cancel(); onBack() }} aria-label="Kembali"><Icon name="back" /></button>
        <h2>{game.judul}</h2>
        <div className="grid size-[52px] flex-none place-items-center rounded-2xl" style={{ background: game.warna + '24', color: game.warna }}><Icon name={game.icon} /></div>
      </div>
      {result === null ? (
        <>
          {game.id === 'cocok' && <MemoryGame key={key} onFinish={finish} onProgress={onProgress} />}
          {game.id === 'irama' && <RhythmGame key={key} onFinish={finish} onProgress={onProgress} />}
          {['bentuk', 'gambar', 'warna', 'suara'].includes(game.id) && <ChoiceGame key={key} type={game.id} onFinish={finish} onProgress={onProgress} />}
          <p className="small" style={{ textAlign: 'center' }}>Mata terasa lelah? Berhenti dulu dan istirahat ya.</p>
        </>
      ) : (
        <div className="card result">
          <div className="ring-score">
            <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#272a31" strokeWidth="10" />
              <circle cx="60" cy="60" r="52" fill="none" stroke={game.warna} strokeWidth="10" strokeLinecap="round"
                strokeDasharray={`${(result / 100) * 326.7} 326.7`} />
            </svg>
            <div className="text-center"><div className="score">{result}</div><small className="text-mute">dari 100</small></div>
          </div>
          <div className="flex gap-1.5 text-[1.6rem]">
            {[1, 2, 3].map((n) => (
              <span key={n} style={{ color: result >= [1, 50, 80][n - 1] ? '#ffd23f' : '#33363f' }}><Icon name="star" size={30} /></span>
            ))}
          </div>
          <p className="title-xl" style={{ fontSize: '1.4rem' }}>
            {result >= 80 ? 'Luar biasa!' : result >= 60 ? 'Bagus sekali!' : 'Tetap semangat!'}
          </p>
          <button className="btn primary" onClick={() => { setResult(null); setKey((k) => k + 1) }}>Main Lagi</button>
          <button className="btn outline" onClick={onBack}>Pilih Permainan Lain</button>
        </div>
      )}
    </div>
  )
}
