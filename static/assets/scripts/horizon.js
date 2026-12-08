const horizonStatus = document.querySelector('[data-horizon-status]')
if (horizonStatus) {
  horizonStatus.innerHTML = `
    <span data-weather title="San Jose weather">San Jose · —</span>
    <span data-battery hidden></span>
    <time data-clock></time>
  `

  const clock = horizonStatus.querySelector('[data-clock]')
  const timeFormat = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
  const updateClock = () => {
    const now = new Date()
    clock.dateTime = now.toISOString()
    clock.textContent = timeFormat.format(now)
  }
  updateClock()
  setInterval(updateClock, 1000)

  if (typeof navigator.getBattery === 'function') {
    navigator.getBattery().then((battery) => {
      const indicator = horizonStatus.querySelector('[data-battery]')
      const updateBattery = () => {
        indicator.textContent = `Battery ${Math.round(battery.level * 100)}%${battery.charging ? ' ⚡' : ''}`
      }
      updateBattery()
      indicator.hidden = false
      battery.addEventListener('levelchange', updateBattery)
      battery.addEventListener('chargingchange', updateBattery)
    }).catch(() => {})
  }

  async function updateWeather() {
    try {
      const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.3382&longitude=-121.8863&current=temperature_2m')
      if (!response.ok) return
      const { current } = await response.json()
      if (!Number.isFinite(current?.temperature_2m)) return
      horizonStatus.querySelector('[data-weather]').textContent = `San Jose · ${Math.round(current.temperature_2m)}°C`
    } catch {
      // Keep the location label visible when weather is temporarily unavailable.
    }
  }
  updateWeather()
  setInterval(updateWeather, 15 * 60 * 1000)
}
