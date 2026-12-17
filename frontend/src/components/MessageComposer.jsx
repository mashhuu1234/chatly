import Icon from './Icon'

function MessageComposer({ input, onInputChange, onInputKeyDown, onSubmit }) {
  return (
    <div className="composer-wrap">
      <form className="composer" onSubmit={onSubmit}>
        <textarea
          aria-label="Message Chatly"
          placeholder="Message Chatly"
          rows="1"
          value={input}
          onChange={onInputChange}
          onKeyDown={onInputKeyDown}
        />
        <div className="composer-actions">
          <span className="composer-hint">Simple chat demo</span>
          <button
            className="send-button"
            type="submit"
            disabled={!input.trim()}
            aria-label="Send message"
          >
            <Icon name="send" size={18} />
          </button>
        </div>
      </form>
    </div>
  )
}

export default MessageComposer
