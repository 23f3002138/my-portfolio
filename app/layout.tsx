import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Yaswanth Vaddi | Data Science & Software Portfolio',
  description:
    'Portfolio of Yaswanth Vaddi, BSc Programming and Data Science graduate (IIT Madras) and B.Tech Mechanical Engineering student (JNTU Hyderabad): motion-tracking rehab games, Flask and Vue web apps, machine learning and business analytics.',
  authors: [{ name: 'Yaswanth Vaddi' }],
  openGraph: {
    title: 'Yaswanth Vaddi | Portfolio',
    description: 'Computer vision, full-stack web apps, machine learning and data analytics.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8fb' },
    { media: '(prefers-color-scheme: dark)', color: '#07090e' },
  ],
};

// Runs before paint so the saved or system theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased min-h-screen selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
