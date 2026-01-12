import React from 'react'
import Navbar from '../components/Navbar'
import bg from '../assets/dot-grid.webp'
import { useNavigate } from 'react-router-dom'
const HomePage = () => {
    const navigate=useNavigate();
  return (
    <div className="min-h-screen w-full bg-cover bg-center relative" style={{ backgroundImage: `url(${bg})` }}>
        <div>
        <header className="w-full border-b bg-white">
              <div className="h-14 px-6 flex items-center justify-between mr-10">
                
            <span className="text-4xl font-kalam font-semibold tracking-wide text-slate-800">
            Sync<span className="font-rock text-3xl text-indigo-600">Board</span>
            </span>
            <button className="px-4 py-1.5 text-2xl font-caveat font-bold  text-indigo-600 
                   border border-indigo-600 rounded-full
                   hover:bg-indigo-50 transition mr-7" onClick={()=>{navigate("/login")}}>Login/SignUp</button>
      </div>
            </header>
        <section className="flex flex-col items-center justify-center text-center mt-52">
        <h1 className="text-8xl font-dancing font-bold text-slate-800 mb-4">
            Think. Draw. Collaborate.
        </h1>

        <p className="text-slate-800 text-3xl font-caveat max-w-xl mb-8">
            SyncBoard is a real-time collaborative whiteboard for teams and ideas.
        </p>

        <button onClick={()=>{navigate("/board")}} className="px-6 py-3 bg-indigo-600 text-white text-3xl font-caveat font-bold rounded-full">
            Create Board
        </button>
        </section>
        </div>
    </div>
   
  
  )
}

export default HomePage
