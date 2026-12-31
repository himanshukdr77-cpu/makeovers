'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const mat = (color: number, metalness = 0.2, roughness = 0.3) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness })
const gold = mat(0xd1aa72, 1, 0.22), black = mat(0x171312, 0.5, 0.25)
const rose = mat(0x9e2f45), blush = mat(0xd98c86, 0, 0.7), ivory = mat(0xf4ede3, 0, 0.6)

function cyl(g: THREE.Group, top: number, bottom: number, h: number, y: number, m: THREE.Material) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, h, 40), m)
  mesh.position.y = y
  g.add(mesh)
  return mesh
}

const builders: ((g: THREE.Group) => void)[] = [
  (g) => { // lipstick
    cyl(g, 0.36, 0.36, 1, -0.6, black); cyl(g, 0.3, 0.3, 0.5, 0.15, gold)
    cyl(g, 0.23, 0.23, 0.4, 0.6, rose); cyl(g, 0.05, 0.23, 0.35, 0.97, rose)
  },
  (g) => { // compact
    const c = new THREE.Group(); c.rotation.x = 1.1; g.add(c)
    cyl(c, 0.8, 0.8, 0.18, 0, gold); cyl(c, 0.66, 0.66, 0.04, 0.11, blush)
    const lid = new THREE.Group(); lid.position.set(0, 0.1, -0.8); lid.rotation.x = -1.9; c.add(lid)
    cyl(lid, 0.8, 0.8, 0.1, 0, gold).position.z = 0.8
  },
  (g) => { // brush
    cyl(g, 0.11, 0.06, 1.6, -0.5, black); cyl(g, 0.15, 0.11, 0.35, 0.47, gold)
    cyl(g, 0.3, 0.15, 0.45, 0.87, blush)
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), blush)
    tip.position.y = 1.09; g.add(tip)
  },
  (g) => { // nail polish
    cyl(g, 0.42, 0.48, 0.8, -0.3, rose); cyl(g, 0.18, 0.18, 0.15, 0.17, gold); cyl(g, 0.16, 0.22, 0.75, 0.62, black)
  },
  (g) => { // perfume
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.05, 0.45), mat(0xe8c39a, 0.7, 0.08)))
    cyl(g, 0.14, 0.14, 0.2, 0.62, gold); cyl(g, 0.24, 0.24, 0.3, 0.87, ivory)
  },
]

export function MakeupScene() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      return // no WebGL: the plain dark background stays
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50)
    camera.position.z = 9
    const pmrem = new THREE.PMREMGenerator(renderer)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = env.texture
    const light = new THREE.DirectionalLight(0xffd9b0, 1.4)
    light.position.set(3, 4, 5)
    scene.add(light)

    const items = Array.from({ length: 10 }, (_, i) => {
      const g = new THREE.Group()
      builders[i % builders.length](g)
      scene.add(g)
      return g
    })

    let half = 4
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      half = Math.tan(Math.PI / 8) * camera.position.z * camera.aspect
    }
    resize()

    let scroll = window.scrollY, frame = 0
    const draw = (time: number) => {
      const t = still ? 0 : time / 1000
      scroll += ((still ? 0 : window.scrollY) - scroll) * 0.07
      const s = scroll / window.innerHeight
      items.forEach((g, i) => {
        const side = i % 2 ? 1 : -1
        const y = ((((2 - i * 1.9 + s * 2.6) % 12) + 18) % 12) - 6 // loops bottom to top
        g.position.set(side * half * (0.8 + 0.12 * Math.sin(s + i)), y + Math.sin(t + i) * 0.15, -(i % 3))
        g.rotation.set(0.25 * Math.sin(t * 0.5 + i), t * 0.3 + s * 1.4 + i, side * 0.35)
        g.scale.setScalar(half < 3 ? 0.55 : 0.85)
      })
      renderer.render(scene, camera)
      if (!still) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    const onResize = () => { resize(); if (still) requestAnimationFrame(draw) }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose() })
      env.dispose(); pmrem.dispose(); renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 opacity-70" />
}
