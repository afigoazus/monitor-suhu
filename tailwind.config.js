/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    // Pastikan path ini sesuai dengan struktur folder proyek Anda
  ],
  theme: {
    extend: {
      // Di sini tempat Anda menambahkan kustomisasi
    },
  },
  plugins: [],
}