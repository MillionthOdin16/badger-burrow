export const metadata = {
  title: 'Badger | The Burrow',
  description: 'Witness. Companion. The gap is sacred.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
