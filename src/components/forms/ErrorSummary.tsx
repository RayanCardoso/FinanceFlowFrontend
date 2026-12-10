/** Mensagens de erro da API (ErrorResponse.errorMessages), lidas por leitores de tela assim que aparecem. */
export function ErrorSummary({ messages }: { messages: string[] }) {
  if (messages.length === 0) return null

  return (
    <div className="error-summary" role="alert">
      {messages.length === 1 ? (
        <p>{messages[0]}</p>
      ) : (
        <ul>
          {messages.map(message => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
