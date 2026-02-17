import { useState } from "react"
import { Outlet, useLocation } from "react-router-dom"
import Footer from "./components/Footer"
import HeaderPreLogin from "./components/HeaderPreLogin"
import LoginModal from "./components/LoginModal"
import SignupModal from "./components/SignupModal"

function App() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [signupModalOpen, setSignupModalOpen] = useState(false)

  const openLogin = () => {
    setSignupModalOpen(false)
    setLoginModalOpen(true)
  }
  const openSignup = () => {
    setLoginModalOpen(false)
    setSignupModalOpen(true)
  }

  return (
    <div>
      <HeaderPreLogin
        transparent={isHome}
        userName="Mohit"
        onOpenLogin={openLogin}
        onOpenSignup={openSignup}
      />
      <Outlet />
      <Footer />
      <LoginModal
        key={loginModalOpen}
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onOpenSignup={openSignup}
      />
      <SignupModal
        open={signupModalOpen}
        onClose={() => setSignupModalOpen(false)}
        onOpenLogin={openLogin}
      />
    </div>
  )
}

export default App