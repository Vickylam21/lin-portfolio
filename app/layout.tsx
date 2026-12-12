import type { Metadata } from 'next';
import { Fredoka, Nunito, Caveat, ZCOOL_KuaiLe } from 'next/font/google';
import './globals.css';
const heading = Fredoka({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });
const body = Nunito({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const hand = Caveat({ subsets: ['latin'], variable: '--font-hand', display: 'swap' });
const chinese = ZCOOL_KuaiLe({ weight: '400', subsets: ['latin'], variable: '--font-chinese', display: 'swap' });
export const metadata: Metadata = { title: 'LIN｜文旅投资运营', description: '把在地文化，讲成能走远的故事。文化资源研判、市场与客群洞察、内容策划与方案呈现。' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="zh-CN"><body className={`${heading.variable} ${body.variable} ${hand.variable} ${chinese.variable}`}>{children}</body></html>;
}
