import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  className?: string
  count?: number
  color?: string
  opacity?: number
}

export default function FloatingParticles({ className = '', count = 18, color = '#C8A96E', opacity = 0.35 }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const W = mount.clientWidth
    const H = mount.clientHeight

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100)
    camera.position.z = 6

    const meshes: THREE.Mesh[] = []
    const col = new THREE.Color(color)

    const geometries = [
      new THREE.IcosahedronGeometry(0.22, 0),
      new THREE.OctahedronGeometry(0.25, 0),
      new THREE.TetrahedronGeometry(0.28, 0),
    ]

    for (let i = 0; i < count; i++) {
      const geo = geometries[i % geometries.length]
      const mat = new THREE.MeshPhongMaterial({
        color: col,
        wireframe: true,
        transparent: true,
        opacity,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4
      )
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0)
      mesh.userData = {
        speed: 0.003 + Math.random() * 0.005,
        rotX: (Math.random() - 0.5) * 0.01,
        rotY: (Math.random() - 0.5) * 0.01,
        floatAmp: 0.02 + Math.random() * 0.04,
        floatSpeed: 0.5 + Math.random() * 1,
        floatOffset: Math.random() * Math.PI * 2,
        initY: mesh.position.y,
      }
      scene.add(mesh)
      meshes.push(mesh)
    }

    scene.add(new THREE.AmbientLight(0xffffff, 0.6))
    const dirLight = new THREE.DirectionalLight(0xfff8e7, 1.2)
    dirLight.position.set(5, 5, 5)
    scene.add(dirLight)

    let mouseX = 0, mouseY = 0
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / W - 0.5) * 2
      mouseY = -(e.clientY / H - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse)

    let rafId: number
    let t = 0
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      t += 0.01

      meshes.forEach(m => {
        const d = m.userData
        m.rotation.x += d.rotX
        m.rotation.y += d.rotY
        m.position.y = d.initY + Math.sin(t * d.floatSpeed + d.floatOffset) * d.floatAmp
      })

      camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.03
      camera.position.y += (mouseY * 0.2 - camera.position.y) * 0.03
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const nW = mount.clientWidth
      const nH = mount.clientHeight
      camera.aspect = nW / nH
      camera.updateProjectionMatrix()
      renderer.setSize(nW, nH)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [count, color, opacity])

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      aria-hidden
    />
  )
}
