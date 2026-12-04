export class ActiveClock {
  private previous: number
  private lastInput: number
  private fraction = 0
  constructor(
    now: number,
    private running: boolean,
  ) {
    this.previous = now
    this.lastInput = now
  }
  tick(now: number) {
    const delta = now - this.previous
    // A long gap means suspension or sleep. Count only observed, active intervals.
    if (this.running && delta > 0 && delta <= 10000)
      this.fraction += Math.max(
        0,
        Math.min(now, this.lastInput + 300000) - this.previous,
      )
    this.previous = now
    const seconds = Math.floor(this.fraction / 1000)
    this.fraction -= seconds * 1000
    return seconds
  }
  switch(now: number, running: boolean) {
    const s = this.tick(now)
    this.running = running
    if (running) this.lastInput = now
    return s
  }
  input(now: number) {
    const s = this.tick(now)
    this.lastInput = now
    return s
  }
}
export function trackActive(report: (seconds: number) => void) {
  const eligible = () =>
    document.visibilityState === 'visible' && document.hasFocus()
  const clock = new ActiveClock(Date.now(), eligible())
  const send = (seconds: number) => {
    if (seconds) report(seconds)
  }
  const tick = () => send(clock.tick(Date.now()))
  const change = () => send(clock.switch(Date.now(), eligible()))
  const stop = () => send(clock.switch(Date.now(), false))
  const input = () => {
    if (eligible()) send(clock.input(Date.now()))
  }
  const events = [
    'pointerdown',
    'keydown',
    'scroll',
    'pointermove',
    'touchstart',
  ] as const
  for (const type of events)
    window.addEventListener(type, input, { passive: true })
  window.addEventListener('focus', change)
  window.addEventListener('blur', stop)
  document.addEventListener('visibilitychange', change)
  window.addEventListener('pagehide', stop)
  const handle = setInterval(tick, 5000)
  return () => {
    stop()
    clearInterval(handle)
    for (const type of events) window.removeEventListener(type, input)
    window.removeEventListener('focus', change)
    window.removeEventListener('blur', stop)
    document.removeEventListener('visibilitychange', change)
    window.removeEventListener('pagehide', stop)
  }
}
