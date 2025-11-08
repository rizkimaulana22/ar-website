"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, ChevronRight } from "lucide-react"
import { ThreeDViewer } from "@/components/three-d-viewer"
import { TopicSelector } from "@/components/topic-selector"

const IPA_TOPICS = [
  {
    id: "atom",
    title: "Struktur Atom",
    description: "Pelajari struktur dasar atom dengan proton, neutron, dan elektron",
    icon: "⚛️",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "cell",
    title: "Sel Hidup",
    description: "Jelajahi struktur dan fungsi sel dalam organisme hidup",
    icon: "🔬",
    color: "from-teal-500 to-teal-600",
  },
  {
    id: "dna",
    title: "DNA & Genetika",
    description: "Pahami struktur DNA dan bagaimana informasi genetik ditransmisikan",
    icon: "🧬",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    id: "skeleton",
    title: "Sistem Rangka",
    description: "Visualisasi struktur tulang dan sendi dalam tubuh manusia",
    icon: "🦴",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    id: "heart",
    title: "Sistem Peredaran Darah",
    description: "Pelajari bagaimana jantung memompa darah ke seluruh tubuh",
    icon: "❤️",
    color: "from-red-500 to-red-600",
  },
  {
    id: "brain",
    title: "Sistem Saraf",
    description: "Eksplorasi struktur otak dan sistem saraf pusat",
    icon: "🧠",
    color: "from-purple-500 to-purple-600",
  },
]

export default function IPAModule() {
  const [selectedTopic, setSelectedTopic] = useState(IPA_TOPICS[0])
  const [isRotating, setIsRotating] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-70 transition">
            <ArrowLeft className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-semibold text-gray-600">Kembali</span>
          </Link>
          <h1 className="text-2xl font-bold text-blue-900">Modul IPA</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 3D Viewer Section */}
          <div className="lg:col-span-2">
            <Card className="border-blue-100 overflow-hidden">
              <div className="bg-gradient-to-br from-blue-900 to-teal-900 p-8 rounded-t-lg">
                <h2 className="text-2xl font-bold text-white mb-2">{selectedTopic.title}</h2>
                <p className="text-blue-100">{selectedTopic.description}</p>
              </div>
              <div className="relative w-full h-96 bg-gradient-to-b from-gray-50 to-gray-100">
                <ThreeDViewer topic={selectedTopic.id} isRotating={isRotating} />
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsRotating(!isRotating)}
                    className="bg-white/90 backdrop-blur-sm border-blue-200"
                  >
                    {isRotating ? "Hentikan" : "Putar"} Rotasi
                  </Button>
                </div>
              </div>
            </Card>

            {/* Topic Info */}
            <Card className="mt-6 p-6 border-blue-100">
              <h3 className="text-lg font-bold text-blue-900 mb-4">Informasi Topik</h3>
              <div className="space-y-3 text-gray-600">
                <p>
                  Gunakan mouse untuk memutar model 3D. Scroll untuk memperbesar atau memperkecil. Klik tombol di bawah
                  untuk mengontrol animasi rotasi.
                </p>
                <p className="text-sm text-gray-500">
                  Tip: Pelajari setiap bagian dengan detail untuk pemahaman yang lebih baik tentang konsep IPA.
                </p>
              </div>
            </Card>
          </div>

          {/* Topic Selector */}
          <div className="lg:col-span-1">
            <Card className="border-blue-100 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-blue-900 mb-4">Pilih Topik</h3>
              <TopicSelector topics={IPA_TOPICS} selectedTopic={selectedTopic} onSelectTopic={setSelectedTopic} />
            </Card>
          </div>
        </div>

        {/* Learning Path */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">Jalur Pembelajaran</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {IPA_TOPICS.map((topic, idx) => (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className={`p-4 rounded-lg border-2 transition text-left ${
                  selectedTopic.id === topic.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-blue-100 bg-white hover:border-blue-300"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-2xl mb-2">{topic.icon}</div>
                    <h4 className="font-semibold text-gray-900">{topic.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">Topik {idx + 1}</p>
                  </div>
                  {selectedTopic.id === topic.id && <ChevronRight className="w-5 h-5 text-blue-600" />}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
