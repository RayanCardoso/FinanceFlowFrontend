interface SubmitButtonProps {
  label: string
  submittingLabel: string
  isSubmitting: boolean
}

export function SubmitButton({ label, submittingLabel, isSubmitting }: SubmitButtonProps) {
  return (
    <button className="button button--primary" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
      {isSubmitting ? submittingLabel : label}
    </button>
  )
}
