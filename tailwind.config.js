import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class', // Penting untuk mode gelap/terang
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
            },
            // --- INI BAGIAN YANG HILANG DI SCREENSHOT KAMU ---
            colors: {
                brand: {
                    50: '#f0f4ff', // Crisp light blue
                    100: '#e0eaff',
                    200: '#c7d9fe',
                    300: '#a3c2fe',
                    400: '#7a9ffc',
                    500: '#4f75f6', // Bright modern blue
                    600: '#2563eb', // Royal Blue (Primary Action)
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#0f172a', // Deep Slate/Navy for Sidebar (Professional)
                    950: '#020617',
                },
                dark: {
                    bg: '#0f172a',
                    surface: '#1e293b',
                    border: '#334155',
                }
            }
            // --------------------------------------------------
        },
    },

    plugins: [forms],
};