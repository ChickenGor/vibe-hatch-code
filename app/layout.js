import './globals.css';

export const metadata = {
  title: 'Vibe Hatch Code — AI Product Team Workspace',
  description: 'Stress-test product and technical decisions with an AI team, then create an actionable build plan.',
  // Tell the browser to use our hatching egg emoji as the official website favicon!
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐣</text></svg>",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={{ '--font-jakarta': 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
