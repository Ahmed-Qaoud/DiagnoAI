/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                hospital: {
                    50: '#ebf1f9',
                    100: '#ccd9eb',
                    200: '#99b3d7',
                    300: '#668cc3',
                    400: '#3366af',
                    500: '#0A2342', // Premium Midnight Navy
                    600: '#081c35',
                    700: '#061528',
                    800: '#040e1a',
                    900: '#02070d',
                    950: '#010306',
                },
                success: {
                    500: '#10b981',
                },
                danger: {
                    500: '#ef4444',
                },
                navy: {
                    800: '#040e1a',
                    900: '#02070d',
                    950: '#040a16', // Medical Dark Background
                },
                slate: {
                    50: '#f8fafc', // Medical Light Background (Clean Slate)
                }
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
}
