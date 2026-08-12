import {BrowserRouter,Routes,Route, useNavigate} from "react-router-dom"
import { createContext } from "react"
import Comp1 from "./Components/Comp1"

export const firstName=createContext()
export default function App() {

  return(
   <>
    <h1>I'm App</h1>
     <firstName.Provider value="Ahmed">
      <Comp1/>
     </firstName.Provider>
   </>
  )
}


