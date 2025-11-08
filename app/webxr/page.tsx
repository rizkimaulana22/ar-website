"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { EnhancedWebXRViewer } from "@/components/enhanced-webxr-viewer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, ArrowLeft, Camera } from "lucide-react"
import Link from "next/link"
import { getModelConfig, AR_MODELS } from "@/lib/ar-models"

export default function WebXRPage() {
  const searchParams = useSearchParams()
  const [selectedModel, setSelectedModel] = useState<string | null>(null)
  const [isARActive, setIsARActive] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check if mobile device
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    setIsMobile(isMobileDevice)

    // Get model from URL params
    const model = searchParams.get("model")
    if (model && AR_MODELS[model]) {
      setSelectedModel(model)
    }
  }, [searchParams])

  if (isARActive && selectedModel) {
    return <EnhancedWebXRViewer modelId={selectedModel} onClose={() => setIsARActive(false)} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition">
            <ArrowLeft className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">Kembali</span>
          </Link>
          <h1 className="text-xl font-bold text-foreground">WebAR Viewer</h1>
          <div className="w-10" />
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!isMobile && (
          <div className="mb-8 bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900 mb-1">Pengalaman Terbaik di Mobile</h3>
              <p className="text-sm text-amber-800">
                WebAR bekerja optimal di perangkat mobile dengan dukungan WebXR. Akses halaman ini dari smartphone Anda
                untuk pengalaman AR yang lengkap.
              </p>
            </div>
          </div>
        )}

        {selectedModel ? (
          <div className="space-y-6">
            {/* Selected Model Info */}
            <Card className="p-8 border-border bg-card">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">{getModelConfig(selectedModel)?.name}</h2>
                  <p className="text-muted-foreground">{getModelConfig(selectedModel)?.description}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setSelectedModel(null)}
                  className="text-foreground border-border hover:bg-muted"
                >
                  Pilih Model Lain
                </Button>
              </div>

              {/* AR Start Button */}
              <Button
                size="lg"
                onClick={() => setIsARActive(true)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-md"
              >
                <Camera className="mr-2 w-5 h-5" />
                Mulai WebAR
              </Button>

              {/* Instructions */}
              <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="bg-muted/50 rounded-lg p-4">
                  <h3 className="font-semibold text-foreground mb-3">Cara Menggunakan:</h3>
                  <ol className="space-y-2 text-sm text-muted-foreground">
                    <li>1. Klik tombol "Mulai WebAR"</li>
                    <li>2. Izinkan akses kamera perangkat</li>
                    <li>3. Arahkan kamera ke permukaan datar</li>
                    <li>4. Ketuk layar untuk menempatkan objek 3D</li>
                    <li>5. Gunakan gesture untuk mengontrol model</li>
                  </ol>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <h3 className="font-semibold text-foreground mb-3">Kompatibilitas:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Android 7.0+ dengan Chrome/Edge</li>
                    <li>✓ iOS 14+ dengan Safari (limited)</li>
                    <li>✓ Memerlukan dukungan WebXR</li>
                    <li>✓ Koneksi internet stabil</li>
                    <li>✓ Pencahayaan yang cukup</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Pilih Model untuk WebAR</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Pilih model 3D yang ingin Anda lihat dalam Augmented Reality melalui kamera perangkat Anda
              </p>
            </div>

            {/* IPA Models */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">IPA (Ilmu Pengetahuan Alam)</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.values(AR_MODELS)
                  .filter((model) => model.category === "ipa")
                  .map((model) => (
                    <Card
                      key={model.id}
                      className="p-6 border-border hover:shadow-lg transition cursor-pointer group bg-card"
                      onClick={() => setSelectedModel(model.id)}
                    >
                      <div
                        className="w-full h-32 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition"
                        style={{ backgroundColor: model.color + "20" }}
                      >
                        <Camera className="w-12 h-12" style={{ color: model.color }} />
                      </div>
                      <h4 className="font-bold text-foreground mb-2">{model.name}</h4>
                      <p className="text-sm text-muted-foreground mb-4">{model.description}</p>
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        Lihat di AR
                      </Button>
                    </Card>
                  ))}
              </div>
            </div>

            {/* IPS Models */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">IPS (Ilmu Pengetahuan Sosial)</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.values(AR_MODELS)
                  .filter((model) => model.category === "ips")
                  .map((model) => (
                    <Card
                      key={model.id}
                      className="p-6 border-border hover:shadow-lg transition cursor-pointer group bg-card"
                      onClick={() => setSelectedModel(model.id)}
                    >
                      <div
                        className="w-full h-32 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition"
                        style={{ backgroundColor: model.color + "20" }}
                      >
                        <Camera className="w-12 h-12" style={{ color: model.color }} />
                      </div>
                      <h4 className="font-bold text-foreground mb-2">{model.name}</h4>
                      <p className="text-sm text-muted-foreground mb-4">{model.description}</p>
                      <Button size="sm" className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                        Lihat di AR
                      </Button>
                    </Card>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
