/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cursed-bg': '#020203',
                'cursed-panel': '#0A0A0B',
                'cursed-red': '#FF0033',
                'cursed-accent': '#2a0a0f',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 3s infinite',
            },
        },
    },
    plugins: [],
}
