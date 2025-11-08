"use client"

interface Topic {
  id: string
  title: string
  description: string
  icon: string
  color: string
}

interface TopicSelectorProps {
  topics: Topic[]
  selectedTopic: Topic
  onSelectTopic: (topic: Topic) => void
}

export function TopicSelector({ topics, selectedTopic, onSelectTopic }: TopicSelectorProps) {
  return (
    <div className="space-y-2">
      {topics.map((topic) => (
        <button
          key={topic.id}
          onClick={() => onSelectTopic(topic)}
          className={`w-full p-3 rounded-lg border-2 transition text-left ${
            selectedTopic.id === topic.id
              ? "border-blue-600 bg-blue-50"
              : "border-gray-200 bg-white hover:border-blue-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{topic.icon}</span>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 text-sm">{topic.title}</h4>
              <p className="text-xs text-gray-500 truncate">{topic.description}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
