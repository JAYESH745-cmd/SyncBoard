import { Route,Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import Board from "./pages/Board"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Myboards from "./pages/Myboards"
import Profile from "./pages/Profile"
import Canvas from "./pages/Canvas"

function App() {


  return (
    <div>
     <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/board" element={<Board/>}/>
      <Route path="/board/:id" element={<Canvas/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/my-boards" element={<Myboards/>}/>
      <Route path="/my-profile" element={<Profile/>}/>
     </Routes>
    </div>
  )
}

export default App
