import { useCallback, useState } from 'react'
import { getErrorMessages } from '../services/http/ApiError'

/** Estado de envio de um formulário: trava o botão e junta as mensagens de erro da API. */
export function useFormSubmission() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  const submit = useCallback(async (action: () => Promise<void>) => {
    setIsSubmitting(true)
    setErrors([])

    try {
      await action()
    } catch (error) {
      setErrors(getErrorMessages(error))
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  return { isSubmitting, errors, setErrors, submit }
}
