import { useEffect, useState } from 'react'

export const useDebounce = (value: string, delay: number) => {
  const [result, setResult] = useState('')

  useEffect(() => {
    const timeOut = setTimeout(() => {
      setResult(value)
    }, delay)
    return () => clearTimeout(timeOut)
  }, [delay, value])
  return result
}
