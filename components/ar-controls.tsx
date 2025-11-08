"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { RotateCcw, ZoomIn, ZoomOut, Pause, Play, Download, Info, X, RotateCw } from "lucide-react"

interface ARControlsProps {
  onRotateLeft?: () => void
  onRotateRight?: () => void
  onZoomIn?: () => void
  onZoomOut?: () => void
  onToggleRotation?: () => void
  onReset?: () => void
  onScreenshot?: () => void
  onClose?: () => void
  isRotating?: boolean
  modelName?: string
  modelDescription?: string
}

export function ARControls({
  onRotateLeft,
  onRotateRight,
  onZoomIn,
  onZoomOut,
  onToggleRotation,
  onReset,
  onScreenshot,
  onClose,
  isRotating = true,
  modelName = "Model 3D",
  modelDescription = "",
}: ARControlsProps) {
  const [showInfo, setShowInfo] = useState(false)

  return (
    <div className="fixed inset-0 pointer-events-none">
      {/* Top Bar */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-auto z-20">
        <Card className="bg-card/80 backdrop-blur px-4 py-2 rounded-lg border-border">
          <p className="text-sm font-semibold text-foreground">{modelName}</p>
        </Card>
        <Button
          size="icon"
          variant="ghost"
          onClick={onClose}
          className="bg-card/80 backdrop-blur hover:bg-card border-border"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-4 left-4 right-4 pointer-events-auto z-20">
        <div className="flex flex-col gap-4">
          {/* Main Controls */}
          <Card className="bg-card/80 backdrop-blur border-border p-4">
            <div className="grid grid-cols-4 gap-2">
              <Button
                size="icon"
                variant="outline"
                onClick={onRotateLeft}
                className="border-border hover:bg-muted bg-transparent"
                title="Putar Kiri"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={onRotateRight}
                className="border-border hover:bg-muted bg-transparent"
                title="Putar Kanan"
              >
                <RotateCw className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={onZoomIn}
                className="border-border hover:bg-muted bg-transparent"
                title="Perbesar"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={onZoomOut}
                className="border-border hover:bg-muted bg-transparent"
                title="Perkecil"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Secondary Controls */}
          <Card className="bg-card/80 backdrop-blur border-border p-4">
            <div className="grid grid-cols-4 gap-2">
              <Button
                size="icon"
                variant="outline"
                onClick={onToggleRotation}
                className={`border-border ${isRotating ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                title={isRotating ? "Hentikan Rotasi" : "Mulai Rotasi"}
              >
                {isRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={onReset}
                className="border-border hover:bg-muted bg-transparent"
                title="Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={onScreenshot}
                className="border-border hover:bg-muted bg-transparent"
                title="Screenshot"
              >
                <Download className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={() => setShowInfo(!showInfo)}
                className="border-border hover:bg-muted"
                title="Informasi"
              >
                <Info className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Info Panel */}
          {showInfo && modelDescription && (
            <Card className="bg-card/80 backdrop-blur border-border p-4">
              <p className="text-sm text-muted-foreground">{modelDescription}</p>
            </Card>
          )}
        </div>
      </div>

      {/* Gesture Instructions */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-10">
        <Card className="bg-card/60 backdrop-blur border-border px-6 py-3 text-center">
          <p className="text-sm text-muted-foreground">Gunakan gesture untuk mengontrol model</p>
        </Card>
      </div>
    </div>
  )
}
