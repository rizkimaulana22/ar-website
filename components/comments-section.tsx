"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Send } from "lucide-react"

interface Comment {
  id: string
  topicId: string
  userName: string
  content: string
  timestamp: string
  likes: number
}

interface CommentsSectionProps {
  topicId: string
}

export function CommentsSection({ topicId }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [userName, setUserName] = useState("Siswa")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchComments()
  }, [topicId])

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/comments?topicId=${topicId}`)
      const data = await response.json()
      setComments(data)
    } catch (error) {
      console.error("Error fetching comments:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicId,
          userName,
          content: newComment,
        }),
      })
      const data = await response.json()
      setComments([...comments, data])
      setNewComment("")
    } catch (error) {
      console.error("Error posting comment:", error)
    }
  }

  const handleLike = (commentId: string) => {
    setComments(comments.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c)))
  }

  return (
    <Card className="p-6 border-border">
      <h3 className="text-lg font-bold text-foreground mb-6">Diskusi & Komentar</h3>

      {/* Comment Input */}
      <div className="mb-8 p-4 bg-muted/30 rounded-lg">
        <input
          type="text"
          placeholder="Nama Anda"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="w-full px-3 py-2 mb-3 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <textarea
          placeholder="Tulis komentar atau pertanyaan Anda..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="w-full px-3 py-2 mb-3 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          rows={3}
        />
        <Button
          onClick={handleSubmitComment}
          disabled={!newComment.trim()}
          className="w-full bg-primary hover:bg-primary/90"
        >
          <Send className="w-4 h-4 mr-2" /> Kirim Komentar
        </Button>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {loading ? (
          <p className="text-muted-foreground text-center py-4">Memuat komentar...</p>
        ) : comments.length === 0 ? (
          <p className="text-muted-foreground text-center py-4">Belum ada komentar. Jadilah yang pertama!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold text-foreground">{comment.userName}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(comment.timestamp).toLocaleDateString("id-ID")}
                  </p>
                </div>
              </div>
              <p className="text-foreground mb-3">{comment.content}</p>
              <button
                onClick={() => handleLike(comment.id)}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition"
              >
                <Heart className="w-4 h-4" />
                <span className="text-sm">{comment.likes}</span>
              </button>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
