import { post } from './api'

export const sendContactForm = contacts =>
	post('/email/sendContacts', contacts, true)
