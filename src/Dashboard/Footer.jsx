
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <div className=' flex w-full justify-between  mb-20'>
        <div className='w-1/2 h-full'>
               <h2 className='text-lg font-mono'> <span className='text-[#61C9B2]'>Mind</span> Over Fear</h2>

        <p className='text-2xl font-bold py-5'> <span className='block'>Your <span className='text-[#61C9B2]'> journey</span> from</span> fear to freedom <span className='text-[#61C9B2]'>starts here</span>.</p>
        </div>
        <div className='w-1/2 flex h-full'>
        <div className="w-[40%]">
            <h2 className="font-medium">Contact</h2>
        <address className="pt-2 text-sm opacity-70"> <FaLocationDot className="inline" /> Gurgaon, Haryana</address>
        <p className="pt-2 text-sm opacity-70"> <FaPhoneAlt className="inline" /> +91 7357888143</p>
    <p className="pt-2 text-sm opacity-70"> <MdEmail className="inline"/> dharam892001@gmail.com</p>
        
        </div>
        <div className="w-[60%] flex justify-around px-4">
             <div>
                <h2 className="font-medium">Pages</h2>
      <div className="flex flex-col "> 
      <NavLink className='pt-2  text-sm opacity-70' href="">Home</NavLink>
            <NavLink className='pt-2 text-sm opacity-70' href="">Services</NavLink>
            <NavLink className='pt-2 text-sm opacity-70' href="">About</NavLink>
            <NavLink className='pt-2 text-sm opacity-70' href="">Contact</NavLink></div>

             </div>
             <div><h2 className="font-medium">Agreements</h2>
      <div className="flex flex-col "> 
      <NavLink className='pt-2  text-sm opacity-70' href="">Term of Use</NavLink>
            <NavLink className='pt-2 text-sm opacity-70' href="">Privacy Policy</NavLink>
            </div>
</div>
        </div>

        </div>
    </div>
  )
}

export default Footer