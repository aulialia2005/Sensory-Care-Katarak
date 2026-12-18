import React, { createContext, useContext, useEffect, useState } from 'react'

const SettingsCtx = createContext(null)
const load = (k, d) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d }
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => load('kc-settings', { scale: 1, voice: true }))
  const [riwayat, setRiwayat] = useState(() => load('kc-riwayat', []))
  useEffect(() => {
    localStorage.setItem('kc-settings', JSON.stringify(settings))
    document.documentElement.style.setProperty('--scale', settings.scale)
  }, [settings])
  useEffect(() => localStorage.setItem('kc-riwayat', JSON.stringify(riwayat)), [riwayat])
  const catat = (entry) =>
    setRiwayat((r) => {
      const now = Date.now()
      const last = r.find((x) => x.tipe === 'materi')
      if (entry.tipe === 'materi' && last?.game === entry.game && now - last.waktu < 10 * 60 * 1000) return r
      return [{ ...entry, waktu: now }, ...r].slice(0, 100)
    })
  return (
    <SettingsCtx.Provider value={{ settings, setSettings, riwayat, setRiwayat, catat }}>
      {children}
    </SettingsCtx.Provider>
  )
}
export const useSettings = () => useContext(SettingsCtx)

export function speak(text, enabled = true) {
  if (!enabled || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'id-ID'
  u.rate = 0.9
  window.speechSynthesis.speak(u)
}

let ctx
const ac = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)())

function tone({ freq = 440, type = 'sine', dur = 0.3, when = 0, vol = 0.3, slideTo }) {
  const a = ac()
  const t = a.currentTime + when
  const o = a.createOscillator()
  const g = a.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur)
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  o.connect(g).connect(a.destination)
  o.start(t)
  o.stop(t + dur + 0.05)
}

export const sounds = {
  lonceng: () => { tone({ freq: 880, dur: 1.4 }); tone({ freq: 1320, dur: 1.2, vol: 0.15 }) },
  drum: () => [0, 0.35, 0.7].forEach((w) => tone({ freq: 150, slideTo: 50, dur: 0.3, when: w, vol: 0.6 })),
  peluit: () => tone({ freq: 2000, slideTo: 2600, type: 'triangle', dur: 0.9, vol: 0.2 }),
  piano: () => [523, 659, 784].forEach((f, i) => tone({ freq: f, dur: 0.5, when: i * 0.35, type: 'triangle' })),
  sirine: () => [0, 0.5, 1].forEach((w) => tone({ freq: 600, slideTo: 1000, dur: 0.5, when: w, type: 'sawtooth', vol: 0.12 })),
  beat: (when = 0) => tone({ freq: 200, slideTo: 60, dur: 0.2, when, vol: 0.6 }),
  benar: () => { tone({ freq: 660, dur: 0.15 }); tone({ freq: 990, dur: 0.3, when: 0.15 }) },
  salah: () => tone({ freq: 220, dur: 0.35, type: 'square', vol: 0.12 }),
}

export const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5)
