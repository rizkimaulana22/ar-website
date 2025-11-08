"use client"

import { useEffect, useRef, useState } from "react"
import type * as THREE from "three"
import { isWebXRSupported, requestARSession, createARRenderer } from "@/lib/webxr-utils"

export interface UseWebXROptions {
  onSessionStart?: (session: XRSession) => void
  onSessionEnd?: () => void
  onError?: (error: Error) => void
}

export function useWebXR(options: UseWebXROptions = {}) {
  const [isSupported, setIsSupported] = useState(false)
  const [isActive, setIsActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const sessionRef = useRef<XRSession | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)

  // Check WebXR support on mount
  useEffect(() => {
    const checkSupport = async () => {
      try {
        const supported = await isWebXRSupported()
        setIsSupported(supported)
        console.log("[v0] WebXR support checked:", supported)
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Unknown error")
        setError(error.message)
        options.onError?.(error)
      }
    }

    checkSupport()
  }, [options])

  // Start AR session
  const startARSession = async (canvas: HTMLCanvasElement) => {
    try {
      console.log("[v0] Starting AR session...")
      const session = await requestARSession()

      if (!session) {
        throw new Error("Failed to create AR session")
      }

      sessionRef.current = session
      setIsActive(true)
      setError(null)

      // Setup renderer
      const renderer = createARRenderer()
      renderer.domElement.style.position = "absolute"
      renderer.domElement.style.top = "0"
      renderer.domElement.style.left = "0"
      canvas.appendChild(renderer.domElement)
      rendererRef.current = renderer

      options.onSessionStart?.(session)
      console.log("[v0] AR session started successfully")

      // Handle session end
      session.addEventListener("end", () => {
        console.log("[v0] AR session ended")
        setIsActive(false)
        options.onSessionEnd?.()
      })
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Unknown error")
      setError(error.message)
      options.onError?.(error)
      console.error("[v0] AR session error:", error)
    }
  }

  // End AR session
  const endARSession = async () => {
    try {
      if (sessionRef.current) {
        await sessionRef.current.end()
        sessionRef.current = null
        setIsActive(false)
        console.log("[v0] AR session ended")
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Unknown error")
      setError(error.message)
      options.onError?.(error)
    }
  }

  return {
    isSupported,
    isActive,
    error,
    startARSession,
    endARSession,
    session: sessionRef.current,
    renderer: rendererRef.current,
  }
}
