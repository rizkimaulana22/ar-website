import { type NextRequest, NextResponse } from "next/server"

// In-memory storage (replace with database in production)
const quizzes: Record<string, any> = {
  "ipa-atom": {
    id: "ipa-atom",
    title: "Kuis: Struktur Atom",
    module: "ipa",
    topic: "atom",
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
  "ipa-cell": {
    id: "ipa-cell",
    title: "Kuis: Sel Hidup",
    module: "ipa",
    topic: "cell",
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

const userResponses: Record<string, any> = {}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const quizId = searchParams.get("id")

  if (quizId && quizzes[quizId]) {
    return NextResponse.json(quizzes[quizId])
  }

  return NextResponse.json(Object.values(quizzes))
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { userId, quizId, answers } = body

  if (!userId || !quizId || !answers) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const quiz = quizzes[quizId]
  if (!quiz) {
    return NextResponse.json({ error: "Quiz not found" }, { status: 404 })
  }

  // Calculate score
  let score = 0
  quiz.questions.forEach((q: any, idx: number) => {
    if (answers[idx] === q.correct) {
      score++
    }
  })

  const percentage = Math.round((score / quiz.questions.length) * 100)

  // Store response
  const responseId = `${userId}-${quizId}-${Date.now()}`
  userResponses[responseId] = {
    id: responseId,
    userId,
    quizId,
    answers,
    score,
    percentage,
    timestamp: new Date().toISOString(),
  }

  return NextResponse.json({
    success: true,
    score,
    percentage,
    total: quiz.questions.length,
  })
}
