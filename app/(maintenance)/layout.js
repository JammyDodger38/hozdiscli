'use client'
export default function MaintenanceLayout({ children }) {
	return (
		<main>
			<div className='antialiased min-h-screen'>{children}</div>
		</main>
	)
}
