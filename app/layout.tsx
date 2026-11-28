import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title:'nutlog — or4acle', description:'A public log of coming. Sessions, edges, streaks, porn, and clips. NSFW.', authors:[{name:'or4acle'}],
  openGraph:{title:'nutlog — or4acle',description:'A public log of coming. Sessions, edges, streaks, porn, and clips. NSFW.',images:['/nutlog/og.png']},
  twitter:{card:'summary_large_image',images:['/nutlog/og.png']}
};

export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><div class="shell"><Nav/><main>{children}</main><Footer/></div></body></html>; }
