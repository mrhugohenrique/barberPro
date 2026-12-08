/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{html,ts}'],
	theme: {
		extend: {
			colors: {
				barber: {
					deep: '#12110f',
					bg: '#161513',
					card: '#1c1a18',
					raised: '#262421',
					text: '#efe9de',
					secondary: '#aaa398',
					muted: '#8a847a'
				},
				secondary: '#f59e0b',
				hoverOrange: '#d97706',
				textColor: '#efe9de',
				effectsColor: '#f59e0b'
			},
			backgroundImage: {
				backgroundImage: "url('../src/assets/bg-image.jpg')"
			},
			fontFamily: {
				sans: ['DM Sans', 'system-ui', 'sans-serif'],
				body: ['DM Sans', 'system-ui', 'sans-serif'],
				mono: ['IBM Plex Mono', 'ui-monospace', 'monospace']
			},
			transitionTimingFunction: {
				barber: 'cubic-bezier(0.22, 1, 0.36, 1)'
			}
		}
	},
	plugins: []
};
