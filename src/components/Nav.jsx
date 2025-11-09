import React, { useState } from 'react'
import logo from '../assets/Logo.png'
import logo1 from '../assets/Logo.png'
import logo2 from '../assets/Logo.png'
// import Btn from './Btn'
import Event from './Event'
import { FaBarsStaggered } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";





const Nav = () => {
  return (
    <>
      <div className='absolute top-0 w-full lg:static '>
        <nav className='flex justify-between items-center container '>
          <div className='mx-auto lg:mx-0'> <img src={logo} alt="" /></div>
          <ul className='text-white hidden lg:flex gap-8 font-mine '>
            <li><a href="#">Welcome</a></li>
            <li><a href="#">Our menu</a></li>
            <li><a href="#">Franchise</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
          <div className=' gap-4 items-center hidden lg:flex'>
            <FaCartArrowDown className='text-white text-3xl' />
            <FaMagnifyingGlass className='text-white text-2xl' />
          </div >
         
          
        </nav>
         <div className='flex justify-between mt-2.5 lg:mt-0 lg:hidden container '>
          <FaBarsStaggered className='text-white text-2xl lg:hidden' />
            <FaCartArrowDown className='text-white text-3xl' />
           
          </div >
      </div>

    </>
  )
}

export default Nav
