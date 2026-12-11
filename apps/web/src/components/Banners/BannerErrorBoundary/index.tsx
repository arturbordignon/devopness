import React from 'react'
import type { FallbackProps } from 'react-error-boundary'
import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'

const SUPPORT_URL = import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT

interface BannerErrorBoundaryProps {
  /**
   * Optional runtime error from the boundary.
   *
   * We still render the banner when the error is missing so the page does not
   * fall back to a blank screen.
   */
  error?: Error
}

/**
 * BannerErrorBoundary shows the generic runtime error banner inside BannerShell.
 */
function BannerErrorBoundary({ error }: BannerErrorBoundaryProps) {
  const errorMessage = error?.message.trim()

  return (
    <StatusBanner
      tone="error"
      icon="error"
      title="Something went wrong"
      description="We couldn't complete your request. Reload the page and try again. If it keeps happening, contact support with the details below."
      primaryAction={{
        label: 'Reload page',
        onClick: () => window.location.reload(),
      }}
      secondaryAction={{
        label: 'Contact support',
        href: SUPPORT_URL,
      }}
      technicalDetails={{
        errorMessage,
        timestamp: new Date(),
      }}
    />
  )
}

function BannerErrorBoundaryFallback({ error }: FallbackProps) {
  return (
    <BannerErrorBoundary error={error instanceof Error ? error : undefined} />
  )
}

export { BannerErrorBoundary, BannerErrorBoundaryFallback }
