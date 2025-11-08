"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle, XCircle, RotateCcw } from "lucide-react"

interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correct: number
}

interface QuizComponentProps {
  quizId: string
  title: string
  questions: QuizQuestion[]
}

export function QuizComponent({ quizId, title, questions }: QuizComponentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(questions.length).fill(-1))
  const [showResults, setShowResults] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSelectAnswer = (optionIndex: number) => {
    if (!submitted) {
      const newAnswers = [...selectedAnswers]
      newAnswers[currentQuestion] = optionIndex
      setSelectedAnswers(newAnswers)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    setShowResults(true)
    setSubmitted(true)

    // Send to API
    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user-123", // Replace with actual user ID
          quizId,
          answers: selectedAnswers,
        }),
      })
      const data = await response.json()
      console.log("Quiz submitted:", data)
    } catch (error) {
      console.error("Error submitting quiz:", error)
    }
  }

  const handleReset = () => {
    setCurrentQuestion(0)
    setSelectedAnswers(new Array(questions.length).fill(-1))
    setShowResults(false)
    setSubmitted(false)
  }

  const question = questions[currentQuestion]
  const score = selectedAnswers.filter((ans, idx) => ans === questions[idx].correct).length
  const percentage = Math.round((score / questions.length) * 100)

  if (showResults) {
    return (
      <Card className="p-8 border-primary/20">
        <div className="text-center mb-8">
          <div className="text-6xl font-bold text-primary mb-4">{percentage}%</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Hasil Kuis</h2>
          <p className="text-muted-foreground">
            Anda menjawab {score} dari {questions.length} pertanyaan dengan benar
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {questions.map((q, idx) => (
            <div key={q.id} className="p-4 border border-border rounded-lg">
              <div className="flex items-start gap-3 mb-2">
                {selectedAnswers[idx] === q.correct ? (
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                )}
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{q.question}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Jawaban Anda: <span className="font-medium">{q.options[selectedAnswers[idx]]}</span>
                  </p>
                  {selectedAnswers[idx] !== q.correct && (
                    <p className="text-sm text-green-600 mt-1">
                      Jawaban Benar: <span className="font-medium">{q.options[q.correct]}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button onClick={handleReset} className="w-full bg-primary hover:bg-primary/90">
          <RotateCcw className="w-4 h-4 mr-2" /> Coba Lagi
        </Button>
      </Card>
    )
  }

  return (
    <Card className="p-8 border-primary/20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">{title}</h2>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          Pertanyaan {currentQuestion + 1} dari {questions.length}
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-6">{question.question}</h3>
        <div className="space-y-3">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectAnswer(idx)}
              className={`w-full p-4 text-left rounded-lg border-2 transition ${
                selectedAnswers[currentQuestion] === idx
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswers[currentQuestion] === idx ? "border-primary bg-primary" : "border-border"
                  }`}
                >
                  {selectedAnswers[currentQuestion] === idx && (
                    <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                  )}
                </div>
                <span className="font-medium text-foreground">{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          variant="outline"
          className="flex-1 bg-transparent"
        >
          Sebelumnya
        </Button>
        {currentQuestion === questions.length - 1 ? (
          <Button onClick={handleSubmit} className="flex-1 bg-primary hover:bg-primary/90">
            Selesai
          </Button>
        ) : (
          <Button onClick={handleNext} className="flex-1 bg-primary hover:bg-primary/90">
            Selanjutnya
          </Button>
        )}
      </div>
    </Card>
  )
}
