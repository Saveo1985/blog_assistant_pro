/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    primary: '#B7EF02', // 2H Brand Green
                    dark: '#101010',    // Sidebar/Header
                    light: '#F0F0F3',   // Main Content
                    surface: '#FFFFFF'  // Cards
                }
            },
            fontFamily: {
                serif: ['Federo', 'serif'],  // Headings
                sans: ['Barlow', 'sans-serif'], // Body
            }
        },
    },
    plugins: [],
}
