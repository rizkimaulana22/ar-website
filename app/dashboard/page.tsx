"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Microscope, Globe, QrCode, Zap } from "lucide-react"

export default function Dashboard() {
  const ipaTopics = [
    { id: 1, title: "Struktur Atom", description: "Pelajari struktur dasar atom dan partikel penyusunnya", icon: "⚛️" },
    { id: 2, title: "Sistem Tubuh Manusia", description: "Visualisasi sistem organ dan fungsinya", icon: "🫀" },
    { id: 3, title: "Fotosintesis", description: "Pahami proses fotosintesis pada tumbuhan", icon: "🌿" },
    { id: 4, title: "Siklus Air", description: "Jelajahi siklus air di alam", icon: "💧" },
  ]

  const ipsTopics = [
    { id: 1, title: "Candi Borobudur", description: "Jelajahi keajaiban Candi Borobudur 3D", icon: "🏛️" },
    { id: 2, title: "Monumen Nasional", description: "Pelajari sejarah Monas Jakarta", icon: "🗽" },
    { id: 3, title: "Taj Mahal", description: "Keindahan arsitektur Taj Mahal India", icon: "🕌" },
    { id: 4, title: "Piramida Giza", description: "Keajaiban Piramida Giza Mesir", icon: "🔺" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-white border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-blue-900">IPAS AR</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/ar-viewer">
              <Button variant="outline" className="border-blue-200 bg-transparent">
                <QrCode className="w-4 h-4 mr-2" /> Scan QR
              </Button>
            </Link>
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">Profil</Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-blue-900 mb-2">Selamat Datang di IPAS AR</h1>
          <p className="text-gray-600 text-lg">Pilih modul pembelajaran yang ingin Anda pelajari</p>
        </div>

        {/* IPA Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg flex items-center justify-center">
              <Microscope className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-blue-900">IPA - Ilmu Pengetahuan Alam</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ipaTopics.map((topic) => (
              <Link key={topic.id} href={`/modules/ipa/${topic.id}`}>
                <Card className="p-6 border-blue-100 hover:shadow-lg transition cursor-pointer h-full group">
                  <div className="text-4xl mb-4">{topic.icon}</div>
                  <h3 className="text-lg font-bold text-blue-900 mb-2 group-hover:text-blue-600 transition">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">{topic.description}</p>
                  <div className="flex items-center text-blue-600 text-sm font-semibold">
                    Pelajari <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* IPS Section */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-teal-50 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-teal-600" />
            </div>
            <h2 className="text-3xl font-bold text-blue-900">IPS - Ilmu Pengetahuan Sosial</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ipsTopics.map((topic) => (
              <Link key={topic.id} href={`/modules/ips/${topic.id}`}>
                <Card className="p-6 border-teal-100 hover:shadow-lg transition cursor-pointer h-full group">
                  <div className="text-4xl mb-4">{topic.icon}</div>
                  <h3 className="text-lg font-bold text-blue-900 mb-2 group-hover:text-teal-600 transition">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">{topic.description}</p>
                  <div className="flex items-center text-teal-600 text-sm font-semibold">
                    Pelajari <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
