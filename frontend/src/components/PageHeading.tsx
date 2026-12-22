import { useEffect } from 'react'

const SITE_NAME = 'No Ethical Billionaire'

interface PageHeadingProps {
  children: string
  documentTitle?: string
  visuallyHidden?: boolean
}

export function PageHeading({
  children,
  documentTitle = children,
  visuallyHidden = false,
}: PageHeadingProps) {
  useEffect(() => {
    document.title = `${documentTitle} – ${SITE_NAME}`
  }, [documentTitle])

  return (
    <h1 className={visuallyHidden ? 'sr-only' : 'text-2xl font-bold md:text-3xl'}>{children}</h1>
  )
}
