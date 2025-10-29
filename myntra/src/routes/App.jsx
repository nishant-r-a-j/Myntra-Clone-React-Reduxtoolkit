import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"
import Header from "../components/Header"
import Homeitem from "../components/Homeitem"
import Fetchitem from "../components/Fetchitems"
import { useSelector } from "react-redux"
import Loadingspinner from "../components/Loadingspinner"

function App() {
  const fetchstatus= useSelector(store=>store.fetchstatus);
  return (
    <>
    <Header/>
    <Fetchitem/>
    {fetchstatus.currentlyfetching?<Loadingspinner/>:  <Outlet/>}
 
    <Footer/>
    </>
  )
}

export default App
