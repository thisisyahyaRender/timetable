// /** @type {import('tailwindcss').Config} */
// module.exports = {
//    darkMode: 'class',
//     theme: {
//     extend: {
//       colors: {
//         base: {
//           DEFAULT: '#F0F2F9',
//           dark: '#181A1E',
//         },
//         secondary: {
//           DEFAULT: '#FFFFFF',
//           dark: '#1E1E23',
//         },
//         tertiary: {
//           DEFAULT: '#6B46C1', // Purple
//           dark: '#8B5CF6', // Softer purple for dark mode
//         },
//         accent: {
//           purple: '#9333EA',
//           blue: '#3B82F6',
//         },
//       },
//     },
//   },
//   content: ["./src/**/*.{js,jsx,ts,tsx}",],
//   theme: {
//     extend: {
//       width: {
//         120: '30rem',
//         160: '40rem',
//       },
//         fontFamily: {
//           poppins: ['Poppins', 'sans-serif'],
//           oxanium: ['Oxanium', 'sans-serif'],
//             michroma: ['Michroma', 'sans-serif'],
//         },
//           backgroundImage: {
//         'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
//       },
//     },
//   },
//   plugins: [require('@tailwindcss/typography'),
// ],
// }


/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#F0F2F9',
          dark: '#181A1E',
        },
        secondary: {
          DEFAULT: '#FFFFFF',
          dark: '#000',
        },
        tertiary: {
          DEFAULT: '#6B46C1', // Purple
          dark: '#6B21A8',    // daket purple for dark mode
        },
        accent: {
          purple: '#9333EA',
          blue: '#3B82F6',
          dark:'#C4B5FD'
        },
         animation: {
        bounce: 'bounce 1s infinite',
      },
      },
      width: {
        120: '30rem',
        160: '40rem',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        oxanium: ['Oxanium', 'sans-serif'],
        michroma: ['Michroma', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

