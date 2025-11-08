"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

interface ThreeDViewerProps {
  topic: string
  isRotating: boolean
}

export function ThreeDViewer({ topic, isRotating }: ThreeDViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const objectRef = useRef<THREE.Object3D | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf3f4f6)
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.z = 3

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(5, 5, 5)
    scene.add(directionalLight)

    // Create 3D objects based on topic
    let object: THREE.Object3D

    switch (topic) {
      case "atom":
        object = createAtom()
        break
      case "cell":
        object = createCell()
        break
      case "dna":
        object = createDNA()
        break
      case "skeleton":
        object = createSkeleton()
        break
      case "heart":
        object = createHeart()
        break
      case "brain":
        object = createBrain()
        break
      case "borobudur":
        object = createBorobudur()
        break
      case "monas":
        object = createMonas()
        break
      case "tajmahal":
        object = createTajMahal()
        break
      case "pyramid":
        object = createPyramid()
        break
      default:
        object = createAtom()
    }

    scene.add(object)
    objectRef.current = object

    // Mouse controls
    let isDragging = false
    let previousMousePosition = { x: 0, y: 0 }

    renderer.domElement.addEventListener("mousedown", (e) => {
      isDragging = true
      previousMousePosition = { x: e.clientX, y: e.clientY }
    })

    renderer.domElement.addEventListener("mousemove", (e) => {
      if (isDragging && objectRef.current) {
        const deltaX = e.clientX - previousMousePosition.x
        const deltaY = e.clientY - previousMousePosition.y

        objectRef.current.rotation.y += deltaX * 0.01
        objectRef.current.rotation.x += deltaY * 0.01

        previousMousePosition = { x: e.clientX, y: e.clientY }
      }
    })

    renderer.domElement.addEventListener("mouseup", () => {
      isDragging = false
    })

    // Zoom with scroll
    renderer.domElement.addEventListener("wheel", (e) => {
      e.preventDefault()
      camera.position.z += e.deltaY * 0.001
      camera.position.z = Math.max(1, Math.min(10, camera.position.z))
    })

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      if (isRotating && objectRef.current) {
        objectRef.current.rotation.y += 0.005
      }

      renderer.render(scene, camera)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      renderer.domElement.removeEventListener("mousedown", () => {})
      renderer.domElement.removeEventListener("mousemove", () => {})
      renderer.domElement.removeEventListener("mouseup", () => {})
      renderer.domElement.removeEventListener("wheel", () => {})
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [topic, isRotating])

  return <div ref={containerRef} className="w-full h-full" />
}

// 3D Object Creation Functions
function createAtom(): THREE.Group {
  const group = new THREE.Group()

  // Nucleus
  const nucleusGeometry = new THREE.SphereGeometry(0.3, 32, 32)
  const nucleusMaterial = new THREE.MeshPhongMaterial({ color: 0xff6b6b })
  const nucleus = new THREE.Mesh(nucleusGeometry, nucleusMaterial)
  group.add(nucleus)

  // Electron orbits
  const orbitGeometry = new THREE.BufferGeometry()
  const orbitPoints = []
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2
    orbitPoints.push(Math.cos(angle) * 1.5, 0, Math.sin(angle) * 1.5)
  }
  orbitGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(orbitPoints), 3))
  const orbitMaterial = new THREE.LineBasicMaterial({ color: 0x4ecdc4 })
  const orbit1 = new THREE.Line(orbitGeometry, orbitMaterial)
  group.add(orbit1)

  // Electrons
  const electronGeometry = new THREE.SphereGeometry(0.1, 16, 16)
  const electronMaterial = new THREE.MeshPhongMaterial({ color: 0x4ecdc4 })
  const electron1 = new THREE.Mesh(electronGeometry, electronMaterial)
  electron1.position.set(1.5, 0, 0)
  group.add(electron1)

  return group
}

function createCell(): THREE.Group {
  const group = new THREE.Group()

  // Cell membrane
  const membraneGeometry = new THREE.SphereGeometry(1.5, 32, 32)
  const membraneMaterial = new THREE.MeshPhongMaterial({
    color: 0xff9ff3,
    wireframe: false,
    transparent: true,
    opacity: 0.3,
  })
  const membrane = new THREE.Mesh(membraneGeometry, membraneMaterial)
  group.add(membrane)

  // Nucleus
  const nucleusGeometry = new THREE.SphereGeometry(0.6, 32, 32)
  const nucleusMaterial = new THREE.MeshPhongMaterial({ color: 0x54a0ff })
  const nucleus = new THREE.Mesh(nucleusGeometry, nucleusMaterial)
  group.add(nucleus)

  // Mitochondria
  for (let i = 0; i < 3; i++) {
    const mitGeometry = new THREE.SphereGeometry(0.2, 16, 16)
    const mitMaterial = new THREE.MeshPhongMaterial({ color: 0xfeca57 })
    const mitochondria = new THREE.Mesh(mitGeometry, mitMaterial)
    mitochondria.position.set(Math.cos((i / 3) * Math.PI * 2) * 0.8, Math.sin((i / 3) * Math.PI * 2) * 0.8, 0)
    group.add(mitochondria)
  }

  return group
}

function createDNA(): THREE.Group {
  const group = new THREE.Group()

  // DNA helix
  const points = []
  for (let i = 0; i < 100; i++) {
    const t = i / 100
    points.push(Math.cos(t * Math.PI * 8) * 0.5, (t - 0.5) * 2, Math.sin(t * Math.PI * 8) * 0.5)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(points), 3))
  const material = new THREE.LineBasicMaterial({ color: 0x00d2d3, linewidth: 3 })
  const helix = new THREE.Line(geometry, material)
  group.add(helix)

  // Base pairs
  for (let i = 0; i < 20; i++) {
    const t = i / 20
    const x = Math.cos(t * Math.PI * 8) * 0.5
    const y = (t - 0.5) * 2
    const z = Math.sin(t * Math.PI * 8) * 0.5

    const sphereGeometry = new THREE.SphereGeometry(0.08, 8, 8)
    const sphereMaterial = new THREE.MeshPhongMaterial({ color: 0xff6348 })
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
    sphere.position.set(x, y, z)
    group.add(sphere)
  }

  return group
}

function createSkeleton(): THREE.Group {
  const group = new THREE.Group()

  // Skull
  const skullGeometry = new THREE.SphereGeometry(0.4, 16, 16)
  const skullMaterial = new THREE.MeshPhongMaterial({ color: 0xd4af37 })
  const skull = new THREE.Mesh(skullGeometry, skullMaterial)
  skull.position.y = 1.2
  group.add(skull)

  // Spine
  for (let i = 0; i < 5; i++) {
    const vertebraGeometry = new THREE.SphereGeometry(0.15, 8, 8)
    const vertebraMaterial = new THREE.MeshPhongMaterial({ color: 0xd4af37 })
    const vertebra = new THREE.Mesh(vertebraGeometry, vertebraMaterial)
    vertebra.position.y = 0.8 - i * 0.3
    group.add(vertebra)
  }

  // Ribs
  for (let i = 0; i < 3; i++) {
    const ribGeometry = new THREE.BoxGeometry(0.8, 0.05, 0.05)
    const ribMaterial = new THREE.MeshPhongMaterial({ color: 0xd4af37 })
    const rib = new THREE.Mesh(ribGeometry, ribMaterial)
    rib.position.y = 0.5 - i * 0.2
    rib.rotation.z = 0.3
    group.add(rib)
  }

  return group
}

function createHeart(): THREE.Group {
  const group = new THREE.Group()

  // Simple heart shape using spheres
  const leftVentricle = new THREE.SphereGeometry(0.4, 16, 16)
  const heartMaterial = new THREE.MeshPhongMaterial({ color: 0xff1744 })
  const left = new THREE.Mesh(leftVentricle, heartMaterial)
  left.position.x = -0.3
  group.add(left)

  const rightVentricle = new THREE.SphereGeometry(0.35, 16, 16)
  const right = new THREE.Mesh(rightVentricle, heartMaterial)
  right.position.x = 0.3
  group.add(right)

  // Atria
  const atriumGeometry = new THREE.SphereGeometry(0.25, 16, 16)
  const atrium = new THREE.Mesh(atriumGeometry, heartMaterial)
  atrium.position.y = 0.5
  group.add(atrium)

  return group
}

function createBrain(): THREE.Group {
  const group = new THREE.Group()

  // Main cerebrum (larger hemisphere)
  const cerebrumGeometry = new THREE.SphereGeometry(0.8, 32, 32)
  const cerebrumMaterial = new THREE.MeshPhongMaterial({ color: 0xf8b500 })
  const cerebrum = new THREE.Mesh(cerebrumGeometry, cerebrumMaterial)
  group.add(cerebrum)

  // Cerebellum (smaller part at back)
  const cerebellumGeometry = new THREE.SphereGeometry(0.3, 24, 24)
  const cerebellumMaterial = new THREE.MeshPhongMaterial({ color: 0xff9500 })
  const cerebellum = new THREE.Mesh(cerebellumGeometry, cerebellumMaterial)
  cerebellum.position.set(0, -0.6, -0.5)
  group.add(cerebellum)

  // Brainstem
  const brainstemGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.6, 16)
  const brainstemMaterial = new THREE.MeshPhongMaterial({ color: 0xffa502 })
  const brainstem = new THREE.Mesh(brainstemGeometry, brainstemMaterial)
  brainstem.position.set(0, -0.8, 0)
  group.add(brainstem)

  // Brain lobes visualization
  const lobes = [
    { name: "Frontal", color: 0xff6b6b, pos: [0, 0.3, 0.5] },
    { name: "Parietal", color: 0x4ecdc4, pos: [0.4, 0.2, 0.3] },
    { name: "Temporal", color: 0x95e1d3, pos: [0.5, -0.2, 0] },
    { name: "Occipital", color: 0xffd93d, pos: [0, -0.3, -0.6] },
  ]

  lobes.forEach((lobe) => {
    const lobeGeometry = new THREE.SphereGeometry(0.2, 16, 16)
    const lobeMaterial = new THREE.MeshPhongMaterial({ color: lobe.color })
    const lobeMesh = new THREE.Mesh(lobeGeometry, lobeMaterial)
    lobeMesh.position.set(lobe.pos[0], lobe.pos[1], lobe.pos[2])
    group.add(lobeMesh)
  })

  // Brain folds (gyri and sulci)
  for (let i = 0; i < 12; i++) {
    const foldGeometry = new THREE.SphereGeometry(0.08, 8, 8)
    const foldMaterial = new THREE.MeshPhongMaterial({ color: 0xffa502 })
    const fold = new THREE.Mesh(foldGeometry, foldMaterial)
    const angle = (i / 12) * Math.PI * 2
    fold.position.set(Math.cos(angle) * 0.7, Math.sin(angle) * 0.5, Math.cos(angle) * 0.3)
    group.add(fold)
  }

  // Internal structures (Hippocampus, Thalamus, etc.)
  const hippocampusGeometry = new THREE.SphereGeometry(0.12, 12, 12)
  const hippocampusMaterial = new THREE.MeshPhongMaterial({ color: 0xff6b9d })
  const hippocampus = new THREE.Mesh(hippocampusGeometry, hippocampusMaterial)
  hippocampus.position.set(-0.3, -0.1, 0.2)
  group.add(hippocampus)

  const thalamusGeometry = new THREE.SphereGeometry(0.15, 12, 12)
  const thalamusMaterial = new THREE.MeshPhongMaterial({ color: 0xc44569 })
  const thalamus = new THREE.Mesh(thalamusGeometry, thalamusMaterial)
  thalamus.position.set(0, 0, 0.1)
  group.add(thalamus)

  return group
}

function createBorobudur(): THREE.Group {
  const group = new THREE.Group()

  // Base platform
  const baseGeometry = new THREE.BoxGeometry(2, 0.3, 2)
  const baseMaterial = new THREE.MeshPhongMaterial({ color: 0x8b7355 })
  const base = new THREE.Mesh(baseGeometry, baseMaterial)
  base.position.y = -0.8
  group.add(base)

  // Layered pyramid structure (5 levels)
  const levels = [
    { size: 1.8, height: 0.4, color: 0xa0826d },
    { size: 1.4, height: 0.35, color: 0xb8956a },
    { size: 1.0, height: 0.3, color: 0xc9a876 },
    { size: 0.6, height: 0.25, color: 0xd4b896 },
    { size: 0.3, height: 0.2, color: 0xe0c8a0 },
  ]

  let yPos = -0.5
  levels.forEach((level) => {
    const levelGeometry = new THREE.BoxGeometry(level.size, level.height, level.size)
    const levelMaterial = new THREE.MeshPhongMaterial({ color: level.color })
    const levelMesh = new THREE.Mesh(levelGeometry, levelMaterial)
    levelMesh.position.y = yPos
    group.add(levelMesh)
    yPos += level.height + 0.05
  })

  // Stupas (small dome structures) on top
  for (let i = 0; i < 4; i++) {
    const stupaGeometry = new THREE.SphereGeometry(0.15, 16, 16)
    const stupaMaterial = new THREE.MeshPhongMaterial({ color: 0xd4af37 })
    const stupa = new THREE.Mesh(stupaGeometry, stupaMaterial)
    const angle = (i / 4) * Math.PI * 2
    stupa.position.set(Math.cos(angle) * 0.3, 1.0, Math.sin(angle) * 0.3)
    group.add(stupa)
  }

  // Central stupa
  const centralStupaGeometry = new THREE.SphereGeometry(0.2, 16, 16)
  const centralStupaMaterial = new THREE.MeshPhongMaterial({ color: 0xffd700 })
  const centralStupa = new THREE.Mesh(centralStupaGeometry, centralStupaMaterial)
  centralStupa.position.y = 1.2
  group.add(centralStupa)

  return group
}

function createMonas(): THREE.Group {
  const group = new THREE.Group()

  // Base platform
  const baseGeometry = new THREE.CylinderGeometry(0.8, 0.8, 0.3, 32)
  const baseMaterial = new THREE.MeshPhongMaterial({ color: 0x8b7355 })
  const base = new THREE.Mesh(baseGeometry, baseMaterial)
  base.position.y = -0.7
  group.add(base)

  // Main needle/obelisk
  const needleGeometry = new THREE.CylinderGeometry(0.15, 0.2, 2.0, 32)
  const needleMaterial = new THREE.MeshPhongMaterial({ color: 0xd4af37 })
  const needle = new THREE.Mesh(needleGeometry, needleMaterial)
  needle.position.y = 0.3
  group.add(needle)

  // Top sphere
  const topSphereGeometry = new THREE.SphereGeometry(0.25, 32, 32)
  const topSphereMaterial = new THREE.MeshPhongMaterial({ color: 0xffd700 })
  const topSphere = new THREE.Mesh(topSphereGeometry, topSphereMaterial)
  topSphere.position.y = 1.4
  group.add(topSphere)

  // Decorative rings around needle
  for (let i = 0; i < 5; i++) {
    const ringGeometry = new THREE.TorusGeometry(0.18, 0.02, 16, 32)
    const ringMaterial = new THREE.MeshPhongMaterial({ color: 0xc9a876 })
    const ring = new THREE.Mesh(ringGeometry, ringMaterial)
    ring.position.y = -0.2 + i * 0.5
    ring.rotation.x = Math.PI / 2
    group.add(ring)
  }

  // Base structure details
  for (let i = 0; i < 8; i++) {
    const detailGeometry = new THREE.BoxGeometry(0.15, 0.4, 0.1)
    const detailMaterial = new THREE.MeshPhongMaterial({ color: 0xa0826d })
    const detail = new THREE.Mesh(detailGeometry, detailMaterial)
    const angle = (i / 8) * Math.PI * 2
    detail.position.set(Math.cos(angle) * 0.6, -0.5, Math.sin(angle) * 0.6)
    group.add(detail)
  }

  return group
}

function createTajMahal(): THREE.Group {
  const group = new THREE.Group()

  // Main building base
  const baseGeometry = new THREE.BoxGeometry(1.5, 0.3, 1.5)
  const baseMaterial = new THREE.MeshPhongMaterial({ color: 0xf5f5dc })
  const base = new THREE.Mesh(baseGeometry, baseMaterial)
  base.position.y = -0.6
  group.add(base)

  // Main structure
  const mainGeometry = new THREE.BoxGeometry(1.2, 0.8, 1.2)
  const mainMaterial = new THREE.MeshPhongMaterial({ color: 0xfffacd })
  const main = new THREE.Mesh(mainGeometry, mainMaterial)
  main.position.y = -0.1
  group.add(main)

  // Central dome
  const domeGeometry = new THREE.SphereGeometry(0.4, 32, 32)
  const domeMaterial = new THREE.MeshPhongMaterial({ color: 0xf0e68c })
  const dome = new THREE.Mesh(domeGeometry, domeMaterial)
  dome.position.y = 0.7
  group.add(dome)

  // Dome top (finial)
  const finialGeometry = new THREE.ConeGeometry(0.1, 0.3, 16)
  const finialMaterial = new THREE.MeshPhongMaterial({ color: 0xdaa520 })
  const finial = new THREE.Mesh(finialGeometry, finialMaterial)
  finial.position.y = 1.15
  group.add(finial)

  // Four minarets (towers)
  const minaretPositions = [
    [0.6, 0, 0.6],
    [-0.6, 0, 0.6],
    [0.6, 0, -0.6],
    [-0.6, 0, -0.6],
  ]

  minaretPositions.forEach((pos) => {
    const minaretGeometry = new THREE.CylinderGeometry(0.08, 0.1, 1.0, 16)
    const minaretMaterial = new THREE.MeshPhongMaterial({ color: 0xfffacd })
    const minaret = new THREE.Mesh(minaretGeometry, minaretMaterial)
    minaret.position.set(pos[0], pos[1], pos[2])
    group.add(minaret)

    // Minaret top
    const topGeometry = new THREE.SphereGeometry(0.12, 16, 16)
    const topMaterial = new THREE.MeshPhongMaterial({ color: 0xdaa520 })
    const top = new THREE.Mesh(topGeometry, topMaterial)
    top.position.set(pos[0], pos[1] + 0.6, pos[2])
    group.add(top)
  })

  return group
}

function createPyramid(): THREE.Group {
  const group = new THREE.Group()

  // Sand base
  const baseGeometry = new THREE.BoxGeometry(2.5, 0.2, 2.5)
  const baseMaterial = new THREE.MeshPhongMaterial({ color: 0xdaa520 })
  const base = new THREE.Mesh(baseGeometry, baseMaterial)
  base.position.y = -0.8
  group.add(base)

  // Main pyramid
  const pyramidGeometry = new THREE.ConeGeometry(1.2, 1.5, 4)
  const pyramidMaterial = new THREE.MeshPhongMaterial({ color: 0xd4a574 })
  const pyramid = new THREE.Mesh(pyramidGeometry, pyramidMaterial)
  pyramid.position.y = 0
  group.add(pyramid)

  // Pyramid layers (to show internal structure)
  const layers = [
    { size: 1.0, height: 0.3, color: 0xc9956f },
    { size: 0.7, height: 0.25, color: 0xb8856a },
    { size: 0.4, height: 0.2, color: 0xa0826d },
  ]

  let yPos = -0.5
  layers.forEach((layer) => {
    const layerGeometry = new THREE.ConeGeometry(layer.size, layer.height, 4)
    const layerMaterial = new THREE.MeshPhongMaterial({ color: layer.color, wireframe: true })
    const layerMesh = new THREE.Mesh(layerGeometry, layerMaterial)
    layerMesh.position.y = yPos
    group.add(layerMesh)
    yPos += layer.height + 0.1
  })

  // Entrance chamber visualization
  const chamberGeometry = new THREE.BoxGeometry(0.3, 0.25, 0.4)
  const chamberMaterial = new THREE.MeshPhongMaterial({ color: 0x654321 })
  const chamber = new THREE.Mesh(chamberGeometry, chamberMaterial)
  chamber.position.set(0, -0.2, 0.8)
  group.add(chamber)

  // Passage to chamber
  const passageGeometry = new THREE.BoxGeometry(0.15, 0.15, 0.5)
  const passageMaterial = new THREE.MeshPhongMaterial({ color: 0x8b4513 })
  const passage = new THREE.Mesh(passageGeometry, passageMaterial)
  passage.position.set(0, -0.1, 0.4)
  group.add(passage)

  return group
}
