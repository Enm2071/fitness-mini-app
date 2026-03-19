import { createBrowserRouter } from 'react-router-dom'
import {
  MemberCreatePage,
  MemberDetailsPage,
  MembersPage,
} from '../pages'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MembersPage />,
  },
  {
    path: '/members',
    element: <MembersPage />,
  },
  {
    path: '/members/new',
    element: <MemberCreatePage />,
  },
  {
    path: '/members/:memberId',
    element: <MemberDetailsPage />,
  },
])
