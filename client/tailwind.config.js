/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
		  colors: {
			  orange: 'var(--orange)',
			  hoverOrange:'var(--hoverOrange)',
  			background: 'hsl(from var(--background) h s l)',
  			foreground: 'hsl(from var(--foreground) h s l)',
  			card: {
  				DEFAULT: 'hsl(from var(--card) h s l)',
  				foreground: 'hsl(from var(--card-foreground) h s l)',
  			},
  			popover: {
  				DEFAULT: 'hsl(from var(--popover) h s l)',
  				foreground: 'hsl(from var(--popover-foreground) h s l)',
  			},
  			primary: {
  				DEFAULT: 'hsl(from var(--primary) h s l)',
  				foreground: 'hsl(from var(--primary-foreground) h s l)',
  			},
  			secondary: {
  				DEFAULT: 'hsl(from var(--secondary) h s l)',
  				foreground: 'hsl(from var(--secondary-foreground) h s l)',
  			},
  			muted: {
  				DEFAULT: 'hsl(from var(--muted) h s l)',
  				foreground: 'hsl(from var(--muted-foreground) h s l)',
  			},
  			accent: {
  				DEFAULT: 'hsl(from var(--accent) h s l)',
  				foreground: 'hsl(from var(--accent-foreground) h s l)',
  			},
  			destructive: 'hsl(from var(--destructive) h s l)',
  			border: 'hsl(from var(--border) h s l)',
  			input: 'hsl(from var(--input) h s l)',
  			ring: 'hsl(from var(--ring) h s l)',
  			chart: {
  				'1': 'hsl(from var(--chart-1) h s l)',
  				'2': 'hsl(from var(--chart-2) h s l)',
  				'3': 'hsl(from var(--chart-3) h s l)',
  				'4': 'hsl(from var(--chart-4) h s l)',
  				'5': 'hsl(from var(--chart-5) h s l)',
  			},
  			sidebar: {
  				DEFAULT: 'hsl(from var(--sidebar) h s l)',
  				foreground: 'hsl(from var(--sidebar-foreground) h s l)',
  				primary: 'hsl(from var(--sidebar-primary) h s l)',
  				'primary-foreground': 'hsl(from var(--sidebar-primary-foreground) h s l)',
  				accent: 'hsl(from var(--sidebar-accent) h s l)',
  				'accent-foreground': 'hsl(from var(--sidebar-accent-foreground) h s l)',
  				border: 'hsl(from var(--sidebar-border) h s l)',
  				ring: 'hsl(from var(--sidebar-ring) h s l)',
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}