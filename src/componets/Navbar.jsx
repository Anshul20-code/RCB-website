import React from 'react'
import { FaCrown  } from "react-icons/fa";

function Navbar() {
  return (
  <nav className='bg-red-700 text-white px-6 py-10 justify-between flex '>
            
          {/* <div className="flex items-center gap-3"> */}
        <img
          src="https://1000logos.net/wp-content/uploads/2024/03/Royal-Challengers-Bengaluru-Logo-768x432.jpg"
          alt="RCB Logo"
          className="w-32 h-12 object-contain "
        />
   
      {/* </div> */}
<ul className='flex gap-6 text-white'>
  <li className='hover:text-yellow-900 cursor-pointer text-2xl'>
    <a href="#home">Home</a>
  </li>

  <li className='hover:text-yellow-900 cursor-pointer text-2xl'>
    <a href="#about">About</a>
  </li>

  <li className='hover:text-yellow-900 cursor-pointer text-2xl'>
    <a href="#team">Team</a>
  </li> 

    <li className='hover:text-yellow-900 cursor-pointer text-2xl'>
    <a href="#coach">Coach</a>
  </li>

  <li className='hover:text-yellow-900 cursor-pointer text-2xl'>
    <a href="#Iconic Players">Iconic Players</a>
  </li>



  <li className='hover:text-yellow-900 cursor-pointer text-2xl'>
    <a href="#footer">Footer</a>
  </li>
</ul>
  </nav> 
  )}

export default Navbar