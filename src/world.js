import * as THREE from 'three'
import { groundMap, sakuraMap, shrubMap, skyMap } from './world-art.js'

const { PI, sin, cos, abs } = Math
const TAU = PI * 2

// A fixed seed keeps trees, flowers and their collision shapes identical in every playthrough.
function gardenRandom() {
  let seed = 58393
  return (a, b) => {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0
    return a + (b - a) * seed / 4294967296
  }
}

function courtyardTools(scene) {
  const rand = gardenRandom()
  const batches = new Map()
  const frame = new THREE.Matrix4()
  const dummy = new THREE.Object3D()
  const stone = new THREE.MeshLambertMaterial()
  const gold = new THREE.MeshPhongMaterial({ specular: 0xffdd9a, shininess: 28 })
  const lit = new THREE.MeshBasicMaterial()
  const cube = new THREE.BoxGeometry()
  const globe = new THREE.SphereGeometry(1, 8, 5)
  const cyls = new Map()
  const axis = new THREE.Vector3(0, 1, 0)
  const side = new THREE.Vector3()
  const orient = new THREE.Quaternion()
  const obstacles = []
  function stamp(geo, x, y, z, w, h, d, color, rot = 0, mat = stone) {
    const id = mat.id + ':' + geo.id
    if (!batches.has(id)) batches.set(id, {geo, mat, items: []})
    const batch = batches.get(id)
    dummy.position.set(x, y, z)
    dummy.scale.set(w, h, d)
    if (typeof rot === 'number') dummy.rotation.set(0, rot, 0)
    else if (rot.isQuaternion) dummy.quaternion.copy(rot)
    else dummy.rotation.copy(rot)
    dummy.updateMatrix()
    batch.items.push([dummy.matrix.clone().premultiply(frame), new THREE.Color(color)])
  }
  function box(...args) { stamp(cube, ...args) }
  function ball(x, y, z, r, color, mat, h = 1, d = 1) {
    stamp(globe, x, y, z, r, r * h, r * d, color, 0, mat)
  }
  function cylinder(ratio, n = 12) {
    const key = ratio + ':' + n
    if (!cyls.has(key)) cyls.set(key, new THREE.CylinderGeometry(ratio, 1, 1, n))
    return cyls.get(key)
  }
  function drum(x, y, z, r, h, color, ratio = 1, n = 12, mat = stone) {
    stamp(cylinder(ratio, n), x, y, z, r, h, r, color, 0, mat)
  }
  function limb(a, b, r, ratio, color, n = 6, mat = stone) {
    side.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const h = side.length()
    orient.setFromUnitVectors(axis, side.normalize())
    stamp(cylinder(ratio, n), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2,
      r, h, r, color, orient, mat)
  }
  function finish() {
    for (const { geo, mat, items } of batches.values()) {
      const group = new THREE.InstancedMesh(geo, mat, items.length)
      items.forEach(([matrix, tint], index) => {
        group.setMatrixAt(index, matrix)
        group.setColorAt(index, tint)
      })
      group.receiveShadow = !mat.isMeshBasicMaterial
      group.castShadow = (mat === stone || mat === gold)
      scene.add(group)
    }
    batches.clear()
  }
  return { rand, stamp, box, ball, drum, limb, lit, gold, stone, finish, obstacles, frame }
}

function makeSky(scene, {rand, stamp, lit}) {
  scene.background = new THREE.Color(0xffeae7)
  scene.fog = new THREE.Fog(0xffe9ed, 11, 53)
  const sky = new THREE.Mesh(new THREE.SphereGeometry(49, 48, 28), new THREE.MeshBasicMaterial({
    map: skyMap(gardenRandom()), side: THREE.BackSide, fog: false, depthWrite: false
  }))
  sky.renderOrder = 10
  scene.add(sky)
  const hill = new THREE.SphereGeometry(1, 10, 6)
  for (let i = 0; i < 36; i++) {
    const a = i * TAU / 36
    const r = rand(35, 42)
    stamp(hill, cos(a) * r, -4, sin(a) * r, rand(6, 13), rand(6, 12), rand(5, 11),
      [0x83b4d4, 0x89b2c4, 0x92cfcc, 0x86cdbe][i % 4], a, lit)
  }
  return sky
}

function makeGarden(scene, kit) {
  const {rand, stamp, drum, limb, box, ball, lit, gold, obstacles} = kit
  const trees = []
  for (const s of [-1, 1]) {
    for (const z of [-10.4, -5.2, .85, 5.7, 11.65]) trees.push([s * rand(7.15, 7.75), z + rand(-.33, .33)])
    for (let i = 0; i < 4; i++) trees.push([s * rand(13.4, 15.1), -11 + i * 7.3])
    for (const x of [3.4, 9.5]) trees.push([x * s, 15.7])
  }
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(32, 32),
    new THREE.MeshLambertMaterial({ map: groundMap(rand, trees) }))
  ground.rotation.x = -PI / 2
  ground.receiveShadow = true
  scene.add(ground)
  const beyond = new THREE.Mesh(new THREE.CircleGeometry(51, 48), new THREE.MeshBasicMaterial({color: 0x8ab495}))
  beyond.rotation.x = -PI / 2
  beyond.position.y = -.15
  scene.add(beyond)
  const sprig = new THREE.PlaneGeometry()
  function leaves(map) {
    const foliage = new THREE.MeshBasicMaterial({map, alphaTest: .43})
    // Each sprig sits on a branch in world space. Face its petals towards the viewer so
    // orbiting the camera never exposes the paper-thin edge of a flower cluster.
    foliage.onBeforeCompile = shader => {
      shader.vertexShader = shader.vertexShader.replace('#include <project_vertex>', `
        vec4 center = modelViewMatrix * instanceMatrix[3];
        vec2 scale = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        float turn = instanceMatrix[0].y * .6 / scale.x;
        vec2 rot = vec2(cos(turn), sin(turn));
        vec4 mvPosition = center;
        mvPosition.xy += mat2(rot.x,rot.y,-rot.y,rot.x) * (position.xy * scale);
        gl_Position = projectionMatrix * mvPosition;
      `)
    }
    return foliage
  }
  const blossom = leaves(sakuraMap(rand))
  const rose = leaves(shrubMap(rand, true))
  const daisy = leaves(shrubMap(rand, false))
  const bark = [0x683e53, 0x815465, 0x79485c, 0x6b4251]
  const cloud = new THREE.IcosahedronGeometry(1, 0)

  function floweringBough(x, y, z, r, index) {
    // The opaque interior provides volume and casts dappled shadows.
    stamp(cloud, x, y, z, r * .62, r * .3, r * .57, 0xff92bd, index)
    const n = r < 1.06 || abs(x) > 11 || z > 14 ? 9 : 14
    for (let i = 0; i < n; i++) {
      const a = 2.4 * i, v = 2 * i / (n - 1) - 1, radial = Math.sqrt(1 - v * v)
      const size = r * rand(.64, 1.26)
      const rot = new THREE.Euler(rand(-.7, .7) - v * .65, PI / 2 - a, rand(-1, 1), 'YXZ')
      const shade = v + rand(-.4, .4) + (sin(a) - cos(a)) * .23
      stamp(sprig, x + cos(a) * r * .71 * radial, y + v * r * .42, z + sin(a) * r * .71 * radial,
        size, size * .83, 1, shade > .38 ? 0xfffdfa : shade > -.1 ? 0xffe8f6 : shade > -.67 ? 0xffbad4 : 0xe790bc,
        rot, blossom)
    }
  }

  function plantTree(x, z, i) {
    const b = bark[i % 4], s = -Math.sign(x), r = rand(.88, 1.14)
    const a = [x + rand(-.28, .28), rand(1.03, 1.37), z + rand(-.27, .27)]
    const fork = [x + .49 * s, rand(2.16, 2.55), z + rand(-.27, .27)]
    const root = [x, 0, z]
    limb(root, a, .39, .67, b, 9)
    stamp(cloud, ...a, .302, .36, .302, b)
    stamp(cloud, ...fork, .258, .28, .258, b)
    limb(a, fork, .28, .83, b, 9)
    for (let j = 0; j < 6; j++) {
      const angle = j * PI / 3
      limb([x, .48, z], [x + cos(angle) * .78, 0, z + sin(angle) * .78], .22, .08, b)
    }
    for (let j = 0; j < 7; j++) {
      const angle = j * 2.4 + i * .23
      const dist = j === 6 ? .33 : rand(1.35, 2.37) * r
      const x1 = x + s * .82 + cos(angle) * dist
      const z1 = z + sin(angle) * dist
      const y1 = (j === 6 ? 6.27 : rand(4.05, 5.49)) * r
      const elbow = [x1 * .5 + fork[0] * .5 + rand(-.3, .3), (y1 + fork[1]) / 2 - .3, z1 * .5 + z * .5]
      const end = [x1, y1, z1]
      limb(fork, elbow, .165, .67, b)
      stamp(cloud, ...elbow, .12, .131, .12, b)
      limb(elbow, end, .115, .18, b)
      const twig = [x1 + cos(angle - .8), y1 - rand(.44, .9), z1 + sin(angle - .8)]
      limb(elbow, twig, .073, .18, b)
      if (abs(x) < 8 && z < 14) {
        const [ex, ey, ez] = elbow
        const curl = [ex + .45 * sin(angle * 3), ey + .26, ez + .4 * cos(angle * 3)]
        limb(elbow, curl, .046, .18, b)
        stamp(sprig, ...curl, .42, .36, 1, 0xffbedb, 1 + j * 2.4, blossom)
        stamp(sprig, ...curl, .47, .34, 1, 0xffcae5, 2.5 + j * 2.4, blossom)
      }
      floweringBough(x1, y1, z1, rand(1.25, 1.87) * r, j)
      if (abs(x) < 8 && z < 14) floweringBough(...twig, rand(.61, 1.05), j)
    }
    if (abs(x) < 12 && z < 13) obstacles.push({x, z, r: .49})
  }
  trees.forEach(([x, z], i) => plantTree(x, z, i))

  function hedge(x, y, z, radius, mat, scale = 1) {
    const n = Math.ceil(radius * 11)
    stamp(cloud, x, y + .06, z, radius * .96, .34 * scale, radius * .96, 0x549161, x)
    stamp(sprig, x, y + .343 * scale, z, radius * 1.96, .68 * scale, 1, 0xfffdfa, x, mat)
    for (let i = 0; i < n; i++) {
      const a = TAU * i / n
      const w = rand(.7, 1.2) * scale, h = w * .68
      const d = radius * rand(.65, .98)
      stamp(sprig, x + cos(a) * d, y + h * .46, z + sin(a) * d, w, h, 1,
        i % 3 ? 0xffffff : 0xf4dafa, new THREE.Euler(-.23, PI / 2 - a, rand(-.18, .18), 'YXZ'), mat)
    }
  }
  for (const [x, z] of trees) hedge(x, .015, z, .92, x * z > 0 ? rose : daisy, 1.19)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 34; i++) {
      const z = -12 + i * .75
      if (abs(z + 3) < 1.67 || abs(z - 8) < 1.48) continue
      const dist = abs(z + 3) < 6.45 ? Math.sqrt(6.45 ** 2 - (z + 3) ** 2) : 0
      // Leave a clear lane from the first rendezvous to the fountain promenade.
      const x = Math.max(2.95, dist, 3.12 + cos(z * .8) * .2,
        z > 0 && z < 3.8 ? 6.25 - z * .16 : 0)
      hedge(s * (x + .47), .01, z, .43, i % 5 < 3 ? rose : daisy, .86)
      hedge(s * 11.74, .01, z, .56, i % 4 ? daisy : rose, 1.21)
    }
    for (let i = 0; i < 8; i++) {
      hedge(s * (3.6 + i), .01, -11.7, .62, rose, 1.1)
      hedge(s * (3.6 + i), .01, 12.8, .62, daisy, 1.15)
    }
  }
  function lantern(x, z) {
    drum(x, .11, z, .26, .22, 0xf6e5d5)
    drum(x, .285, z, .21, .16, 0xdba060, .7, 12, gold)
    drum(x, 1.24, z, .089, 1.94, 0x534058, .62)
    for (const y of [.48, 1.8, 2.06, 2.77]) drum(x, y, z, .107, .072, 0xf1b35c, 1, 12, gold)
    drum(x, 2.18, z, .125, .22, 0x563950, 2.3, 6)
    drum(x, 2.48, z, .221, .48, 0xfff7bc, 1.14, 6, lit)
    drum(x, 2.82, z, .318, .28, 0x70476b, .18, 6)
    for (let j = 0; j < 6; j++) {
      const a = j * TAU / 6
      limb([x + sin(a) * .22, 2.24, z + cos(a) * .22], [x + sin(a) * .265, 2.73, z + cos(a) * .265],
        .019, 1, 0x97634d)
    }
    ball(x, 3, z, .074, 0xffc96e, gold, 1.5)
    obstacles.push({x, z, r: .235})
  }
  for (const s of [-1, 1]) {
    for (const [x,z] of [[4.1,-9.65],[6.96,-1.23],[4.1,6.34],[4.1,10.14]]) lantern(x * s, z)
    for (const z of [3.38, -8.05]) {
      const x = 9.52 * s
      for (let i = 0; i < 5; i++) {
        box(x + .141 * (i - 2), .47, z, .128, .072, 2.18, 0xc67964)
        if (i < 4) box(x + s * (.3 + .035 * i), .645 + i * .15, z, .069, .135, 2.18, 0xb5715a)
      }
      for (const t of [-1, 1]) {
        box(x, .368, z + t * .91, .78, .105, .081, 0x534059)
        box(x + s * .33, .765, z + t * .91, .07, .82, .072, 0x534059)
        box(x, .77, z + t * .91, .72, .073, .1, 0xffbd70, 0, gold)
        for (const u of [-1, 1]) box(x + u * .278, .38, z + t * .91, .062, .76, .062, 0x534059)
      }
      for (const t of [-.72, 0, .72]) obstacles.push({x, z: z + t, r: .42})
    }
  }
}

function makeCastle({box, stamp, drum, ball, gold, lit, frame}) {
  // Scale around the palace terrace to preserve a glimpse of blue sky above the clock tower.
  frame.makeScale(.78, .72, .78).setPosition(0, .92, -6.96)
  const cream = 0xffeed6, trim = 0xe3b19c, rose = 0xc35a85, brass = 0xffcb64
  const arch = new THREE.Shape()
  arch.moveTo(-.5, 0)
  arch.lineTo(-.5, .68)
  arch.quadraticCurveTo(-.5, .91, 0, 1)
  arch.quadraticCurveTo(.5, .91, .5, .68)
  arch.lineTo(.5, 0)
  arch.closePath()
  const panel = new THREE.ShapeGeometry(arch, 5)
  function window(x, y, z, w, h, a = 0) {
    const dx = sin(a), dz = cos(a)
    stamp(panel, x, y - .042, z, w + .23, h + .22, 1, trim, a)
    stamp(panel, x + dx * .021, y, z + dz * .021, w + .14, h + .13, 1, 0xfffedb, a)
    stamp(panel, x + dx * .042, y + .02, z + dz * .042, w, h, 1, 0x4a71a2, a)
    box(x + dx * .051, y + .46 * h, z + dz * .051, .048, h * .91, .04, 0xffd796, a)
    box(x + dx * .051, y + .64 * h, z + dz * .051, w, .05, .04, 0xffd796, a)
    box(x, y - .032, z, w + .34, .118, .28, cream, a)
  }
  function turret(x, z, h, r, roofH, color, pennant) {
    drum(x, h / 2, z, r, h, cream, 1, 18)
    for (const y of [.53, h - 2.8, h - .58, h - .08]) {
      drum(x, y, z, r * 1.08, .19, trim, 1, 18)
      drum(x, y + .105, z, r * 1.12, .11, cream, 1, 18)
    }
    if (r > 1.3) {
      for (const a of [-1.03, 0, 1.03]) {
        window(x + sin(a) * r, h - 2.35, z + cos(a) * r, r * .34, 1.41, a)
        if (h > 6.2) window(x + sin(a) * r, h - 5.25, z + cos(a) * r, r * .33, 1.55, a)
      }
    } else window(x, h - 2.24, z + r, .33, 1.32)
    drum(x, h + .07, z, r * 1.22, .16, brass, 1, 18, gold)
    drum(x, h + roofH * .158, z, r * 1.24, roofH * .268, color, .59, 18)
    drum(x, h + roofH * .63, z, r * .785, roofH * .78, color, .031, 18)
    drum(x, h + roofH * .28, z, r * .8, .076, brass, 1, 18, gold)
    drum(x, h + roofH * .84, z, r * .221, .071, brass, 1, 18, gold)
    const top = h + roofH
    ball(x, top, z, .158, brass, gold, 1.18)
    drum(x, top + .37, z, .047, .79, brass, .15, 7, gold)
    if (pennant) {
      const s = Math.min(r, 1.55)
      drum(x, top + .46 * s, z, .037, .92 * s, 0xb66c54)
      stamp(flag, x, top + .888 * s, z, s, s, s, 0xff4679, 0, lit)
    }
  }
  const banner = new THREE.Shape()
  banner.moveTo(0, 0)
  banner.lineTo(.44, .03)
  banner.lineTo(.74, -.066)
  banner.lineTo(1.36, -.038)
  banner.lineTo(1.04, -.245)
  banner.lineTo(1.27, -.45)
  banner.lineTo(.73, -.52)
  banner.lineTo(.35, -.41)
  banner.lineTo(0, -.45)
  const flag = new THREE.ShapeGeometry(banner)
  // Offset the spires in depth to give the skyline parallax when orbiting.
  box(0, 3.32, -21, 22, 6.65, 4.2, 0xffdbd4)
  box(0, 6.58, -21, 22.46, .34, 4.46, cream)
  box(0, 6.87, -21, 21.5, .35, 4.23, 0x8a78ad)
  box(0, 5.5, -19.8, 5, 11, 4, 0xffeada)
  box(0, 10.98, -19.8, 5.42, .32, 4.44, trim)
  box(0, 11.18, -19.8, 5.44, .132, 4.46, brass, 0, gold)
  for (let i = -8; i <= 8; i++) box(i * 1.25, 7.15, -19, .68, .87, .42, cream)
  turret(0, -21.35, 11.35, 2.04, 4.74, 0x625494, true)
  for (const s of [-1, 1]) {
    turret(s * 2.38, -18.98, 9.96, .91, 3.84, 0xa3457a, false)
    turret(s * 5.38, -20.46, 8.64, 1.82, 4.71, 0x6266ac, true)
    turret(s * 8.1, -22.5, 7.86, 1.07, 3.14, 0x9a467d, false)
    turret(s * 10.64, -19.7, 6.45, 1.42, 3.55, 0x53548d, true)
    turret(s * 3.36, -15.61, 4.18, 1.3, 2.48, 0x90518d, false)
    for (let i = 0; i < 4; i++) {
      window((i * 1.51 + 3.43) * s, 3.6, -18.86, .63, 1.98)
      box(s * (2.85 + i * 1.51), 3.11, -18.82, .32, 6.2, .36, cream)
    }
    for (const x of [1.1, 1.64]) window(s * x * .73, 5.17, -17.75, .25, 1.01)
    box(s * 1.63, 3.04, -17.65, .34, 6.08, .45, trim)
    box(s * 1.63, 6.12, -17.65, .51, .22, .56, brass, 0, gold)
    box(s * 1.63, 3.8, -17.376, .52, 3.19, .025, rose)
    box(s * 1.63, 3.85, -17.333, .224, .224, .022, brass, new THREE.Euler(0,0,PI/4), gold)
  }
  stamp(panel, 0, 0, -17.74, 3.02, 5.01, 1, brass)
  stamp(panel, 0, 0, -17.69, 2.72, 4.89, 1, 0x693751)
  for (let i = -5; i <= 5; i++) {
    const h = 4.73 - abs(i) * .15
    box(i * .237, h / 2, -17.65, .22, h, .061, 0xac6362)
  }
  for (const s of [-1, 1]) {
    for (const y of [.42, 2.81, 3.67]) {
      box(s * .676, y, -17.586, 1.21, .106, .08, 0x593454)
      for (let j = 0; j < 3; j++) ball(s * (.25 + j * .4), y, -17.512, .041, brass, gold)
    }
    ball(.32 * s, 1.64, -17.516, .143, brass, gold)
    box(.32 * s, 1.64, -17.548, .271, .271, .06, 0x593454, new THREE.Euler(0,0,PI/4))
  }
  // Palace clock with inlaid hour marks.
  const dial = new THREE.CircleGeometry(1, 40)
  for (const [r,z,color] of [[1.39,-17.78,rose],[1.28,-17.76,brass],[1.13,-17.74,0x605579],[1.05,-17.72,0xffefc9]])
    stamp(dial, 0, 9.28, z, r, r, 1, color)
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12
    box(sin(a) * .891, 9.28 + cos(a) * .891, -17.69, .074, .2, .033, 0xb36957, new THREE.Euler(0,0,-a))
  }
  box(.27, 9.52, -17.64, .071, .85, .036, 0x482d55, new THREE.Euler(0,0,-.84))
  box(-.14, 9.47, -17.63, .09, .54, .036, 0x482d55, new THREE.Euler(0,0,.65))
  ball(0, 9.28, -17.57, .117, brass, gold)
  frame.identity()
  box(0, .35, -22, 18, 1.12, 6, 0xbb889a)
  box(0, .835, -22, 18.38, .183, 6.4, cream)
  for (let i = 0; i < 8; i++) {
    const h = (8 - i) * .115
    box(0, h / 2, -18.67 + i * .39, 4.29, h, .4, trim)
    box(0, h - .035, -18.67 + i * .39, 4.3, .075, .438, cream)
  }
  // Garden parapet with pickets, capped stone piers and a central opening to the palace.
  function wall(x, z, yaw, count, gate) {
    const along = u => [x + u * cos(yaw), z - u * sin(yaw)]
    for (let i = -count; i <= count; i++) {
      if (gate && i === 0) continue
      const [px, pz] = along(i * 2.64)
      box(px, .82, pz, .49, 1.64, .49, cream)
      box(px, 1.62, pz, .63, .13, .63, trim)
      box(px, 1.731, pz, .58, .146, .58, cream)
      ball(px, 1.96, pz, .174, brass, gold, 1.34)
      if (i === count || (gate && i === -1)) continue
      const [ux, uz] = along((i + .5) * 2.64)
      box(ux, .289, uz, 2.65, .58, .4, 0xf5cfc2, yaw)
      box(ux, .608, uz, 2.65, .097, .478, cream, yaw)
      for (const h of [.79, 1.36]) box(ux, h, uz, 2.66, .054, .065, 0x665171, yaw)
      for (let j = 0; j < 7; j++) {
        const [vx, vz] = along(i * 2.64 + .42 + j * .3)
        box(vx, 1.01, vz, .043, .94, .043, 0x624b61)
        drum(vx, 1.555, vz, .061, .15, brass, .04, 4, gold)
      }
    }
  }
  wall(0, -12.68, 0, 5, true)
  wall(0, 13.65, 0, 5, false)
  wall(-12.68, .5, PI / 2, 5, false)
  wall(12.68, .5, PI / 2, 5, false)

  // A soft skyline gives the reverse, player-controlled camera something to look at too.
  const rand = gardenRandom()
  const cypress = new THREE.LatheGeometry([
    new THREE.Vector2(.44, -.5), new THREE.Vector2(1, -.3), new THREE.Vector2(.8, .054),
    new THREE.Vector2(.45, .329), new THREE.Vector2(.08, .496), new THREE.Vector2(0, .5)
  ], 6)
  const roof = new THREE.ConeGeometry(1, 1, 4)
  const cottage = new THREE.BoxGeometry()
  for (let i = 0; i < 62; i++) {
    const angle = (i / 62 + .5) * TAU
    const x = sin(angle), z = cos(angle)
    if (z < -.92) continue
    const d = rand(28, 33), w = rand(1.8, 3.5), h = rand(1.34, 3.82)
    stamp(cottage, x * d, h / 2 - .17, z * d, w, h, w * .8,
      [0xffdbbc, 0xf5b5a6, 0xffebd7][i % 3], angle, lit)
    stamp(roof, x * d, h + .66, z * d, w * .78, 1.68, w * .78,
      [0x765f8d, 0xc7809a, 0x7497aa][i % 3], angle + PI / 4, lit)
    for (const j of [-1,0,1]) {
      const offset = j * w * .26
      stamp(cottage, x * (d - w * .4) + z * offset, h - .91, z * (d - w * .4) - x * offset, .31, .68, .09,
        0x655a80, angle, lit)
    }
    for (let j = 0; j < 3; j++) {
      const a = angle + .027 * j, dist = rand(17, 22)
      const height = rand(1.6, 3.85)
      stamp(cypress, sin(a) * dist, height / 2 - .32, cos(a) * dist, .958, height, .958,
        [0x7bbca1, 0x72b89a, 0xafd18f][j], a)
    }
  }
  for (const s of [-1,1]) {
    for (let i = 0; i < 6; i++) {
      const x = s * (2.74 + .98 * i), h = i % 3 === 0 ? 2.35 : 1.26
      stamp(cypress, x, h / 2, -18.12, .64, h, .64, i % 2 ? 0x589480 : 0x81b476)
    }
    for (let i = 0; i < 4; i++) {
      const h = .21 * (4 - i)
      box(s * 2.28, h / 2, -18.47 + i * .8, .39, h, .81, cream)
      box(s * 2.28, h, -18.47 + i * .8, .43, .084, .82, trim)
    }
  }
}

function makeFountain(scene, kit) {
  const { stamp, drum, ball, gold, obstacles } = kit
  const cream = 0xffebd5, brass = 0xffc45c, shadow = 0xba8a8f
  obstacles.push({x: 0, z: -3, r: 2.45})
  function course(r, y, h, tint, ratio = 1) {
    drum(0, y + h / 2, -3, r, h, tint, ratio, 48, tint === brass ? gold : undefined)
  }
  course(2.45, 0, .096, shadow)
  course(2.43, .096, .097, cream, .97)
  course(2.35, .19, .046, brass)
  course(2.29, .236, .31, 0xf2c9be)
  course(2.34, .546, .055, brass)
  course(2.4, .6, .117, cream)
  const rim = new THREE.TorusGeometry(1, .056, 8, 48)
  const horizontal = new THREE.Euler(PI / 2, 0, 0)
  stamp(rim, 0, .719, -3, 2.253, 2.253, 1.62, cream, horizontal)
  for (let i = 0; i < 32; i++) {
    const a = TAU * i / 32
    const diamond = new THREE.Euler(0, a, PI / 4, 'YXZ')
    kit.box(sin(a) * 2.28, .376, -3 + cos(a) * 2.28, .174, .174, .06, brass, diamond, gold)
    kit.box(sin(a) * 2.316, .376, -3 + cos(a) * 2.316, .114, .114, .02,
      i % 2 ? 0xb95575 : 0x4bbab7, diamond, gold)
  }
  course(.75, .7, .225, cream, .67)
  course(.562, .916, .075, brass)
  course(.47, .99, .885, cream, .73)
  course(.42, 1.58, .09, brass)
  course(.47, 1.66, .34, cream, 2.32)
  course(1.107, 1.98, .074, brass)
  course(1.15, 2.05, .13, cream)
  stamp(rim, 0, 2.184, -3, 1.08, 1.08, .89, brass, horizontal, gold)
  course(.435, 2.18, .142, cream, .79)
  course(.278, 2.31, .235, brass, .47)

  const heart = new THREE.Shape()
  heart.moveTo(0, .58)
  heart.bezierCurveTo(-.2, .86, -.56, .69, -.4, .385)
  heart.quadraticCurveTo(-.32, .23, 0, 0)
  heart.quadraticCurveTo(.32, .23, .4, .385)
  heart.bezierCurveTo(.56, .69, .2, .86, 0, .58)
  const jewel = new THREE.ExtrudeGeometry(heart, { depth: .12, bevelSegments: 2,
    bevelThickness: .062, bevelSize: .054, curveSegments: 11 })
  stamp(jewel, 0, 2.56, -3.06, 1, 1, 1, brass, -.12, gold)
  stamp(jewel, 0, 2.62, -3.095, .79, .79, 1.56, 0xe54276, -.12, gold)
  ball(-.15, 3.09, -2.828, .053, 0xfff6f2, kit.lit, 1.31)

  const t = { value: 0 }
  const pool = new THREE.ShaderMaterial({
    uniforms: { t },
    vertexShader: `
      varying vec2 p;
      void main() {
        p = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 p;
      uniform float t;
      void main(){
        float r = length(p);
        vec2 q = p;
        q += sin(19. * p + t * .91) * .013;
        q += cos(34. * p.yx - t) * .008;
        float light = sin(58.*q.x + t)*cos(43.*q.y-t*1.2) + cos(37.*(q.x-q.y)+t*1.7);
        float rim = smoothstep(.95, 1., r);
        float ripple = pow(max(0.,cos((length(q)-.845)*75.-t*4.)),8.);
        vec3 sea = mix(vec3(.039,.42,.67),vec3(.09,.91,.97),r);
        sea += .045 * light + .29 * smoothstep(1.5,1.82,light);
        sea += .7 * ripple * smoothstep(.45,.78,r) + rim * .56;
        gl_FragColor = vec4(sea, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const disk = new THREE.CircleGeometry(1, 56)
  for (const [r, h] of [[2.18,.732], [1.035,2.195]])
    stamp(disk, 0, h, -3, r, r, r, 0xffffff, new THREE.Euler(-PI / 2, 0, 0), pool)

  const stream = new THREE.MeshPhongMaterial({color: 0x77e5ff, emissive: 0x4289ac, shininess: 36, specular: 0xccffff})
  const jets = []
  for (let tier = 0; tier < 2; tier++) {
    const p = tier ? [[.27,2.319,0],[1.1,3.21,0],[1.912,.729,0]]
                   : [[1.02,2.183,0],[1.45,2.37,0],[1.6,.729,0]]
    const curve = new THREE.QuadraticBezierCurve3(...p.map(v => new THREE.Vector3(...v)))
    const tube = new THREE.TubeGeometry(curve, 22, tier ? .029 : .046, 6, false)
    const steps = tier ? 8 : 12
    for (let i = 0; i < steps; i++) {
      const a = i * TAU / steps + (tier ? .35 : .18)
      stamp(tube, 0, 0, -3, 1, 1, 1, 0xffffff, a, stream)
      jets.push({ curve, a, x: cos(a), z: -sin(a), rate: 1.02 + tier * .33 })
      ball(p[2][0] * cos(a), .74, -3 - p[2][0] * sin(a), .116, 0xc2fffe, kit.lit, .32)
    }
  }
  const drops = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0),
    new THREE.MeshBasicMaterial({ color: 0xe2ffff }), jets.length * 8)
  drops.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  scene.add(drops)
  const obj = new THREE.Object3D(), p = new THREE.Vector3()
  return time => {
    t.value = time
    jets.forEach((j,i) => {
      for (let k = 0; k < 8; k++) {
        const s = (time * j.rate + k * .125 + i * .611) % 1
        j.curve.getPoint(s, p)
        if (k < 5) {
          obj.position.set(j.x * p.x, p.y, -3 + j.z * p.x)
          const a = sin(j.a * 5.12 + k * 8.7)
          obj.position.x -= j.z * a * .084
          obj.position.y += a * .042
          obj.position.z += j.x * a * .084
          obj.scale.set(.021, .048, .021)
        } else {
          j.curve.getPoint(1, p)
          const d = sin(i * 17 + k * 7.6) * s * .26
          obj.position.set(j.x * p.x + d, .746 + s * (1 - s) * (i % 3 + .92) * .48, -3 + j.z * p.x - .5 * d)
          obj.scale.setScalar(.031 * (1.3 - s))
        }
        obj.updateMatrix()
        drops.setMatrixAt(i * 8 + k, obj.matrix)
      }
    })
    drops.instanceMatrix.needsUpdate = true
  }
}

function makePetals(scene, rand) {
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute([
    0, -.28, 0, .55, .04, 0, .4, .13, .64, .14, .2, .92, 0, .18, .68,
    -.18, .2, .95, -.48, .14, .69, -.54, .04, -.13, 0, -.09, -.84
  ],3))
  const indices = []
  for (let i = 1; i < 9; i++) indices.push(0, i, i % 8 + 1)
  geo.setIndex(indices)
  const count = 470
  const petals = new THREE.InstancedMesh(geo,
    new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), count)
  petals.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  petals.frustumCulled = false
  scene.add(petals)
  const obj = new THREE.Object3D()
  const petal = []
  for (let i = 0; i < count; i++) {
    petal.push([rand(-13, 13), rand(-14, 14), rand(0, 8), rand(.37,.86), rand(.027,.075)])
    petals.setColorAt(i, new THREE.Color([0xffecf9, 0xffb1d0, 0xff8db7, 0xffd8da][i % 4]))
  }
  return (time, camera) => {
    for (let i = 0; i < count; i++) {
      const [x,z,offset,rate,r] = petal[i]
      const u = time * rate
      const y = 8 - ((u + offset) % 8)
      obj.position.set(x + .73 * sin(u + i) + 1.05 * cos(u * .55 + z), y, z + .91 * cos(u + i))
      obj.rotation.set(offset + u * 2.7, 3 * u + x, offset + 2.1 * u)
      const near = camera ? THREE.MathUtils.smoothstep(obj.position.distanceTo(camera.position), .75, 2.85) : 1
      obj.scale.setScalar(r * near * Math.min(1, y * 4, (8 - y) * 4))
      obj.updateMatrix()
      petals.setMatrixAt(i,obj.matrix)
    }
    petals.instanceMatrix.needsUpdate = true
  }
}

export function makeWorld(scene) {
  const kit = courtyardTools(scene)
  const sky = makeSky(scene, kit)
  makeGarden(scene, kit)
  makeCastle(kit)
  const water = makeFountain(scene, kit)
  const petals = makePetals(scene, kit.rand)
  kit.finish()
  return {
    obstacles: kit.obstacles,
    update(time, dt, camera) {
      if (camera) sky.position.copy(camera.position)
      water(time)
      petals(time, camera)
    }
  }
}
