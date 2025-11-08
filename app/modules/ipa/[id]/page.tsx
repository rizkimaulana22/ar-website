"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, BookOpen } from "lucide-react"
import { ThreeDViewer } from "@/components/three-d-viewer"
import { QuizComponent } from "@/components/quiz-component"
import { CommentsSection } from "@/components/comments-section"

const IPA_TOPICS = [
  {
    id: "atom",
    title: "Struktur Atom",
    description: "Pelajari struktur dasar atom dengan proton, neutron, dan elektron",
    icon: "⚛️",
    content:
      "Atom adalah unit terkecil dari materi yang masih mempertahankan sifat-sifat kimia dari suatu elemen. Setiap atom terdiri dari inti atom (nucleus) yang mengandung proton dan neutron, serta elektron yang mengorbit di sekitar inti.",
  },
  {
    id: "cell",
    title: "Sel Hidup",
    description: "Jelajahi struktur dan fungsi sel dalam organisme hidup",
    icon: "🔬",
    content:
      "Sel adalah unit terkecil kehidupan yang dapat melakukan semua fungsi kehidupan. Sel terdiri dari membran sel, sitoplasma, dan inti sel (pada sel eukariotik). Setiap organel dalam sel memiliki fungsi spesifik.",
  },
  {
    id: "dna",
    title: "DNA & Genetika",
    description: "Pahami struktur DNA dan bagaimana informasi genetik ditransmisikan",
    icon: "🧬",
    content:
      "DNA (Deoxyribonucleic Acid) adalah molekul yang membawa instruksi genetik untuk kehidupan. DNA memiliki struktur double helix yang terdiri dari empat basa nitrogen: adenin, timin, guanin, dan sitosin.",
  },
]

const QUIZ_DATA: Record<string, any> = {
  atom: {
    id: "ipa-atom",
    title: "Kuis: Struktur Atom",
    questions: [
      {
        id: 1,
        question: "Apa yang merupakan pusat dari atom?",
        options: ["Elektron", "Proton", "Neutron", "Inti atom"],
        correct: 3,
      },
      {
        id: 2,
        question: "Partikel mana yang memiliki muatan negatif?",
        options: ["Proton", "Neutron", "Elektron", "Inti"],
        correct: 2,
      },
      {
        id: 3,
        question: "Berapa jumlah proton dalam atom karbon?",
        options: ["4", "6", "8", "12"],
        correct: 1,
      },
    ],
  },
  cell: {
    id: "ipa-cell",
    title: "Kuis: Sel Hidup",
    questions: [
      {
        id: 1,
        question: "Apa fungsi utama mitokondria?",
        options: ["Fotosintesis", "Produksi energi", "Penyimpanan DNA", "Transportasi"],
        correct: 1,
      },
      {
        id: 2,
        question: "Organel mana yang mengontrol aktivitas sel?",
        options: ["Mitokondria", "Ribosom", "Inti sel", "Vakuola"],
        correct: 2,
      },
    ],
  },
}

export default function IPATopicDetail({ params }: { params: { id: string } }) {
  const topicId = params.id
  const topic = IPA_TOPICS.find((t) => t.id === topicId) || IPA_TOPICS[0]
  const [activeTab, setActiveTab] = useState<"viewer" | "quiz" | "discussion">("viewer")

  const quizData = QUIZ_DATA[topicId]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/modules/ipa" className="flex items-center gap-2 hover:opacity-70 transition">
            <ArrowLeft className="w-5 h-5 text-primary" />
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
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <BookOpen className="w-4 h-4 inline mr-2" />
            Visualisasi 3D
          </button>
          <button
            onClick={() => setActiveTab("quiz")}
            className={`px-4 py-3 font-semibold border-b-2 transition ${
              activeTab === "quiz"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            📝 Kuis
          </button>
          <button
            onClick={() => setActiveTab("discussion")}
            className={`px-4 py-3 font-semibold border-b-2 transition ${
              activeTab === "discussion"
                ? "border-primary text-primary"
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
                  <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-t-lg">
                    <h3 className="text-2xl font-bold text-primary-foreground">{topic.title}</h3>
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

            {activeTab === "quiz" && quizData && (
              <QuizComponent quizId={quizData.id} title={quizData.title} questions={quizData.questions} />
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
                      <span className="text-primary">✓</span>
                      <span>Memahami struktur dasar topik</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      <span>Menguasai konsep-konsep penting</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      <span>Menerapkan pengetahuan dalam praktik</span>
                    </li>
                  </ul>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">Tandai Selesai</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
