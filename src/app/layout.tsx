import './globals.css';
import type { Metadata } from 'next';
import { I18nProvider } from './providers';

export const metadata: Metadata = {
  title: '留学咨询服务',
  description: '专业的留学咨询服务网站',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <I18nProvider lng="zh">
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}