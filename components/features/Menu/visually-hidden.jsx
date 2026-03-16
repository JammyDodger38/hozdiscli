import * as React from 'react'

const VisuallyHidden = React.forwardRef(({ className, ...props }, ref) => (
	<span
		className='absolute border-0 h-px w-px overflow-hidden whitespace-nowrap p-0 m-[-1px]'
		style={{ clip: 'rect(0, 0, 0, 0)' }}
		ref={ref}
		{...props}
	/>
))
VisuallyHidden.displayName = 'VisuallyHidden'

export { VisuallyHidden }
