"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, BookOpen } from "lucide-react"
import { ThreeDViewer } from "@/components/three-d-viewer"
import { CommentsSection } from "@/components/comments-section"

const IPS_TOPICS = [
  {
    id: "borobudur",
    title: "Candi Borobudur",
    description: "Jelajahi keajaiban Candi Borobudur 3D yang megah",
    icon: "🏛️",
    content:
      "Candi Borobudur adalah candi Buddha terbesar di dunia yang dibangun pada abad ke-8 di Jawa Tengah, Indonesia. Candi ini memiliki arsitektur yang unik dengan 504 patung Buddha dan 2.672 panel relief yang menceritakan kehidupan Buddha.",
  },
  {
    id: "monas",
    title: "Monumen Nasional",
    description: "Pelajari sejarah Monas Jakarta yang ikonik",
    icon: "🗽",
    content:
      "Monumen Nasional (Monas) adalah monumen setinggi 132 meter yang dibangun untuk memperingati perjuangan rakyat Indonesia. Monas dirancang oleh arsitek Soekarno dan dibangun dari tahun 1961 hingga 1975.",
  },
]

export default function IPSTopicDetail({ params }: { params: { id: string } }) {
  const topicId = params.id
  const topic = IPS_TOPICS.find((t) => t.id === topicId) || IPS_TOPICS[0]
  const [activeTab, setActiveTab] = useState<"viewer" | "discussion">("viewer")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/modules/ips" className="flex items-center gap-2 hover:opacity-70 transition">
            <ArrowLeft className="w-5 h-5 text-secondary" />
            <span className="text-sm font-semibold text-muted-foreground">Kembali</span>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">{topic.title}</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Topic Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{topic.icon}</span>
            <div>
              <h2 className="text-3xl font-bold text-foreground">{topic.title}</h2>
              <p className="text-muted-foreground">{topic.description}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab("viewer")}
            className={`px-4 py-3 font-semibold border-b-2 transition ${
              activeTab === "viewer"
                ? "border-secondary text-secondary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <BookOpen className="w-4 h-4 inline mr-2" />
            Visualisasi 3D
          </button>
          <button
            onClick={() => setActiveTab("discussion")}
            className={`px-4 py-3 font-semibold border-b-2 transition ${
              activeTab === "discussion"
                ? "border-secondary text-secondary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            💬 Diskusi
          </button>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {activeTab === "viewer" && (
              <>
                <Card className="border-border overflow-hidden mb-8">
                  <div className="bg-gradient-to-br from-secondary to-accent p-8 rounded-t-lg">
                    <h3 className="text-2xl font-bold text-secondary-foreground">{topic.title}</h3>
                  </div>
                  <div className="relative w-full h-96 bg-muted">
                    <ThreeDViewer topic={topic.id} isRotating={true} />
                  </div>
                </Card>

                <Card className="p-6 border-border">
                  <h3 className="text-lg font-bold text-foreground mb-4">Penjelasan Materi</h3>
                  <p className="text-muted-foreground leading-relaxed">{topic.content}</p>
                </Card>
              </>
            )}

            {activeTab === "discussion" && <CommentsSection topicId={topicId} />}
          </div>

          {/* Sidebar */}
          <div>
            <Card className="p-6 border-border sticky top-24">
              <h3 className="text-lg font-bold text-foreground mb-4">Ringkasan Topik</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Tujuan Pembelajaran</p>
                  <ul className="text-sm text-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary">✓</span>
                      <span>Memahami sejarah dan budaya</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary">✓</span>
                      <span>Mengenal warisan budaya dunia</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary">✓</span>
                      <span>Menghargai keberagaman budaya</span>
                    </li>
                  </ul>
                </div>
                <Button className="w-full bg-secondary hover:bg-secondary/90">Tandai Selesai</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
