import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '小林数学 - 快乐学数学',
  description: '人教版四年级下学期数学学习平台',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-background min-h-screen">
        {children}
      </body>
    </html>
  )
}
