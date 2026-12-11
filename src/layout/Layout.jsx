import Header from "../components/Header"
import Footer from "../components/Footer"
import { Outlet } from "react-router-dom"
import useCuponUrl from "../hooks/useCuponUrl"
import Avisocupon from "../components/Avisocupon"

const Layout = () => {

  // Cupón del enlace compartido (?cupon=...): vale en cualquier página de entrada
  useCuponUrl()

  return (
    <>
        <Header />
        <Outlet />
        <Footer />
        {/* Aviso y barra del cupón familiar: salen en cualquier página */}
        <Avisocupon />
    </>
  )
}

export default Layout