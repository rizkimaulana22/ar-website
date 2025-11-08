import { type NextRequest, NextResponse } from "next/server"

// In-memory storage (replace with database in production)
const comments: Record<string, any[]> = {}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const topicId = searchParams.get("topicId")

  if (!topicId) {
    return NextResponse.json({ error: "Missing topicId" }, { status: 400 })
  }

  return NextResponse.json(comments[topicId] || [])
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { topicId, userName, content } = body

  if (!topicId || !userName || !content) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  if (!comments[topicId]) {
    comments[topicId] = []
  }

  const newComment = {
    id: `comment-${Date.now()}`,
    topicId,
    userName,
    content,
    timestamp: new Date().toISOString(),
    likes: 0,
  }

  comments[topicId].push(newComment)

  return NextResponse.json(newComment, { status: 201 })
}
