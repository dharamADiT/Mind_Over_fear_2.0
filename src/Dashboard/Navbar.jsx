import React from 'react'
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { NavLink } from 'react-router-dom';


const Navbar = () => {
  return (
    <div className='flex py-5 items-center text-center justify-between'>
        <h2 className='text-lg'> <span className='text-[#61C9B2]'>Mind</span> Over Fear</h2>
        <div className='flex gap-8 text-sm '>
            <NavLink href="">Home</NavLink>
            <NavLink href="">Services</NavLink>
            <NavLink href="">About</NavLink>
            <NavLink href="">Contact</NavLink>

        </div>
        <button  className='text-lg  bg-[#b7ece0] px-3 py-1 rounded-2xl cursor-pointer active:scale-95' > <FaArrowRightFromBracket />
 </button>
    </div>
  )
}

export default Navbar