// Advanced 3D model generators for realistic AR visualization
import * as THREE from "three"

export function createBrainModel(): THREE.Group {
  const group = new THREE.Group()

  // Main cerebrum (larger, wrinkled surface)
  const cerebrumGeometry = new THREE.IcosahedronGeometry(1, 6)
  const cerebrumMaterial = new THREE.MeshPhongMaterial({
    color: 0xec4899,
    shininess: 80,
    wireframe: false,
  })
  const cerebrum = new THREE.Mesh(cerebrumGeometry, cerebrumMaterial)
  cerebrum.scale.set(1.2, 1.1, 1)
  group.add(cerebrum)

  // Left hemisphere
  const leftHemisphereGeometry = new THREE.SphereGeometry(0.95, 32, 32, 0, Math.PI)
  const leftHemisphereMaterial = new THREE.MeshPhongMaterial({ color: 0xf472b6 })
  const leftHemisphere = new THREE.Mesh(leftHemisphereGeometry, leftHemisphereMaterial)
  leftHemisphere.position.x = -0.3
  group.add(leftHemisphere)

  // Right hemisphere
  const rightHemisphereGeometry = new THREE.SphereGeometry(0.95, 32, 32, Math.PI, Math.PI)
  const rightHemisphereMaterial = new THREE.MeshPhongMaterial({ color: 0xfda4af })
  const rightHemisphere = new THREE.Mesh(rightHemisphereGeometry, rightHemisphereMaterial)
  rightHemisphere.position.x = 0.3
  group.add(rightHemisphere)

  // Cerebellum (back, smaller)
  const cerebellumGeometry = new THREE.SphereGeometry(0.35, 32, 32)
  const cerebellumMaterial = new THREE.MeshPhongMaterial({ color: 0xf97316 })
  const cerebellum = new THREE.Mesh(cerebellumGeometry, cerebellumMaterial)
  cerebellum.position.set(0, -0.5, -0.8)
  group.add(cerebellum)

  // Brainstem
  const brainstemGeometry = new THREE.CylinderGeometry(0.2, 0.25, 0.8, 16)
  const brainstemMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 })
  const brainstem = new THREE.Mesh(brainstemGeometry, brainstemMaterial)
  brainstem.position.set(0, -1, -0.5)
  group.add(brainstem)

  // Corpus Callosum (connecting structure)
  const corpusCallosumGeometry = new THREE.BoxGeometry(1.8, 0.15, 0.3)
  const corpusCallosumMaterial = new THREE.MeshPhongMaterial({ color: 0xfca5a5 })
  const corpusCallosum = new THREE.Mesh(corpusCallosumGeometry, corpusCallosumMaterial)
  corpusCallosum.position.y = 0.1
  group.add(corpusCallosum)

  // Add labels for major parts
  addBrainLabels(group)

  return group
}

function addBrainLabels(group: THREE.Group): void {
  const labelPositions = [
    { pos: new THREE.Vector3(0, 0.8, 0), text: "Cerebrum" },
    { pos: new THREE.Vector3(0, -0.5, -0.8), text: "Cerebellum" },
    { pos: new THREE.Vector3(0, -1.2, -0.5), text: "Brainstem" },
  ]

  labelPositions.forEach(({ pos, text }) => {
    const canvas = document.createElement("canvas")
    canvas.width = 256
    canvas.height = 64
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.fillStyle = "white"
      ctx.font = "bold 24px Arial"
      ctx.textAlign = "center"
      ctx.fillText(text, 128, 40)
    }

    const texture = new THREE.CanvasTexture(canvas)
    const spriteMaterial = new THREE.SpriteMaterial({ map: texture })
    const sprite = new THREE.Sprite(spriteMaterial)
    sprite.position.copy(pos)
    sprite.scale.set(0.5, 0.15, 1)
    group.add(sprite)
  })
}

export function createBorobudurModel(): THREE.Group {
  const group = new THREE.Group()

  // Base platform
  const baseGeometry = new THREE.BoxGeometry(2, 0.3, 2)
  const baseMaterial = new THREE.MeshPhongMaterial({ color: 0x92400e })
  const base = new THREE.Mesh(baseGeometry, baseMaterial)
  group.add(base)

  // 5 square terraces
  const terraceColors = [0xa16207, 0xb45309, 0xc2410c, 0xd97706, 0xf59e0b]
  for (let i = 0; i < 5; i++) {
    const size = 2 - i * 0.3
    const terraceGeometry = new THREE.BoxGeometry(size, 0.25, size)
    const terraceMaterial = new THREE.MeshPhongMaterial({ color: terraceColors[i] })
    const terrace = new THREE.Mesh(terraceGeometry, terraceMaterial)
    terrace.position.y = 0.3 + i * 0.3
    group.add(terrace)

    // Add decorative elements on terraces
    for (let j = 0; j < 4; j++) {
      const decorGeometry = new THREE.BoxGeometry(0.1, 0.15, 0.1)
      const decorMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 })
      const decor = new THREE.Mesh(decorGeometry, decorMaterial)
      const angle = (j / 4) * Math.PI * 2
      decor.position.x = Math.cos(angle) * (size / 2 - 0.2)
      decor.position.z = Math.sin(angle) * (size / 2 - 0.2)
      decor.position.y = 0.3 + i * 0.3 + 0.2
      group.add(decor)
    }
  }

  // Top stupas (bell-shaped structures)
  for (let i = 0; i < 8; i++) {
    const stupaGeometry = new THREE.ConeGeometry(0.15, 0.5, 16)
    const stupaMaterial = new THREE.MeshPhongMaterial({ color: 0xb45309 })
    const stupa = new THREE.Mesh(stupaGeometry, stupaMaterial)
    const angle = (i / 8) * Math.PI * 2
    stupa.position.x = Math.cos(angle) * 0.6
    stupa.position.z = Math.sin(angle) * 0.6
    stupa.position.y = 2.2
    group.add(stupa)

    // Stupa top ornament
    const ornamentGeometry = new THREE.SphereGeometry(0.08, 16, 16)
    const ornamentMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 })
    const ornament = new THREE.Mesh(ornamentGeometry, ornamentMaterial)
    ornament.position.copy(stupa.position)
    ornament.position.y += 0.35
    group.add(ornament)
  }

  return group
}

export function createMonasModel(): THREE.Group {
  const group = new THREE.Group()

  // Base platform
  const platformGeometry = new THREE.CylinderGeometry(0.8, 0.8, 0.2, 32)
  const platformMaterial = new THREE.MeshPhongMaterial({ color: 0x7c2d12 })
  const platform = new THREE.Mesh(platformGeometry, platformMaterial)
  group.add(platform)

  // Main needle/obelisk
  const needleGeometry = new THREE.ConeGeometry(0.15, 2, 32)
  const needleMaterial = new THREE.MeshPhongMaterial({ color: 0xdc2626 })
  const needle = new THREE.Mesh(needleGeometry, needleMaterial)
  needle.position.y = 1.1
  group.add(needle)

  // Decorative rings
  for (let i = 0; i < 5; i++) {
    const ringGeometry = new THREE.TorusGeometry(0.2, 0.02, 16, 32)
    const ringMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 })
    const ring = new THREE.Mesh(ringGeometry, ringMaterial)
    ring.position.y = 0.3 + i * 0.3
    ring.rotation.x = Math.PI / 2
    group.add(ring)
  }

  // Top sphere
  const sphereGeometry = new THREE.SphereGeometry(0.12, 32, 32)
  const sphereMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 })
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
  sphere.position.y = 2.15
  group.add(sphere)

  // Base structure
  const baseGeometry = new THREE.CylinderGeometry(0.6, 0.7, 0.3, 32)
  const baseMaterial = new THREE.MeshPhongMaterial({ color: 0x991b1b })
  const base = new THREE.Mesh(baseGeometry, baseMaterial)
  base.position.y = -0.15
  group.add(base)

  return group
}

export function createTajMahalModel(): THREE.Group {
  const group = new THREE.Group()

  // Main building
  const buildingGeometry = new THREE.BoxGeometry(1.2, 0.8, 1.2)
  const buildingMaterial = new THREE.MeshPhongMaterial({ color: 0xf3f4f6 })
  const building = new THREE.Mesh(buildingGeometry, buildingMaterial)
  building.position.y = 0.4
  group.add(building)

  // Central dome
  const domeGeometry = new THREE.SphereGeometry(0.35, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2)
  const domeMaterial = new THREE.MeshPhongMaterial({ color: 0xe5e7eb })
  const dome = new THREE.Mesh(domeGeometry, domeMaterial)
  dome.position.y = 1.3
  group.add(dome)

  // Dome top finial
  const finialGeometry = new THREE.ConeGeometry(0.08, 0.3, 16)
  const finialMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 })
  const finial = new THREE.Mesh(finialGeometry, finialMaterial)
  finial.position.y = 1.7
  group.add(finial)

  // Four minarets
  const minaretPositions = [
    { x: 0.6, z: 0.6 },
    { x: -0.6, z: 0.6 },
    { x: 0.6, z: -0.6 },
    { x: -0.6, z: -0.6 },
  ]

  minaretPositions.forEach(({ x, z }) => {
    const minaretGeometry = new THREE.CylinderGeometry(0.08, 0.1, 1, 16)
    const minaretMaterial = new THREE.MeshPhongMaterial({ color: 0xd1d5db })
    const minaret = new THREE.Mesh(minaretGeometry, minaretMaterial)
    minaret.position.set(x, 0.5, z)
    group.add(minaret)

    // Minaret top
    const topGeometry = new THREE.ConeGeometry(0.1, 0.2, 16)
    const topMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 })
    const top = new THREE.Mesh(topGeometry, topMaterial)
    top.position.set(x, 1.1, z)
    group.add(top)
  })

  // Base platform
  const platformGeometry = new THREE.BoxGeometry(2, 0.15, 2)
  const platformMaterial = new THREE.MeshPhongMaterial({ color: 0xd1d5db })
  const platform = new THREE.Mesh(platformGeometry, platformMaterial)
  platform.position.y = -0.075
  group.add(platform)

  return group
}

export function createPyramidModel(): THREE.Group {
  const group = new THREE.Group()

  // Main pyramid
  const pyramidGeometry = new THREE.ConeGeometry(1.2, 1.8, 4)
  const pyramidMaterial = new THREE.MeshPhongMaterial({ color: 0xd4a574 })
  const pyramid = new THREE.Mesh(pyramidGeometry, pyramidMaterial)
  group.add(pyramid)

  // Sand base
  const baseGeometry = new THREE.CylinderGeometry(1.5, 1.5, 0.2, 32)
  const baseMaterial = new THREE.MeshPhongMaterial({ color: 0xb8956a })
  const base = new THREE.Mesh(baseGeometry, baseMaterial)
  base.position.y = -0.95
  group.add(base)

  // Entrance passage indicator
  const entranceGeometry = new THREE.BoxGeometry(0.15, 0.3, 0.15)
  const entranceMaterial = new THREE.MeshPhongMaterial({ color: 0x78350f })
  const entrance = new THREE.Mesh(entranceGeometry, entranceMaterial)
  entrance.position.set(0, -0.3, 0.6)
  group.add(entrance)

  // Decorative stones
  for (let i = 0; i < 12; i++) {
    const stoneGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.1)
    const stoneMaterial = new THREE.MeshPhongMaterial({ color: 0xc2a878 })
    const stone = new THREE.Mesh(stoneGeometry, stoneMaterial)
    const angle = (i / 12) * Math.PI * 2
    stone.position.x = Math.cos(angle) * 0.8
    stone.position.z = Math.sin(angle) * 0.8
    stone.position.y = 0.2
    group.add(stone)
  }

  return group
}

export function createAtomModel(): THREE.Group {
  const group = new THREE.Group()

  // Nucleus
  const nucleusGeometry = new THREE.SphereGeometry(0.25, 32, 32)
  const nucleusMaterial = new THREE.MeshPhongMaterial({ color: 0xff6b6b })
  const nucleus = new THREE.Mesh(nucleusGeometry, nucleusMaterial)
  group.add(nucleus)

  // Electron shells
  const shellConfigs = [
    { radius: 0.6, electrons: 2, color: 0x4ecdc4 },
    { radius: 1, electrons: 8, color: 0x95e1d3 },
    { radius: 1.4, electrons: 8, color: 0x6ee7de },
  ]

  shellConfigs.forEach(({ radius, electrons, color }) => {
    // Orbital path
    const orbitGeometry = new THREE.BufferGeometry()
    const orbitPoints = []
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2
      orbitPoints.push(Math.cos(angle) * radius, 0, Math.sin(angle) * radius)
    }
    orbitGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(orbitPoints), 3))
    const orbitMaterial = new THREE.LineBasicMaterial({ color: 0xcccccc, linewidth: 1 })
    const orbit = new THREE.Line(orbitGeometry, orbitMaterial)
    group.add(orbit)

    // Electrons
    for (let i = 0; i < electrons; i++) {
      const electronGeometry = new THREE.SphereGeometry(0.08, 16, 16)
      const electronMaterial = new THREE.MeshPhongMaterial({ color })
      const electron = new THREE.Mesh(electronGeometry, electronMaterial)
      const angle = (i / electrons) * Math.PI * 2
      electron.position.x = Math.cos(angle) * radius
      electron.position.z = Math.sin(angle) * radius
      group.add(electron)
    }
  })

  return group
}

export function createCellModel(): THREE.Group {
  const group = new THREE.Group()

  // Cell membrane
  const membraneGeometry = new THREE.SphereGeometry(0.8, 32, 32)
  const membraneMaterial = new THREE.MeshPhongMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.3,
  })
  const membrane = new THREE.Mesh(membraneGeometry, membraneMaterial)
  group.add(membrane)

  // Nucleus
  const nucleusGeometry = new THREE.SphereGeometry(0.3, 32, 32)
  const nucleusMaterial = new THREE.MeshPhongMaterial({ color: 0x8b5cf6 })
  const nucleus = new THREE.Mesh(nucleusGeometry, nucleusMaterial)
  group.add(nucleus)

  // Mitochondria
  for (let i = 0; i < 4; i++) {
    const mitochondriaGeometry = new THREE.CapsuleGeometry(0.08, 0.25, 4, 8)
    const mitochondriaMaterial = new THREE.MeshPhongMaterial({ color: 0xf59e0b })
    const mitochondria = new THREE.Mesh(mitochondriaGeometry, mitochondriaMaterial)
    const angle = (i / 4) * Math.PI * 2
    mitochondria.position.x = Math.cos(angle) * 0.5
    mitochondria.position.z = Math.sin(angle) * 0.5
    mitochondria.rotation.y = angle
    group.add(mitochondria)
  }

  // Ribosomes
  for (let i = 0; i < 6; i++) {
    const ribosomeGeometry = new THREE.SphereGeometry(0.06, 16, 16)
    const ribosomeMaterial = new THREE.MeshPhongMaterial({ color: 0xec4899 })
    const ribosome = new THREE.Mesh(ribosomeGeometry, ribosomeMaterial)
    const angle = (i / 6) * Math.PI * 2
    ribosome.position.x = Math.cos(angle) * 0.6
    ribosome.position.z = Math.sin(angle) * 0.6
    group.add(ribosome)
  }

  return group
}
