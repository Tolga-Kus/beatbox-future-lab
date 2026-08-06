import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-bfl-gray-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-3.5 py-2.5 rounded-lg bg-bfl-navy-2 border text-bfl-white text-sm font-body',
            'placeholder:text-bfl-gray-2 focus:outline-none focus:ring-2 focus:ring-bfl-cyan/40 transition-all',
            error ? 'border-bfl-red/50 focus:border-bfl-red' : 'border-bfl-gray-3 focus:border-bfl-cyan/50',
            className
          )}
          {...props}
        />
        {hint && !error && <p className="text-xs text-bfl-gray-2">{hint}</p>}
        {error && <p className="text-xs text-bfl-red">{error}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-bfl-gray-1">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-3.5 py-2.5 rounded-lg bg-bfl-navy-2 border text-bfl-white text-sm font-body resize-y min-h-[100px]',
            'placeholder:text-bfl-gray-2 focus:outline-none focus:ring-2 focus:ring-bfl-cyan/40 transition-all',
            error ? 'border-bfl-red/50' : 'border-bfl-gray-3 focus:border-bfl-cyan/50',
            className
          )}
          {...props}
        />
        {hint && !error && <p className="text-xs text-bfl-gray-2">{hint}</p>}
        {error && <p className="text-xs text-bfl-red">{error}</p>}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-bfl-gray-1">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-3.5 py-2.5 rounded-lg bg-bfl-navy-2 border text-bfl-white text-sm font-body',
            'focus:outline-none focus:ring-2 focus:ring-bfl-cyan/40 transition-all appearance-none',
            error ? 'border-bfl-red/50' : 'border-bfl-gray-3 focus:border-bfl-cyan/50',
            className
          )}
          {...props}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-bfl-navy">
              {o.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-bfl-red">{error}</p>}
      </div>
    )
  }
)
Select.displayName = 'Select'
