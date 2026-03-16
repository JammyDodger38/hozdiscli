'use client'

import { useEffect, useRef } from 'react'

export default function RecaptchaLoader() {
	const initTimeoutRef = useRef(null)
	const mountedRef = useRef(true)

	useEffect(() => {
		mountedRef.current = true
		return () => {
			mountedRef.current = false
			if (initTimeoutRef.current) clearTimeout(initTimeoutRef.current)
		}
	}, [])

	useEffect(() => {
		if (typeof window === 'undefined') return
		if (!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY) {
			console.warn('reCAPTCHA site key is not set')
			return
		}

		const executeRecaptcha = () => {
			if (!mountedRef.current || !window.grecaptcha) return
			window.grecaptcha.ready(async () => {
				if (!mountedRef.current) return
				try {
					const token = await window.grecaptcha.execute(
						process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
						{ action: 'page_load' }
					)
					if (!mountedRef.current) return
					const response = await fetch('/next-api/recaptcha', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify({ token }),
					})
					const result = await response.json()
					if (mountedRef.current) console.log('reCAPTCHA verified:', result)
				} catch (error) {
					if (mountedRef.current) console.error('reCAPTCHA execution failed:', error)
				}
			})
		}

		if (window.grecaptcha) {
			executeRecaptcha()
			return
		}

		const script = document.createElement('script')
		script.src = `https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`
		script.async = true
		script.defer = true

		script.onload = () => {
			if (!mountedRef.current) return
			initTimeoutRef.current = setTimeout(() => {
				initTimeoutRef.current = null
				executeRecaptcha()
			}, 100)
		}

		script.onerror = () => {
			console.error('Failed to load reCAPTCHA script')
		}

		document.head.appendChild(script)

		return () => {
			if (initTimeoutRef.current) clearTimeout(initTimeoutRef.current)
		}
	}, [])

	return null
}
