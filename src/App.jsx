
import './App.css'

import Header from './Frontend/components/Header/index.jsx'
import Footer from './Frontend/components/Footer.jsx'
import { Outlet } from 'react-router-dom'

function App() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default App
