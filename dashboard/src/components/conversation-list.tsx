'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, formatDuration, getSentimentColor, getStatusColor } from '@/lib/utils'
import { Conversation } from '@/lib/api'
import { MessageSquare, Clock, User, Bot } from 'lucide-react'

interface ConversationListProps {
  conversations: Conversation[]
  isLoading?: boolean
}

export function ConversationList({ conversations, isLoading }: ConversationListProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Conversations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Recent Conversations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {conversations.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No conversations found
            </p>
          ) : (
            conversations.map((conversation) => (
              <div
                key={conversation.id}
                className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={conversation.success ? 'success' : 'error'}>
                        {conversation.success ? 'Success' : 'Failed'}
                      </Badge>
                      <Badge variant="outline">
                        {conversation.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {formatDuration(conversation.duration_seconds)}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {conversation.user_turns} turns
                      </div>
                      <div className="flex items-center gap-1">
                        <Bot className="h-4 w-4" />
                        {conversation.agent_turns} responses
                      </div>
                      <div className="flex items-center gap-1">
                        <span className={`font-medium ${getSentimentColor(
                          conversation.sentiment_score > 0.1 ? 'positive' : 
                          conversation.sentiment_score < -0.1 ? 'negative' : 'neutral'
                        )}`}>
                          {conversation.sentiment_score > 0.1 ? '😊' : 
                           conversation.sentiment_score < -0.1 ? '😞' : '😐'}
                          {conversation.sentiment_score.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {conversation.summary && (
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                        {conversation.summary}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                      <span>ID: {conversation.conversation_id}</span>
                      <span>{formatDate(conversation.created_at)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
