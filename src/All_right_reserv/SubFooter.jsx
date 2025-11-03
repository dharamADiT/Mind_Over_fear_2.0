import React from 'react'
import { FaRegCopyright } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";


const SubFooter = () => {
  return (
    <div className='border-t-1 pt-5 pb-15 flex justify-between items-center opacity-70'>
       
       <p className=''> <FaRegCopyright  className='inline mb-1' /> 2025 All right reserved</p>
       <div className='flex items-center gap-2'>
        <FaFacebookF size={20} /> 
        <FaInstagram className='inline mr-3 cursor-pointer' size={20} />
        <FaLinkedinIn  size={20} />

       </div>
        </div>
  )
}

export default SubFooter