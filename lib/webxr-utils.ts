// WebXR utility functions for AR session management
import * as THREE from "three"
import type { XRHitTestResults } from "three/examples/jsm/webxr/XRHitTestResults"

export interface ARSession {
  session: XRSession
  frame: XRFrame
  referenceSpace: XRReferenceSpace
}

export interface HitTestResult {
  pose: XRPose
  inputSource?: XRInputSource
}

// Check if WebXR is supported
export async function isWebXRSupported(): Promise<boolean> {
  if (!navigator.xr) {
    console.log("[v0] WebXR not supported")
    return false
  }

  try {
    const isSupported = await navigator.xr.isSessionSupported("immersive-ar")
    console.log("[v0] WebXR AR supported:", isSupported)
    return isSupported
  } catch (error) {
    console.error("[v0] Error checking WebXR support:", error)
    return false
  }
}

// Request AR session
export async function requestARSession(): Promise<XRSession | null> {
  try {
    if (!navigator.xr) {
      throw new Error("WebXR not available")
    }

    const session = await navigator.xr.requestSession("immersive-ar", {
      requiredFeatures: ["hit-test", "dom-overlay"],
      domOverlay: { root: document.body },
    })

    console.log("[v0] AR session started")
    return session
  } catch (error) {
    console.error("[v0] Error requesting AR session:", error)
    return null
  }
}

// Setup Three.js for WebXR
export function setupThreeJSForWebXR(renderer: THREE.WebGLRenderer): void {
  renderer.xr.enabled = true
  renderer.xr.setReferenceSpaceType("local")
}

// Perform hit test
export async function performHitTest(
  frame: XRFrame,
  session: XRSession,
  x = 0.5,
  y = 0.5,
): Promise<XRHitTestResults | null> {
  try {
    const referenceSpace = await session.requestReferenceSpace("viewer")
    const results = await frame.session.requestHitTestSource({
      space: referenceSpace,
      offsetRay: new XRRay({ x, y, z: 0 }, { x: 0, y: 0, z: -1 }),
    })

    return results
  } catch (error) {
    console.error("[v0] Hit test error:", error)
    return null
  }
}

// Create AR-compatible renderer
export function createARRenderer(): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  })

  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.xr.enabled = true
  renderer.xr.setReferenceSpaceType("local")

  return renderer
}
