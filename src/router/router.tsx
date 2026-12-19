import { createBrowserRouter } from 'react-router'
import AppLayout from '../components/AppLayout'
import HomePage from '../pages/HomePage'

const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
    ],
  },
])

export default router
