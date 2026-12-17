import { useEffect, useRef, useState } from 'react'
import ChatArea from './ChatArea'
import MessageComposer from './MessageComposer'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

function ChatDashboard({ user, onLogout }) {
  const [conversations, setConversations] = useState([])
  const [activeConversationId, setActiveConversationId] = useState(null)
  const [input, setInput] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const messagesEndRef = useRef(null)

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  )

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeConversation?.messages])

  function startNewChat() {
    setActiveConversationId(null)
    setInput('')
    setSidebarOpen(false)
  }

  function selectConversation(id) {
    setActiveConversationId(id)
    setSidebarOpen(false)
  }

  function sendMessage(event) {
    event.preventDefault()
    const message = input.trim()
    if (!message) return

    const assistantMessage = {
      id: `${Date.now()}-assistant`,
      role: 'assistant',
      content: "Thanks for your message! I'm a simple demo assistant, so I can't generate an AI response just yet.",
    }

    if (activeConversationId) {
      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === activeConversationId
            ? {
                ...conversation,
                messages: [
                  ...conversation.messages,
                  { id: `${Date.now()}-user`, role: 'user', content: message },
                  assistantMessage,
                ],
              }
            : conversation,
        ),
      )
    } else {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setConversations((current) => [
        {
          id,
          title: message.length > 36 ? `${message.slice(0, 36)}…` : message,
          messages: [
            { id: `${Date.now()}-user`, role: 'user', content: message },
            assistantMessage,
          ],
        },
        ...current,
      ])
      setActiveConversationId(id)
    }

    setInput('')
  }

  function handleInputKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      event.currentTarget.form.requestSubmit()
    }
  }

  return (
    <div className="app-shell">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        isOpen={sidebarOpen}
        user={user}
        onClose={() => setSidebarOpen(false)}
        onNewChat={startNewChat}
        onSelectConversation={selectConversation}
        onLogout={onLogout}
      />
      <main className="main-panel">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
        <ChatArea
          conversation={activeConversation}
          messagesEndRef={messagesEndRef}
          onSuggestionClick={setInput}
        />
        <MessageComposer
          input={input}
          onInputChange={(event) => setInput(event.target.value)}
          onInputKeyDown={handleInputKeyDown}
          onSubmit={sendMessage}
        />
      </main>
    </div>
  )
}

export default ChatDashboard
