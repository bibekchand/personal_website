import { Outlet } from 'react-router'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import FooterColophon from './FooterColophon'
import Header from './Header'

export default function AppLayout() {
  useSmoothScroll()

  return (
    <div className="lokta-grain min-h-svh flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <FooterColophon />
    </div>
  )
}
