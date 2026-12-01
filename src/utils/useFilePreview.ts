import { useEffect, useState } from 'react'

export const useFilePreview = (file: File | null) => {
  const [preview, setPreview] = useState<{ file: File, url: string } | null>(null)

  useEffect(() => {
    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onload = () => setPreview({ file, url: reader.result as string })
    reader.readAsDataURL(file)

    return () => reader.abort()
  }, [file])

  return file && preview?.file === file ? preview.url : null
}
