"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Download, Copy, Check } from "lucide-react"
import dynamic from "next/dynamic"
import { ThreeDViewer } from "@/components/three-d-viewer"

const QRCode = dynamic(() => import("qrcode.react").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="w-64 h-64 bg-gray-200 rounded-lg animate-pulse" />,
})

export default function ARViewer() {
  const searchParams = useSearchParams()
  const [copied, setCopied] = useState(false)
  const [selectedModule, setSelectedModule] = useState("ipa")
  const [selectedTopic, setSelectedTopic] = useState("1")
  const [isViewingAR, setIsViewingAR] = useState(false)

  const topicMap: Record<string, Record<string, string>> = {
    ipa: {
      "1": "atom",
      "2": "cell",
      "3": "dna",
      "4": "skeleton",
    },
    ips: {
      "1": "borobudur",
      "2": "monas",
      "3": "tajmahal",
      "4": "pyramid",
    },
  }

  useEffect(() => {
    const module = searchParams.get("module") || "ipa"
    const topic = searchParams.get("topic") || "1"
    setSelectedModule(module)
    setSelectedTopic(topic)
    setIsViewingAR(true)
  }, [searchParams])

  const modules = {
    ipa: [
      { id: "1", name: "Struktur Atom" },
      { id: "2", name: "Sistem Tubuh Manusia" },
      { id: "3", name: "Fotosintesis" },
      { id: "4", name: "Siklus Air" },
    ],
    ips: [
      { id: "1", name: "Candi Borobudur" },
      { id: "2", name: "Monumen Nasional" },
      { id: "3", name: "Taj Mahal" },
      { id: "4", name: "Piramida Giza" },
    ],
  }

  const arUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/ar-viewer?module=${selectedModule}&topic=${selectedTopic}`

  const handleCopy = () => {
    navigator.clipboard.writeText(arUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadQR = () => {
    const qrElement = document.getElementById("qr-code")
    if (qrElement) {
      const canvas = qrElement.querySelector("canvas")
      if (canvas) {
        const link = document.createElement("a")
        link.href = canvas.toDataURL("image/png")
        link.download = `qr-${selectedModule}-${selectedTopic}.png`
        link.click()
      }
    }
  }

  const mappedTopic = topicMap[selectedModule as keyof typeof topicMap]?.[selectedTopic] || "atom"

  if (isViewingAR && searchParams.get("module")) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
        {/* Header */}
        <div className="bg-white border-b border-blue-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
              <ArrowLeft className="w-5 h-5" />
              <span>Kembali</span>
            </Link>
            <h1 className="text-2xl font-bold text-blue-900">AR Viewer</h1>
            <div className="w-20"></div>
          </div>
        </div>

        {/* AR Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* 3D Viewer */}
            <div className="md:col-span-2">
              <Card className={`border-${selectedModule === "ipa" ? "blue" : "teal"}-100 overflow-hidden`}>
                <div
                  className={`bg-gradient-to-br ${
                    selectedModule === "ipa" ? "from-blue-900 to-teal-900" : "from-teal-900 to-blue-900"
                  } p-8 rounded-t-lg`}
                >
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {modules[selectedModule as keyof typeof modules].find((t) => t.id === selectedTopic)?.name}
                  </h2>
                  <p className={`${selectedModule === "ipa" ? "text-blue-100" : "text-teal-100"}`}>
                    Interaktif 3D Viewer - Gunakan mouse untuk memutar
                  </p>
                </div>
                <div className="relative w-full h-96 bg-gradient-to-b from-gray-50 to-gray-100">
                  <ThreeDViewer topic={mappedTopic} isRotating={true} />
                </div>
              </Card>

              {/* Info Card */}
              <Card className={`mt-6 p-6 border-${selectedModule === "ipa" ? "blue" : "teal"}-100`}>
                <h3 className="text-lg font-bold text-blue-900 mb-4">Kontrol Interaktif</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    <strong>Putar:</strong> Klik dan drag dengan mouse untuk memutar model 3D
                  </p>
                  <p>
                    <strong>Zoom:</strong> Scroll mouse untuk memperbesar atau memperkecil
                  </p>
                  <p>
                    <strong>Eksplorasi:</strong> Pelajari setiap detail model untuk pemahaman yang lebih baik
                  </p>
                </div>
              </Card>
            </div>

            {/* Info Sidebar */}
            <div>
              <Card className={`border-${selectedModule === "ipa" ? "blue" : "teal"}-100 p-6 sticky top-24`}>
                <h3 className="text-lg font-bold text-blue-900 mb-4">Informasi</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Modul</p>
                    <p className="text-gray-600">{selectedModule.toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Topik</p>
                    <p className="text-gray-600">
                      {modules[selectedModule as keyof typeof modules].find((t) => t.id === selectedTopic)?.name}
                    </p>
                  </div>
                  <Link href="/dashboard">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
                      Kembali ke Dashboard
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-white border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
            <ArrowLeft className="w-5 h-5" />
            <span>Kembali</span>
          </Link>
          <h1 className="text-2xl font-bold text-blue-900">AR Viewer & QR Code Generator</h1>
          <div className="w-20"></div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* QR Code Section */}
          <div>
            <Card className="p-8 border-blue-100">
              <h2 className="text-2xl font-bold text-blue-900 mb-6">QR Code untuk AR</h2>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Pilih Modul</label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setSelectedModule("ipa")}
                    className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                      selectedModule === "ipa"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    IPA
                  </button>
                  <button
                    onClick={() => setSelectedModule("ips")}
                    className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                      selectedModule === "ips"
                        ? "bg-teal-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    IPS
                  </button>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Pilih Topik</label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {modules[selectedModule as keyof typeof modules].map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8 flex items-center justify-center mb-8">
                <div id="qr-code">
                  <QRCode value={arUrl} size={256} level="H" includeMargin={true} fgColor="#1e40af" bgColor="#f0f9ff" />
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleDownloadQR}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                >
                  <Download className="w-4 h-4 mr-2" /> Download QR Code
                </Button>
                <Button onClick={handleCopy} variant="outline" className="w-full border-blue-200 bg-transparent">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" /> Tersalin!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" /> Salin Link
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </div>

          {/* Instructions Section */}
          <div>
            <Card className="p-8 border-blue-100 mb-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6">Cara Menggunakan</h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Pilih Modul & Topik</h3>
                      <p className="text-gray-600">
                        Pilih modul pembelajaran (IPA atau IPS) dan topik yang ingin Anda pelajari.
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Download QR Code</h3>
                      <p className="text-gray-600">
                        Klik tombol "Download QR Code" untuk menyimpan QR Code ke perangkat Anda.
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Print QR Code</h3>
                      <p className="text-gray-600">Cetak QR Code di kertas untuk digunakan di kelas atau di rumah.</p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Scan dengan Smartphone</h3>
                      <p className="text-gray-600">
                        Gunakan aplikasi kamera atau QR Code scanner untuk memindai QR Code.
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      5
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Lihat Konten AR</h3>
                      <p className="text-gray-600">
                        Konten AR akan ditampilkan di layar perangkat Anda secara interaktif.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-teal-100">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Tips Penggunaan</h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>Pastikan pencahayaan cukup saat memindai QR Code</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>Gunakan smartphone dengan kamera berkualitas baik</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>Pastikan koneksi internet stabil</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>Berikan ruang yang cukup untuk menampilkan objek AR</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
