import * as React from 'react'
import { cn } from '../../lib/utils'

const ListItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => {
    return (
      <li
        ref={ref}
        className={cn(
          'border-border bg-card text-card-foreground flex h-11 w-full items-center justify-between rounded-lg border px-4 text-sm shadow-sm transition-colors',
          className
        )}
        {...props}
      />
    )
  }
)
ListItem.displayName = 'ListItem'

export { ListItem }
