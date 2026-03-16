import { NextResponse } from 'next/server'

export async function POST(request) {
	// Добавляем CORS заголовки
	const headers = {
		'Access-Control-Allow-Origin': '*',
		'Access-Control-Allow-Methods': 'POST, OPTIONS',
		'Access-Control-Allow-Headers': 'Content-Type',
	}

	// Обрабатываем preflight OPTIONS запрос
	if (request.method === 'OPTIONS') {
		return new NextResponse(null, { status: 200, headers })
	}

	try {
		const { token } = await request.json()

		if (!token) {
			console.log('Error: Token missing')
			return NextResponse.json(
				{ error: 'Token missing' },
				{ status: 400, headers }
			)
		}

		const secretKey = process.env.RECAPTCHA_SECRET_KEY

		if (!secretKey) {
			console.log('Error: Missing secret key on server')
			return NextResponse.json(
				{ error: 'Missing secret key on server' },
				{ status: 500, headers }
			)
		}

		const verifyRes = await fetch(
			'https://www.google.com/recaptcha/api/siteverify',
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
				},
				body: new URLSearchParams({
					secret: secretKey,
					response: token,
				}),
			}
		)

		const data = await verifyRes.json()

		if (!data.success) {
			console.log('reCAPTCHA verification failed:', {
				success: data.success,
				score: data.score,
				errorCodes: data['error-codes'],
				challengeTs: data['challenge_ts'],
				hostname: data.hostname,
			})

			// Более детальная обработка ошибок
			let errorMessage = 'Failed reCAPTCHA verification'
			if (data['error-codes'] && data['error-codes'].length > 0) {
				errorMessage += `: ${data['error-codes'].join(', ')}`
			}

			return NextResponse.json(
				{ error: errorMessage, data },
				{ status: 403, headers }
			)
		}

		// Проверяем score только если success = true
		if (data.score < 0.5) {
			console.log('reCAPTCHA score too low:', data.score)
			return NextResponse.json(
				{ error: 'reCAPTCHA score too low', score: data.score, data },
				{ status: 403, headers }
			)
		}

		return NextResponse.json({ success: true }, { headers })
	} catch (error) {
		console.error('Error in reCAPTCHA API:', error)
		return NextResponse.json(
			{ error: 'Internal server error', details: error.message },
			{ status: 500, headers }
		)
	}
}
