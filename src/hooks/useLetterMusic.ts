import { useCallback, useEffect, useRef, useState } from 'react'
import {
  LETTER_FRAGMENTS,
  LETTER_MUSIC,
  normalizeLetter,
  SPRITE_SRC,
} from '../constants/letterMusic'

// A major pentatonic, used only if the sprite cannot be loaded/decoded.
const PENTATONIC = [440, 493.88, 554.37, 659.25, 739.99, 880, 987.77, 1108.73]

type Voice = {
  gain: GainNode
  node: AudioScheduledSourceNode
  stopped: boolean
}

function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null
  return (
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext ??
    null
  )
}

function createVoice(
  ctx: AudioContext,
  master: GainNode,
  buffer: AudioBuffer | null,
  letter: string,
): Voice | null {
  const key = normalizeLetter(letter)
  const now = ctx.currentTime
  const gain = ctx.createGain()
  gain.connect(master)

  const peak = LETTER_MUSIC.maxGain
  const attack = LETTER_MUSIC.attackMs / 1000
  const tail = LETTER_MUSIC.tailFadeMs / 1000
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(peak, now + attack)

  const fragment = LETTER_FRAGMENTS[key]
  if (buffer && fragment) {
    const offset = fragment.start
    const duration = Math.min(fragment.duration, buffer.duration - offset)
    if (duration > 0) {
      const node = ctx.createBufferSource()
      node.buffer = buffer
      node.connect(gain)
      gain.gain.setValueAtTime(peak, now + Math.max(duration - tail, attack))
      gain.gain.linearRampToValueAtTime(0, now + duration)
      node.start(now, offset, duration)
      return { gain, node, stopped: false }
    }
  }

  // Sprite unavailable: keep the interaction audible with a soft note.
  const code = key.charCodeAt(0)
  const index = Number.isFinite(code)
    ? ((code - 65 + 26) % PENTATONIC.length + PENTATONIC.length) % PENTATONIC.length
    : 0
  const frequency = PENTATONIC[index]
  const duration = 0.7
  const osc = ctx.createOscillator()
  const overtone = ctx.createOscillator()
  osc.type = 'triangle'
  overtone.type = 'sine'
  osc.frequency.value = frequency
  overtone.frequency.value = frequency * 2
  const overtoneGain = ctx.createGain()
  overtoneGain.gain.value = 0.25
  osc.connect(gain)
  overtone.connect(overtoneGain).connect(gain)
  gain.gain.setValueAtTime(peak * 0.7, now + attack)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
  osc.start(now)
  overtone.start(now)
  osc.stop(now + duration + 0.05)
  overtone.stop(now + duration + 0.05)
  return { gain, node: osc, stopped: false }
}

/**
 * Letter-triggered playback of the sprite song for the hero headline.
 *
 * - Audio (AudioContext + fetch/decode) is created only on the explicit
 *   tap/click that enables sound, so there is no autoplay warning.
 * - Each letter plays its own 0.6s fragment; a new letter fades the previous
 *   voice out and takes over so fragments never overlap.
 * - play() is a no-op while sound is disabled.
 */
export function useLetterMusic() {
  const [soundEnabled, setSoundEnabled] = useState(false)

  const enabledRef = useRef(false)
  const generationRef = useRef(0)
  const ctxRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const bufferRef = useRef<AudioBuffer | null>(null)
  const voiceRef = useRef<Voice | null>(null)
  const readyRef = useRef<Promise<void> | null>(null)
  const readySettledRef = useRef(false)
  const pendingLetterRef = useRef<string | null>(null)
  const playRef = useRef<(letter: string) => void>(() => {})

  const stopVoice = useCallback((fadeMs: number) => {
    const voice = voiceRef.current
    const ctx = ctxRef.current
    if (!voice || !ctx || voice.stopped) return
    voice.stopped = true
    const now = ctx.currentTime
    const end = now + Math.max(fadeMs, 5) / 1000
    const param = voice.gain.gain
    param.cancelScheduledValues(now)
    param.setValueAtTime(param.value, now)
    param.linearRampToValueAtTime(0, end)
    try {
      voice.node.stop(end + 0.02)
    } catch {
      // Already stopped.
    }
  }, [])

  const ensureReady = useCallback(() => {
    if (readyRef.current) return readyRef.current
    const generation = generationRef.current
    readySettledRef.current = false

    readyRef.current = (async () => {
      const AudioContextCtor = getAudioContextCtor()
      if (!AudioContextCtor) return

      const ctx = new AudioContextCtor({ latencyHint: 'interactive' })
      ctxRef.current = ctx
      const master = ctx.createGain()
      master.gain.value = 1
      master.connect(ctx.destination)
      masterRef.current = master

      await ctx.resume().catch(() => {})
      if (generationRef.current !== generation) return

      try {
        const response = await fetch(SPRITE_SRC)
        if (!response.ok) return
        const data = await response.arrayBuffer()
        if (generationRef.current !== generation) return
        bufferRef.current = await ctx.decodeAudioData(data)
      } catch {
        // The synthesized fallback will be used instead.
      }
    })()
      .catch(() => {})
      .finally(() => {
        readySettledRef.current = true
      })

    return readyRef.current
  }, [])

  const play = useCallback(
    (letter: string) => {
      if (!enabledRef.current || typeof window === 'undefined') return
      const ctx = ctxRef.current
      const master = masterRef.current
      if (!ctx || !master || ctx.state !== 'running' || !readySettledRef.current) {
        pendingLetterRef.current = letter
        return
      }

      stopVoice(LETTER_MUSIC.fadeOutMs)
      const voice = createVoice(ctx, master, bufferRef.current, letter)
      if (!voice) return
      voiceRef.current = voice
      voice.node.addEventListener(
        'ended',
        () => {
          voice.gain.disconnect()
          if (voiceRef.current === voice) voiceRef.current = null
        },
        { once: true },
      )
    },
    [stopVoice],
  )

  useEffect(() => {
    playRef.current = play
  }, [play])

  const toggleSound = useCallback(() => {
    if (enabledRef.current) {
      enabledRef.current = false
      pendingLetterRef.current = null
      setSoundEnabled(false)
      stopVoice(30)
      return
    }

    const generation = generationRef.current
    enabledRef.current = true
    setSoundEnabled(true)
    void ensureReady().then(() => {
      if (!enabledRef.current || generationRef.current !== generation) return
      const letter = pendingLetterRef.current ?? 'A'
      pendingLetterRef.current = null
      playRef.current(letter)
    })
  }, [ensureReady, stopVoice])

  // Silence the current fragment when the tab is hidden.
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) stopVoice(30)
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [stopVoice])

  useEffect(() => {
    return () => {
      generationRef.current += 1
      enabledRef.current = false
      pendingLetterRef.current = null
      stopVoice(20)
      const ctx = ctxRef.current
      if (ctx) {
        void ctx.close().catch(() => {})
      }
      ctxRef.current = null
      masterRef.current = null
      bufferRef.current = null
      voiceRef.current = null
      readyRef.current = null
      readySettledRef.current = false
    }
  }, [stopVoice])

  return { soundEnabled, toggleSound, play }
}
