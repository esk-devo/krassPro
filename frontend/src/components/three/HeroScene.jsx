import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let scene, camera, renderer, particles, buildings
    let mouseX = 0
    let mouseY = 0
    let windowHalfX = window.innerWidth / 2
    let windowHalfY = window.innerHeight / 2
    let frameId = null
    let disposed = false
    let isVisible = true

    const onMouseMove = (event) => {
      mouseX = (event.clientX - windowHalfX) / 100
      mouseY = (event.clientY - windowHalfY) / 100
    }

    const onResize = () => {
      if (!camera || !renderer || !mount) return
      windowHalfX = window.innerWidth / 2
      windowHalfY = window.innerHeight / 2
      const w = mount.clientWidth || window.innerWidth
      const h = mount.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    const disposeObject = (obj) => {
      if (!obj) return
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
        else obj.material.dispose()
      }
      if (obj.children) obj.children.forEach(disposeObject)
    }

    let cleanupWebGL = () => {}

    try {
      scene = new THREE.Scene()
      scene.fog = new THREE.Fog(0x000000, 1, 1000)

      camera = new THREE.PerspectiveCamera(75, (mount.clientWidth || window.innerWidth) / (mount.clientHeight || window.innerHeight), 0.1, 1000)
      camera.position.z = 50

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      renderer.setSize(mount.clientWidth || window.innerWidth, mount.clientHeight || window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      mount.appendChild(renderer.domElement)

      // particles
      const particlesGeometry = new THREE.BufferGeometry()
      const particlesCount = 1000
      const posArray = new Float32Array(particlesCount * 3)
      for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100
      }
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.15,
        color: 0xffffff,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
      })
      particles = new THREE.Points(particlesGeometry, particlesMaterial)
      scene.add(particles)

      // buildings
      buildings = new THREE.Group()
      const geometries = [
        new THREE.BoxGeometry(4, 8, 4),
        new THREE.BoxGeometry(3, 10, 3),
        new THREE.BoxGeometry(5, 6, 5),
        new THREE.ConeGeometry(2, 8, 4),
        new THREE.CylinderGeometry(1.5, 1.5, 10, 6),
      ]
      const materials = [
        new THREE.MeshPhongMaterial({ color: 0xff0000, transparent: true, opacity: 0.7, emissive: 0xff0000, emissiveIntensity: 0.2 }),
        new THREE.MeshPhongMaterial({ color: 0x000000, transparent: true, opacity: 0.6, emissive: 0xa8a8a8, emissiveIntensity: 0.2 }),
        new THREE.MeshPhongMaterial({ color: 0xc0c0c0, transparent: true, opacity: 0.7, emissive: 0xc0c0c0, emissiveIntensity: 0.2 }),
      ]
      for (let i = 0; i < 8; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)]
        const material = materials[Math.floor(Math.random() * materials.length)].clone()
        const mesh = new THREE.Mesh(geometry, material)
        // Push shapes toward the sides so they overlap the headline/subtitle less.
        const side = i % 2 === 0 ? -1 : 1
        mesh.position.x = side * (28 + Math.random() * 8)
        mesh.position.z = (Math.random() - 0.5) * 16
        mesh.position.y = (Math.random() - 0.5) * 12
        mesh.rotation.x = Math.random() * 0.5
        mesh.rotation.y = Math.random() * Math.PI * 2
        mesh.rotation.z = Math.random() * 0.5
        mesh.userData.rotationSpeed = {
          x: (Math.random() - 0.5) * 0.002,
          y: (Math.random() - 0.5) * 0.002,
          z: (Math.random() - 0.5) * 0.002,
        }
        buildings.add(mesh)
      }
      for (let i = 0; i < 3; i++) {
        const sphereGeometry = new THREE.SphereGeometry(2 + i, 16, 16)
        const sphereMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true, transparent: true, opacity: 0.3 })
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
        const side = i % 2 === 0 ? -1 : 1
        sphere.position.set(side * (30 + Math.random() * 6), (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16)
        sphere.userData.rotationSpeed = {
          x: (Math.random() - 0.5) * 0.003,
          y: (Math.random() - 0.5) * 0.003,
          z: (Math.random() - 0.5) * 0.003,
        }
        buildings.add(sphere)
      }
      scene.add(buildings)

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
      scene.add(ambientLight)
      const pointLight = new THREE.PointLight(0xff0000, 1, 100)
      pointLight.position.set(10, 10, 10)
      scene.add(pointLight)
      const pointLight2 = new THREE.PointLight(0xa8a8a8, 1, 100)
      pointLight2.position.set(-10, -10, 10)
      scene.add(pointLight2)

      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('resize', onResize)

      const animate = () => {
        if (disposed) return
        if (!isVisible) {
          frameId = requestAnimationFrame(animate)
          return
        }
        if (particles) {
          particles.rotation.y += 0.0005
          particles.rotation.x += 0.0002
        }
        if (buildings) {
          buildings.rotation.y += 0.001
          buildings.children.forEach((building) => {
            if (building.userData.rotationSpeed) {
              building.rotation.x += building.userData.rotationSpeed.x
              building.rotation.y += building.userData.rotationSpeed.y
              building.rotation.z += building.userData.rotationSpeed.z
            }
          })
        }
        camera.position.x += (mouseX - camera.position.x) * 0.05
        camera.position.y += (-mouseY - camera.position.y) * 0.05
        camera.lookAt(scene.position)
        renderer.render(scene, camera)
        frameId = requestAnimationFrame(animate)
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting
            if (isVisible && !prefersReducedMotion && frameId === null) {
              frameId = requestAnimationFrame(animate)
            }
          })
        },
        { threshold: 0.1 }
      )
      io.observe(mount)

      if (prefersReducedMotion) {
        // render a single static frame
        camera.position.x = mouseX
        camera.position.y = -mouseY
        camera.lookAt(scene.position)
        renderer.render(scene, camera)
      } else {
        frameId = requestAnimationFrame(animate)
      }

      cleanupWebGL = () => {
        disposed = true
        if (frameId !== null) cancelAnimationFrame(frameId)
        frameId = null
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('resize', onResize)
        io.disconnect()
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
        disposeObject(scene)
        renderer.dispose()
      }
    } catch (err) {
      // WebGL unavailable: leave fallback gradient
      cleanupWebGL = () => {}
    }

    return () => {
      cleanupWebGL()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}