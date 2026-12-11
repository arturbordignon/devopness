import { Fragment, useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Button, iconLoader, NavigationLink } from '@devopness/ui-react'
import type { Icon } from '@devopness/ui-react'
import { BannerShell } from 'src/components/Banners/BannerShell'
import { formatTimestamp } from 'src/utils/timeFormatters'

import {
  Actions,
  ContentRoot,
  Description,
  Detail,
  Details,
  Footer,
  IconTile,
  TechnicalDetails,
  Title,
  TruncatedLink,
} from './styled'

type BannerAction =
  | {
      label: string
      onClick: () => void
      loading?: boolean
    }
  | {
      label: string
      href: string
    }

type StatusBannerTechnicalDetails = {
  errorMessage?: string
  timestamp: Date
}

type StatusBannerProps = {
  tone: 'info' | 'error'
  icon: Icon
  title: string
  description?: ReactNode
  details?: ReadonlyArray<readonly [label: string, value: string]>
  detail?: string
  technicalDetails?: StatusBannerTechnicalDetails
  primaryAction: BannerAction
  secondaryAction?: BannerAction
  footer?: ReactNode
  children?: ReactNode
  shellStyle?: {
    outerStyle?: CSSProperties
    cardStyle?: CSSProperties
    contentStyle?: CSSProperties
  }
}

const ICON_SIZE = 28

function isHrefAction(
  action: BannerAction
): action is { label: string; href: string } {
  return 'href' in action
}

function renderActionButton(
  action: BannerAction,
  variant: 'primary' | 'secondary',
  isBusy: boolean
) {
  if (isHrefAction(action)) {
    return (
      <NavigationLink
        to={action.href}
        hideUnderline
        hideUnderlineOnHover
      >
        <Button
          buttonType={variant === 'secondary' ? 'outlinedSecondary' : undefined}
          style={variant === 'secondary' ? { borderWidth: '1px' } : undefined}
          type="button"
        >
          {action.label}
        </Button>
      </NavigationLink>
    )
  }

  if (variant === 'secondary') {
    return (
      <Button
        buttonType="outlinedSecondary"
        disabled={isBusy}
        onClick={action.onClick}
        style={{ borderWidth: '1px' }}
        type="button"
      >
        {action.label}
      </Button>
    )
  }

  return (
    <Button
      aria-disabled={isBusy || undefined}
      loading={action.loading}
      onClick={isBusy ? undefined : action.onClick}
      type="button"
    >
      {action.label}
    </Button>
  )
}

/**
 * Renders a full-page banner state inside BannerShell: title, optional body,
 * actions, and optional collapsible technical details. The title receives focus
 * when it changes; error tones use role="alert" and informational tones use
 * role="status".
 */
function StatusBanner({
  tone,
  icon,
  title,
  description,
  details,
  detail,
  technicalDetails,
  primaryAction,
  secondaryAction,
  footer,
  children,
  shellStyle,
}: StatusBannerProps): ReactNode {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [title])

  const isBusy = !isHrefAction(primaryAction) && primaryAction.loading === true

  return (
    <BannerShell {...shellStyle}>
      <ContentRoot
        role={tone === 'error' ? 'alert' : 'status'}
        aria-busy={isBusy || undefined}
      >
        <IconTile
          $tone={tone}
          aria-hidden="true"
        >
          {iconLoader(icon, ICON_SIZE)}
        </IconTile>
        <Title
          ref={titleRef}
          tabIndex={-1}
        >
          {title}
        </Title>
        {description && <Description>{description}</Description>}
        {children}
        {details && (
          <Details>
            {details.map(([label, value]) => (
              <Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </Details>
        )}
        {detail && <Detail>Details: {detail}</Detail>}
        {technicalDetails && (
          <TechnicalDetails>
            <summary>Technical details</summary>
            {technicalDetails.errorMessage ? (
              <pre>
                <code>{technicalDetails.errorMessage}</code>
              </pre>
            ) : null}
            <ul>
              <li>
                URL:{' '}
                <TruncatedLink to={window.location.href}>
                  {window.location.href}
                </TruncatedLink>
              </li>
              <li>
                Date and time: {formatTimestamp(technicalDetails.timestamp)}
              </li>
            </ul>
          </TechnicalDetails>
        )}
        <Actions>
          {secondaryAction &&
            renderActionButton(secondaryAction, 'secondary', isBusy)}
          {renderActionButton(primaryAction, 'primary', isBusy)}
        </Actions>
        {footer && <Footer>{footer}</Footer>}
      </ContentRoot>
    </BannerShell>
  )
}

export { StatusBanner }
export type { BannerAction, StatusBannerProps, StatusBannerTechnicalDetails }
