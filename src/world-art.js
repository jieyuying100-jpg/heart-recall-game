import * as THREE from 'three'

const TAU = Math.PI * 2
const { sin, cos } = Math

// The courtyard is painted once, in local metres. Small variations stay put across reloads.
function map(w, h, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  paint(canvas.getContext('2d'))
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = h === 2048 ? 4 : 1
  return tex
}

function oval(c, x, y, a, b, rot, color) {
  c.beginPath()
  c.fillStyle = color
  c.ellipse(x, y, a, b, rot, 0, TAU)
  c.fill()
}

function flower(c, x, y, r, rotation, tint, heart = '#ffb856') {
  for (let i = 0; i < 5; i++) {
    const a = rotation + i * TAU / 5
    oval(c, x + cos(a) * r * .52, y + sin(a) * r * .52, r * .49, r * .35, a, tint)
  }
  oval(c, x, y, r * .24, r * .24, 0, heart)
}

export function sakuraMap(rand) {
  return map(256, 256, c => {
    // Tiny sprigs, big painted masses, then individual sunlit flowers on top.
    for (let i = 0; i < 19; i++) {
      const a = i * 2.4
      const r = rand(50, 111)
      const x = 128 + cos(a) * r
      const y = 128 + sin(a) * r
      c.strokeStyle = '#b26482'
      c.lineWidth = 1.5
      c.beginPath()
      c.moveTo(128, 126)
      c.quadraticCurveTo(x - 5, 128 + sin(a) * 45, x, y)
      c.stroke()
      flower(c, x, y, 11, a, '#f4b0cd')
    }
    for (let i = 0; i < 90; i++) {
      const a = i * 2.4
      const r = rand(0, 85)
      oval(c, 128 + cos(a) * r, 130 + sin(a) * r, rand(17, 29), rand(15, 24), a,
        ['#ffa4cb', '#ffbfd5', '#ffb7d0', '#ffceda'][i % 4])
    }
    const blooms = Array.from({ length: 115 }, (_, i) => {
      const a = 2.4 * i
      const r = 104 * Math.sqrt(rand(0, 1))
      return [128 + cos(a) * r, 127 + sin(a) * r, rand(8, 21), a]
    })
    blooms.sort((a, b) => b[1] - a[1])
    for (const [x, y, r, a] of blooms) {
      const palette = y > 150 ? ['#ffb4d4', '#ffcae0', '#ff9bc5', '#ffc7db'] :
        ['#fff3f3', '#ffdde6', '#ffe9e7', '#ffd2e4']
      flower(c, x + 1, y + 3, r, a, '#d9569030', '#d9569030')
      flower(c, x, y, r, a, palette[Math.floor(rand(0, 4))], '#ff81ab')
      for (let j = 0; j < 5; j++) {
        const b = a + j * TAU / 5
        oval(c, x + cos(b) * r * .27, y + sin(b) * r * .27, r * .08, r * .07, b, '#fff3cc')
      }
    }
  })
}

export function shrubMap(rand, roses) {
  return map(256, 160, c => {
    for (let i = 0; i < 100; i++) {
      const x = rand(15, 241)
      const y = rand(30, 127) + (x - 128) ** 2 * .0027
      c.fillStyle = '#558b66'
      c.fillRect(x - 1.5, y, 3, 166 - y)
      oval(c, x, y, 10, 22, rand(-1.25, 1.25), ['#559872', '#72b775', '#7ac898', '#9fce70'][i % 4])
      oval(c, x - 6, y + 23, 7, 15, -1.1, '#427d53')
      oval(c, x + 6, y + 33, 8, 17, .85, '#9dc65d')
    }
    for (let i = 0; i < 27; i++) {
      const x = rand(20, 236)
      const y = rand(20, 97) + (x - 128) ** 2 * .0027
      const r = rand(6, 18)
      if (roses) {
        flower(c, x, y + 2, r, x, '#c42e60')
        flower(c, x, y, r, x, i % 2 ? '#ff4990' : '#ff7895')
        flower(c, x, y - 2, r * .69, x + .6, '#ffbbbc', '#d63262')
      } else {
        flower(c, x, y, r * .88, x, i % 2 ? '#ffdf67' : '#fffdf0', '#e99747')
      }
    }
  })
}

export function groundMap(rand, trees) {
  return map(2048, 2048, c => {
    const scale = 2048 / 32
    c.setTransform(scale, 0, 0, scale, 1024, 1024)
    c.fillStyle = '#91c480'
    c.fillRect(-16, -16, 32, 32)
    for (let i = 0; i < 11000; i++) {
      const r = i % 6 ? rand(.01, .085) : rand(.4, .9)
      oval(c, rand(-16, 16), rand(-16, 16), r, r * .49, rand(-1, 1),
        i % 3 ? '#d6ec931a' : '#2f957820')
    }
    for (let i = 0; i < 4400; i++) {
      const x = rand(-14, 14), y = rand(-15, 15)
      if (i % 23 === 0) flower(c, x, y, rand(.04, .1), x, '#ffffec')
      else oval(c, x, y, .025, rand(.04, .1), rand(-.75, .75), i % 2 ? '#639e65' : '#c3dc77')
    }
    function plaza() {
      c.beginPath()
      c.rect(-2.8, -16, 5.6, 32)
      c.moveTo(6.45, -3)
      c.arc(0, -3, 6.45, 0, TAU)
      c.rect(-16, -4.36, 32, 2.72)
      c.moveTo(3.68, 8)
      c.arc(0, 8, 3.68, 0, TAU)
      c.rect(-16, 6.85, 32, 2.3)
    }
    c.save()
    plaza()
    c.clip()
    c.fillStyle = '#c99fa0'
    c.fillRect(-16, -16, 32, 32)
    c.lineJoin = 'round'
    const tile = .8
    for (let j = -21; j < 21; j++) {
      for (let i = -21; i < 21; i++) {
        const x = tile * (i + .5 * (j & 1)), y = tile * j
        c.fillStyle = '#fff4dd'
        c.fillRect(x + .009, y + .009, tile - .018, tile - .018)
        c.fillStyle = ['#ffe6cf', '#f1cebb', '#f4d7bd', '#fce1c6', '#ffebd9', '#ffdfce'][Math.floor(rand(0, 6))]
        c.fillRect(x + .025, y + .03, tile - .05, tile - .047)
      }
    }
    // Broad bands framing the straight alleys.
    for (const side of [-1, 1]) {
      for (const [w, col] of [[.26, '#a3626d'], [.22, '#fdd68d'], [.15, '#af6d79'], [.06, '#ef9c85']]) {
        c.fillStyle = col
        c.fillRect(2.6 * side - w / 2, -15, w, 30)
        c.fillRect(-16, -3 + 1.18 * side - w / 2, 32, w)
        c.fillRect(-16, 8 + .99 * side - w / 2, 32, w)
      }
    }
    function medallion(cz, radius, count) {
      c.save()
      c.translate(0, cz)
      for (let i = 0; i < count; i++) {
        c.rotate(TAU / count)
        c.beginPath()
        c.moveTo(0, 0)
        c.arc(0, 0, radius, -.004, TAU / count)
        c.fillStyle = i % 2 ? '#fff0d2' : '#ffe5ce'
        c.fill()
        c.lineWidth = .014
        c.strokeStyle = '#d6ad98'
        c.stroke()
      }
      const ring = (r, w, col) => {
        c.beginPath()
        c.arc(0, 0, r, 0, TAU)
        c.lineWidth = w
        c.strokeStyle = col
        c.stroke()
      }
      for (let r = radius - .4; r > 1; r -= .84) {
        ring(r, .023, '#cca792')
        ring(r + .018, .016, '#fffaf0')
      }
      ring(radius - .22, .42, '#ae6d7b')
      ring(radius - .22, .35, '#ffd994')
      ring(radius - .22, .27, '#d7898b')
      ring(radius - .22, .18, '#bd707e')
      ring(radius - .60, .055, '#e1a691')
      ring(radius - .70, .028, '#ffd577')
      for (let i = 0; i < count; i++) {
        c.rotate(TAU / count)
        c.fillStyle = '#ffe8a5'
        c.beginPath()
        c.moveTo(radius - .37, 0)
        c.lineTo(radius - .22, .21)
        c.lineTo(radius - .07, 0)
        c.lineTo(radius - .22, -.21)
        c.fill()
        if (i % 2 === 0) flower(c, radius - .53, 0, .16, Math.PI, '#f4a497')
      }
      c.restore()
    }
    medallion(8, 3.68, 24)
    medallion(-3, 6.45, 40)
    for (let i = 0; i < 16000; i++)
      oval(c, rand(-16, 16), rand(-16, 16), rand(.008, .04), .012, .15, '#bf7c7625')
    c.restore()
    // Contact shade and petals collect under the trees, with a few on the path.
    function shade(x, z, r, alpha) {
      const g = c.createRadialGradient(x, z, 0, x, z, r)
      g.addColorStop(0, 'rgba(81,36,82,' + alpha + ')')
      g.addColorStop(1, 'rgba(81,36,82,0)')
      c.fillStyle = g
      c.fillRect(x - r, z - r, r * 2, r * 2)
    }
    shade(0, -3, 3.8, .85)
    for (const [x, z] of trees) {
      shade(x, z, 3.7, .44)
      shade(x, z, 1.15, .55)
      for (let i = 0; i < 90; i++)
        shade(x + rand(-2.3, 3.2), z + rand(-3.2, 2.3), rand(.13, .7), .13)
    }
    for (let i = 0; i < 4200; i++) {
      const [tx, tz] = trees[i % trees.length]
      const x = i % 3 ? tx + rand(-4, 4) : rand(-12, 12)
      const z = i % 3 ? tz + rand(-4, 4) : rand(-13, 13)
      const a = rand(0, TAU), r = rand(.023, .067)
      oval(c, x, z + .014, r, r * .59, a, '#af526a60')
      oval(c, x, z, r, r * .59, a, ['#ff9ec5', '#fff8fc', '#ffbbd6'][i % 3])
    }
  })
}

export function skyMap(rand) {
  return map(2048, 1024, c => {
    const sky = c.createLinearGradient(0, 0, 0, 552)
    for (const [at, color] of [[0, '#3868cf'], [.58, '#55a8fc'], [.78, '#82d3ff'], [.94, '#fff4ed'], [1, '#f5d0e2']])
      sky.addColorStop(at, color)
    c.fillStyle = sky
    c.fillRect(0, 0, 2048, 1024)
    for (let i = 0; i < 140; i++) {
      const x = rand(0, 2048), y = rand(188, 448)
      const w = rand(22, 128)
      for (const u of [x, x - 2048, x + 2048])
        oval(c, u, y, w, rand(.5, 2.6), -.018, '#fffaf550')
    }
    for (let i = 0; i < 18; i++) {
      const x = rand(0, 2048), y = rand(384, 510), s = rand(.45, 1.08)
      for (let k = 0; k < 35; k++) {
        const dx = rand(-76, 76), r = 4 + (.3 + .7 * cos(dx / 50)) * rand(4, 32)
        const dy = rand(-9, 12) - r * .5
        for (const u of [x, x + 2048, x - 2048]) {
          oval(c, u + dx * s, y + dy * s + 5, r * 1.31 * s, r * s, 0, '#eadff4aa')
          oval(c, u + dx * s, y + dy * s, r * 1.36 * s, r * s, 0, '#fffef4de')
        }
      }
    }
  })
}
