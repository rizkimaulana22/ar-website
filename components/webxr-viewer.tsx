"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { useWebXR } from "@/hooks/use-webxr"
import { getModelConfig } from "@/lib/ar-models"
import { Button } from "@/components/ui/button"
import { AlertCircle, Camera, X } from "lucide-react"

interface WebXRViewerProps {
  modelId: string
  onClose?: () => void
}

export function WebXRViewer({ modelId, onClose }: WebXRViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.Camera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const modelRef = useRef<THREE.Object3D | null>(null)
  const [placedObjects, setPlacedObjects] = useState<THREE.Object3D[]>([])
  const [isPlacing, setIsPlacing] = useState(true)

  const { isSupported, isActive, error, startARSession, endARSession } = useWebXR({
    onSessionStart: (session) => {
      console.log("[v0] WebAR session started")
    },
    onSessionEnd: () => {
      console.log("[v0] WebAR session ended")
      onClose?.()
    },
    onError: (err) => {
      console.error("[v0] WebAR error:", err)
    },
  })

  // Initialize AR session
  const handleStartAR = async () => {
    if (!containerRef.current) return

    try {
      // Create scene
      const scene = new THREE.Scene()
      sceneRef.current = scene

      // Create camera
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      cameraRef.current = camera

      // Create renderer
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
      })
      renderer.setPixelRatio(window.devicePixelRatio)
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.xr.enabled = true
      renderer.xr.setReferenceSpaceType("local")
      rendererRef.current = renderer

      containerRef.current.appendChild(renderer.domElement)

      // Add lighting
      const light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1)
      scene.add(light)

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5)
      directionalLight.position.set(5, 5, 5)
      scene.add(directionalLight)

      // Create model
      const model = createModel(modelId)
      if (model) {
        modelRef.current = model
        scene.add(model)
      }

      // Handle window resize
      const handleResize = () => {
        const width = window.innerWidth
        const height = window.innerHeight
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        renderer.setSize(width, height)
      }

      window.addEventListener("resize", handleResize)

      // Handle click to place object
      const handleClick = (event: MouseEvent) => {
        if (!isPlacing || !modelRef.current) return

        const x = (event.clientX / window.innerWidth) * 2 - 1
        const y = -(event.clientY / window.innerHeight) * 2 + 1

        // Clone and place model
        const clonedModel = modelRef.current.clone()
        clonedModel.position.z = -2
        scene.add(clonedModel)
        placedObjects.push(clonedModel)
        setPlacedObjects([...placedObjects])

        console.log("[v0] Model placed at", x, y)
      }

      renderer.domElement.addEventListener("click", handleClick)

      // Start AR session
      await startARSession(containerRef.current)

      // Animation loop
      renderer.setAnimationLoop((time, frame) => {
        if (frame) {
          // Rotate model
          if (modelRef.current) {
            modelRef.current.rotation.x += 0.005
            modelRef.current.rotation.y += 0.01
          }

          // Rotate placed objects
          placedObjects.forEach((obj) => {
            obj.rotation.x += 0.003
            obj.rotation.y += 0.005
          })
        }

        renderer.render(scene, camera)
      })

      return () => {
        window.removeEventListener("resize", handleResize)
        renderer.domElement.removeEventListener("click", handleClick)
      }
    } catch (err) {
      console.error("[v0] Error initializing AR:", err)
    }
  }

  // Create 3D model based on ID
  function createModel(id: string): THREE.Object3D | null {
    const config = getModelConfig(id)
    if (!config) return null

    const group = new THREE.Group()

    // Create different models based on ID
    switch (id) {
      case "atom": {
        // Nucleus
        const nucleusGeometry = new THREE.SphereGeometry(0.3, 32, 32)
        const nucleusMaterial = new THREE.MeshPhongMaterial({ color: 0xff6b6b })
        const nucleus = new THREE.Mesh(nucleusGeometry, nucleusMaterial)
        group.add(nucleus)

        // Electron orbits
        for (let i = 0; i < 3; i++) {
          const orbitGeometry = new THREE.BufferGeometry()
          const orbitPoints = []
          for (let j = 0; j <= 64; j++) {
            const angle = (j / 64) * Math.PI * 2
            orbitPoints.push(Math.cos(angle) * (0.8 + i * 0.4), 0, Math.sin(angle) * (0.8 + i * 0.4))
          }
          orbitGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(orbitPoints), 3))
          const orbitMaterial = new THREE.LineBasicMaterial({ color: 0x4ecdc4 })
          const orbit = new THREE.Line(orbitGeometry, orbitMaterial)
          group.add(orbit)

          // Electrons
          for (let j = 0; j < 2 + i; j++) {
            const electronGeometry = new THREE.SphereGeometry(0.1, 16, 16)
            const electronMaterial = new THREE.MeshPhongMaterial({ color: 0x95e1d3 })
            const electron = new THREE.Mesh(electronGeometry, electronMaterial)
            const angle = (j / (2 + i)) * Math.PI * 2
            electron.position.x = Math.cos(angle) * (0.8 + i * 0.4)
            electron.position.z = Math.sin(angle) * (0.8 + i * 0.4)
            group.add(electron)
          }
        }
        break
      }

      case "brain": {
        // Main brain shape
        const brainGeometry = new THREE.IcosahedronGeometry(0.8, 5)
        const brainMaterial = new THREE.MeshPhongMaterial({
          color: 0xec4899,
          shininess: 100,
        })
        const brain = new THREE.Mesh(brainGeometry, brainMaterial)
        group.add(brain)

        // Cerebellum
        const cerebellumGeometry = new THREE.SphereGeometry(0.3, 32, 32)
        const cerebellumMaterial = new THREE.MeshPhongMaterial({ color: 0xf472b6 })
        const cerebellum = new THREE.Mesh(cerebellumGeometry, cerebellumMaterial)
        cerebellum.position.z = -0.6
        cerebellum.position.y = -0.4
        group.add(cerebellum)

        // Brainstem
        const brainstemGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.6, 16)
        const brainstemMaterial = new THREE.MeshPhongMaterial({ color: 0xfda4af })
        const brainstem = new THREE.Mesh(brainstemGeometry, brainstemMaterial)
        brainstem.position.z = -0.5
        brainstem.position.y = -0.8
        group.add(brainstem)

        // Add labels
        const canvas = document.createElement("canvas")
        canvas.width = 256
        canvas.height = 256
        const ctx = canvas.getContext("2d")
        if (ctx) {
          ctx.fillStyle = "white"
          ctx.font = "20px Arial"
          ctx.fillText("Cerebrum", 10, 50)
          ctx.fillText("Cerebellum", 10, 100)
          ctx.fillText("Brainstem", 10, 150)
        }
        break
      }

      case "borobudur": {
        // Base
        const baseGeometry = new THREE.BoxGeometry(1.5, 0.3, 1.5)
        const baseMaterial = new THREE.MeshPhongMaterial({ color: 0x92400e })
        const base = new THREE.Mesh(baseGeometry, baseMaterial)
        group.add(base)

        // Layers
        for (let i = 0; i < 5; i++) {
          const layerGeometry = new THREE.BoxGeometry(1.5 - i * 0.2, 0.2, 1.5 - i * 0.2)
          const layerMaterial = new THREE.MeshPhongMaterial({ color: 0xa16207 })
          const layer = new THREE.Mesh(layerGeometry, layerMaterial)
          layer.position.y = 0.3 + i * 0.25
          group.add(layer)
        }

        // Top stupas
        for (let i = 0; i < 4; i++) {
          const stupaGeometry = new THREE.ConeGeometry(0.15, 0.4, 16)
          const stupaMaterial = new THREE.MeshPhongMaterial({ color: 0xb45309 })
          const stupa = new THREE.Mesh(stupaGeometry, stupaMaterial)
          const angle = (i / 4) * Math.PI * 2
          stupa.position.x = Math.cos(angle) * 0.5
          stupa.position.z = Math.sin(angle) * 0.5
          stupa.position.y = 1.8
          group.add(stupa)
        }
        break
      }

      case "pyramid": {
        // Main pyramid
        const pyramidGeometry = new THREE.ConeGeometry(1, 1.5, 4)
        const pyramidMaterial = new THREE.MeshPhongMaterial({ color: 0xd4a574 })
        const pyramid = new THREE.Mesh(pyramidGeometry, pyramidMaterial)
        group.add(pyramid)

        // Base platform
        const platformGeometry = new THREE.BoxGeometry(1.3, 0.1, 1.3)
        const platformMaterial = new THREE.MeshPhongMaterial({ color: 0xb8956a })
        const platform = new THREE.Mesh(platformGeometry, platformMaterial)
        platform.position.y = -0.8
        group.add(platform)
        break
      }

      default: {
        // Generic sphere
        const geometry = new THREE.SphereGeometry(0.5, 32, 32)
        const material = new THREE.MeshPhongMaterial({ color: config.color || 0x3b82f6 })
        const mesh = new THREE.Mesh(geometry, material)
        group.add(mesh)
      }
    }

    group.scale.multiplyScalar(config.scale)
    return group
  }

  useEffect(() => {
    if (isSupported && !isActive) {
      handleStartAR()
    }

    return () => {
      if (isActive) {
        endARSession()
      }
    }
  }, [isSupported])

  if (!isSupported) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">WebXR Tidak Didukung</h2>
          <p className="text-muted-foreground mb-6">
            Perangkat Anda tidak mendukung WebXR. Gunakan browser modern seperti Chrome atau Edge di Android.
          </p>
          <Button onClick={onClose} variant="outline">
            Kembali
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="w-full h-screen relative bg-black">
      {/* AR Container */}
      <div className="absolute inset-0" />

      {/* Controls */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-2 bg-card/80 backdrop-blur px-4 py-2 rounded-lg">
          <Camera className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">{isActive ? "AR Aktif" : "Memulai AR..."}</span>
        </div>
        <Button size="icon" variant="ghost" onClick={onClose} className="bg-card/80 backdrop-blur hover:bg-card">
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Instructions */}
      {isPlacing && (
        <div className="absolute bottom-4 left-4 right-4 bg-card/80 backdrop-blur rounded-lg p-4 z-10">
          <p className="text-sm text-foreground text-center">Ketuk layar untuk menempatkan objek 3D di permukaan</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="absolute bottom-4 left-4 right-4 bg-destructive/10 border border-destructive rounded-lg p-4 z-10">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}
    </div>
  )
}
