"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { useWebXR } from "@/hooks/use-webxr"
import { getModelConfig } from "@/lib/ar-models"
import {
  createBrainModel,
  createBorobudurModel,
  createMonasModel,
  createTajMahalModel,
  createPyramidModel,
  createAtomModel,
  createCellModel,
} from "@/lib/model-generators"
import { ARControls } from "@/components/ar-controls"
import { AlertCircle, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EnhancedWebXRViewerProps {
  modelId: string
  onClose?: () => void
}

export function EnhancedWebXRViewer({ modelId, onClose }: EnhancedWebXRViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.Camera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const modelRef = useRef<THREE.Object3D | null>(null)
  const [isRotating, setIsRotating] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const { isSupported, isActive, startARSession, endARSession } = useWebXR({
    onSessionStart: () => {
      console.log("[v0] Enhanced WebAR session started")
      setIsLoading(false)
    },
    onSessionEnd: () => {
      console.log("[v0] Enhanced WebAR session ended")
      onClose?.()
    },
    onError: (err) => {
      console.error("[v0] Enhanced WebAR error:", err)
      setError(err.message)
      setIsLoading(false)
    },
  })

  // Create model based on ID
  function createModel(id: string): THREE.Object3D | null {
    try {
      switch (id) {
        case "brain":
          return createBrainModel()
        case "borobudur":
          return createBorobudurModel()
        case "monas":
          return createMonasModel()
        case "tajmahal":
          return createTajMahalModel()
        case "pyramid":
          return createPyramidModel()
        case "atom":
          return createAtomModel()
        case "cell":
          return createCellModel()
        default:
          return null
      }
    } catch (err) {
      console.error("[v0] Error creating model:", err)
      return null
    }
  }

  // Initialize AR session
  const handleStartAR = async () => {
    if (!containerRef.current) return

    try {
      setIsLoading(true)

      // Create scene
      const scene = new THREE.Scene()
      scene.background = new THREE.Color(0x000000)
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
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
      scene.add(ambientLight)

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
      directionalLight.position.set(5, 10, 7)
      directionalLight.castShadow = true
      scene.add(directionalLight)

      // Create model
      const model = createModel(modelId)
      if (model) {
        modelRef.current = model
        model.position.z = -2
        scene.add(model)
        console.log("[v0] Model created:", modelId)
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

      // Handle touch controls
      let touchStartX = 0
      let touchStartY = 0

      const handleTouchStart = (e: TouchEvent) => {
        touchStartX = e.touches[0].clientX
        touchStartY = e.touches[0].clientY
      }

      const handleTouchMove = (e: TouchEvent) => {
        if (!modelRef.current) return

        const touchEndX = e.touches[0].clientX
        const touchEndY = e.touches[0].clientY

        const deltaX = touchEndX - touchStartX
        const deltaY = touchEndY - touchStartY

        modelRef.current.rotation.y += deltaX * 0.01
        modelRef.current.rotation.x += deltaY * 0.01

        touchStartX = touchEndX
        touchStartY = touchEndY
      }

      renderer.domElement.addEventListener("touchstart", handleTouchStart)
      renderer.domElement.addEventListener("touchmove", handleTouchMove)

      // Start AR session
      await startARSession(containerRef.current)

      // Animation loop
      renderer.setAnimationLoop((time, frame) => {
        if (modelRef.current && isRotating) {
          modelRef.current.rotation.x += 0.003
          modelRef.current.rotation.y += 0.005
        }

        renderer.render(scene, camera)
      })

      return () => {
        window.removeEventListener("resize", handleResize)
        renderer.domElement.removeEventListener("touchstart", handleTouchStart)
        renderer.domElement.removeEventListener("touchmove", handleTouchMove)
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Unknown error")
      setError(error.message)
      console.error("[v0] Error initializing AR:", error)
      setIsLoading(false)
    }
  }

  // Control handlers
  const handleRotateLeft = () => {
    if (modelRef.current) {
      modelRef.current.rotation.y -= 0.2
    }
  }

  const handleRotateRight = () => {
    if (modelRef.current) {
      modelRef.current.rotation.y += 0.2
    }
  }

  const handleZoomIn = () => {
    if (modelRef.current) {
      modelRef.current.scale.multiplyScalar(1.1)
    }
  }

  const handleZoomOut = () => {
    if (modelRef.current) {
      modelRef.current.scale.multiplyScalar(0.9)
    }
  }

  const handleReset = () => {
    if (modelRef.current) {
      modelRef.current.rotation.set(0, 0, 0)
      modelRef.current.scale.set(1, 1, 1)
      modelRef.current.position.z = -2
    }
  }

  const handleScreenshot = () => {
    if (rendererRef.current) {
      const link = document.createElement("a")
      link.href = rendererRef.current.domElement.toDataURL("image/png")
      link.download = `ar-${modelId}-${Date.now()}.png`
      link.click()
      console.log("[v0] Screenshot saved")
    }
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

  const modelConfig = getModelConfig(modelId)

  return (
    <div ref={containerRef} className="w-full h-screen relative bg-black">
      {/* AR Container */}
      <div className="absolute inset-0" />

      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-30">
          <div className="text-center">
            <Camera className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
            <p className="text-white font-semibold">Memulai WebAR...</p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="absolute top-4 left-4 right-4 bg-destructive/10 border border-destructive rounded-lg p-4 z-10">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* AR Controls */}
      {!isLoading && (
        <ARControls
          modelName={modelConfig?.name}
          modelDescription={modelConfig?.description}
          isRotating={isRotating}
          onRotateLeft={handleRotateLeft}
          onRotateRight={handleRotateRight}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onToggleRotation={() => setIsRotating(!isRotating)}
          onReset={handleReset}
          onScreenshot={handleScreenshot}
          onClose={onClose}
        />
      )}
    </div>
  )
}
