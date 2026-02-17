import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import ExploreCity from '../pages/ExploreCity'
import App from '../App'
import LoginModal from '../components/LoginModal'
import SignupModal from '../components/SignupModal'

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<HomePage />} />
      <Route path="explore" element={<ExploreCity />} />
      <Route path="login" element={<LoginModal open={true} onClose={() => {}} onOpenSignup={() => {}} />} />
      <Route path="signup" element={<SignupModal open={true} onClose={() => {}} onOpenLogin={() => {}} />} />
    </Route>
  )
)

export default router