import { BrowserRouter, Route, Routes } from "react-router-dom"
import EditUser from "./components/EditUser"
import Navbar from "./components/Navbar"

import './App.css'
import CreateUser from "./components/CreateUser"
import UserList from "./components/UserList"
function App() {
  

  return (
    <>
  <div>


    <BrowserRouter>
    <Navbar/>
    <Routes>
      
      <Route path='/' element= {<CreateUser/> } />
      <Route path='/UserList' element= { <UserList/>}   />
      <Route path= '/edit/:id' element ={<EditUser/>}/>

    </Routes>
    </BrowserRouter>
  
  </div>
       
    </>
  )
}

export default App
