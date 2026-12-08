window.addEventListener('load', () => {
  navigator.serviceWorker.register('../sw.js?v=4', {
    scope: '/a/',
  })
})
const form = document.getElementById('fs')
const input = document.getElementById('is')
if (form && input) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    processUrl(input.value, '/p')
  })
}

function processUrl(value, path) {
  let url = value.trim()
  if (!url) return
  if (!isUrl(url)) {
    const engine = localStorage.getItem('engine')
    const query = encodeURIComponent(url)
    if (!engine || engine === 'https://horizensearch.com/?q=') {
      location.href = 'https://horizensearch.com/?q=' + query
      return
    }
    url = engine + query
  } else if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url
  }
  sessionStorage.setItem('GoUrl', __uv$config.encodeUrl(url))
  const dy = localStorage.getItem('dy')
  if (path) {
    location.href = path
  } else if (dy === 'true') {
    window.location.href = '/a/q/' + __uv$config.encodeUrl(url)
  } else {
    window.location.href = '/a/' + __uv$config.encodeUrl(url)
  }
}

function go(value) {
  processUrl(value, '/p')
}

function blank(value) {
  processUrl(value)
}
function dy(value) {
  processUrl(value, '/a/q/' + __uv$config.encodeUrl(value))
}
function isUrl(value) {
  if (/\s/.test(value)) return false
  const hasScheme = /^https?:\/\//i.test(value)
  const host = value.split(/[/?#]/, 1)[0]
  if (!hasScheme && !/^[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+(?::\d+)?$/u.test(host)) return false
  try {
    return Boolean(new URL(hasScheme ? value : 'https://' + value).hostname)
  } catch {
    return false
  }
}
