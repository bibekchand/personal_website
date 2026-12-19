import { renderToString } from 'react-dom/server'
import { Route, Routes, StaticRouter } from 'react-router'
import AppLayout from './components/AppLayout'
import HomePage from './pages/HomePage'

export function render(url = '/') {
  return renderToString(
    <StaticRouter location={url}>
      <Routes>
        <Route path="/" Component={AppLayout}>
          <Route index Component={HomePage} />
        </Route>
      </Routes>
    </StaticRouter>,
  )
}
