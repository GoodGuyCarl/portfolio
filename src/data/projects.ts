import { asset } from '@/lib/utils'

export interface Project {
	key: string
	badge?: string
	title: string
	tagline: string
	img?: string
	desc: string
	role?: string
	highlights?: string[]
	stack?: string[]
	gallery?: Array<{ src: string; alt: string }>
	/** Crop bias for the case study banner. Defaults to center. */
	imgPosition?: 'top' | 'center'
	live?: string
	repo?: string
	/** Kept here so the stats strip cannot quote a different number. */
	monthlyVisitors?: number
	/** Set when the live demo sits behind a store password. */
	livePassword?: string
}

/** Stated once: the stats strip and the case study both quote this. */
const cinephileVisitors = 140

export const projects: Project[] = [
	{
		key: 'cinephile',
		badge: 'Side project · Live',
		title: 'Cinephile',
		tagline: 'A home-grown streaming site for movie and series lovers.',
		img: asset('cinephile.jpg'),
		desc: 'Cinephile is my hobby project: a movie and series streaming site built with Vue and deployed on Vercel. It started as a way to practice component architecture and API integration end-to-end and it now welcomes real visitors every month.',
		role: 'Solo developer & maintainer',
		highlights: [
			`${cinephileVisitors}+ monthly visitors over the last 30 days (Vercel)`,
			'Designed, built and deployed entirely solo',
			'Hands-on practice across Vue, APIs and deployment',
		],
		stack: ['Vue', 'Vercel'],
		live: 'https://cinephile.tech',
		monthlyVisitors: cinephileVisitors,
	},
	{
		key: 'verdant',
		badge: 'Shopify Theme',
		title: 'Verdant',
		tagline: 'A Shopify theme for a premium quality storefront.',
		img: asset('verdant.jpg'),
		desc: 'Verdant is a Shopify theme made in a span of 3 days learning from scratch on how to quickly develop a Shopify theme. From learning Liquid basics to deploying it in my dev store (I also had to learn to create a dev store). This was a take-home task for a job application that I did not pass.',
		role: 'Solo developer',
		stack: ['Liquid', 'Shopify'],
		live: 'https://verdant-il4rhgv0.myshopify.com/',
		repo: 'https://github.com/GoodGuyCarl/verdant',
		livePassword: '123123',
	},
	{
		key: 'little-lodge',
		badge: 'Full-stack · Live',
		title: 'Little Lodge',
		tagline: 'A restaurant ordering system with QR payments and a staff back office.',
		img: asset('little-lodge-home.jpg'),
		desc: 'Little Lodge is a restaurant ordering app built with Vue 3, Hono, and Cloudflare Workers. Customers browse the menu, build a bag, check out for pickup or delivery, and pay by QR transfer with a receipt upload. Staff get a kitchen board, a sales overview, restaurant settings, and role-based accounts, while a superadmin manages the team. Everything lives in D1, with HttpOnly sessions, rate limits, Turnstile on checkout and receipt uploads, and 147 tests.',
		role: 'Solo developer',
		highlights: [
			'Guest menu, bag, pickup or delivery checkout, and order tracking',
			'QR payment receipts with staff verification before the kitchen starts',
			'Kitchen board, sales overview, settings, and superadmin-only user management',
			'Cloudflare Workers and D1 with 147 tests and Turnstile on checkout and receipt uploads',
		],
		stack: ['Vue 3', 'TypeScript', 'Cloudflare Workers', 'D1', 'Hono'],
		imgPosition: 'top',
		live: 'https://little-lodge.goodguycarl.workers.dev/',
		repo: 'https://github.com/GoodGuyCarl/little-lodge',
		gallery: [
			{ src: asset('little-lodge-cart.jpg'), alt: 'Little Lodge bag drawer with a Loaded Bowl and checkout button' },
			{ src: asset('little-lodge-checkout.jpg'), alt: 'Little Lodge checkout with pickup, delivery, QR payment, and receipt upload' },
		],
	},
]
