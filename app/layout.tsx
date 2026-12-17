import type { Metadata } from 'next';
import { SiteAnnouncement } from './account';
import './domain.css';
export const metadata: Metadata = {title: "laseroptsim", icons: {icon: "/laseroptsim.png"}};
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body><SiteAnnouncement />{children}</body></html>;
}
