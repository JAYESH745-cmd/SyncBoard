// import logo from "../assets/Logo.jpeg";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import dropdown_icon from "../assets/dropdown_icon.svg"
import profile from "../assets/images.webp"

const Navbar = () => {
  const navigate = useNavigate();
  const [utoken,setToken]=useState(true);

  return (
    <header className="w-full py-2 border-b border-b-gray-400 ">
  <div className="h-14 px-6 grid grid-cols-3 items-center">

    {/* LEFT: Logo */}
    <div onClick={()=>{navigate("/board")}} className="flex items-center cursor-pointer">
      <span className="text-4xl font-kalam font-semibold tracking-wide text-slate-800">
        Sync<span className="font-rock text-3xl text-indigo-600">Board</span>
      </span>
    </div>

    {/* CENTER: Navigation */}
    <nav className="flex justify-center gap-6 font-bold text-3xl">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          isActive
            ? "text-indigo-800 font-caveat border-b-2 border-indigo-600"
            : "text-slate-600 font-caveat hover:text-slate-900"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/board"
        className={({ isActive }) =>
          isActive
            ? "text-indigo-600 font-caveat border-b-2 border-indigo-600"
            : "text-slate-600 font-caveat hover:text-slate-900"
        }
      >
        Board
      </NavLink>
    </nav>

    {/* RIGHT: empty for now (future Login / Profile) */}
    <div className="flex item-center justify-end gap-4">
            {utoken? <div className='flex items-center gap-2 cursor-pointer group relative'>
                <img className="w-8 rounded-full" src={profile} alt="" />
                <img className='w-2.5' src={dropdown_icon} alt="" />
                <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block '>
                  <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                    <p className='hover:text-black cursor-pointer' onClick={()=>{navigate("/my-profile")}}>My Profile</p>
                    <p className='hover:text-black cursor-pointer' onClick={()=>{navigate("/my-boards")}}>My Boards</p>
                    <p className='hover:text-black cursor-pointer' onClick={()=>{localStorage.removeItem("utoken");setToken('')}}>Logout</p>
                  </div>
                </div>
            </div>: 
            <button onClick={()=>{navigate("/login")}} className='bg-indigo-500 text-white px-8 py-3 rounded-full font-light hidden md:block cursor-pointer'>LOGIN</button>
            }
        </div>
    <div />
  </div>
</header>
  );
};

export default Navbar;
