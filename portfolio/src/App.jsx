import { BrowserRouter,Routes,Route } from "react-router-dom"
import PortfolioHome from "./pages/Home"
function App() {
 

  return (
    
      <>
      <BrowserRouter>

      <Routes>

        <Route path="/" element={<PortfolioHome/>}/>
      </Routes>
      
      </BrowserRouter>
      </>
  )
}

export default App
