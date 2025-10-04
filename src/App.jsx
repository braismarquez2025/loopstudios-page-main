import { Creations } from "./Creations"
import { Header } from "./Header"
import { VRComponent } from "./VRComponent"
import { Footer } from "./Footer"
import "./assets/sass/style.scss"
import { MenuComponent } from "./MenuComponent"

function App() {

  return (
    <>
    <MenuComponent />
    <Header />
    <VRComponent />
    <Creations />
    <Footer />
    </>
  )
}

export default App
