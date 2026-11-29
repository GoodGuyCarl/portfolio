declare global {
	interface Window {
		dataLayer?: object[]
	}
}

// The recipient tag from the link we send, e.g. ?utm_source=acme-corp. Read per call: the query survives hash changes and reloads.
export function sourceFrom(search: string) {
	return new URLSearchParams(search).get('utm_source')?.slice(0, 100) || undefined
}

// Google Tag Manager (GTM-5T5L83ZF in index.html) turns these pushes into GA4 events.
export function track(event: string, params: Record<string, string> = {}) {
	window.dataLayer ??= []
	window.dataLayer.push({ event, source: sourceFrom(location.search) ?? '(none)', ...params })
}
