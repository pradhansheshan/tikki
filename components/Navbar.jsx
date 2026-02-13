'use client'

import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { FaAngleDown } from "react-icons/fa";

const searchCategory = ["Photos", "Videos", "Posts"]

const menuCategory = ["Explore", "Hire Talent", "Get Talent", "Community"]

const Navbar = () => {

    const [selectedSearchCategory, setSelectedSearchCategory] = useState(searchCategory[0])
    const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);

  return (

    <div className='flex items-center bg-white justify-between text-zinc-950 relative'>

        {/* Right Side Items */}
        <div className='flex items-center space-x-4 m-6'>
            {/* Logo */}
            <div className='text-3xl font-semibold'>
                Dribble
            </div>

            {/* Search Box */}
            <div className='bg-gray-200 flex items-center rounded-full p-2 border-transparent space-x-2
                    hover:bg-white hover:border-rose-200 border-3 hover:border-3 text-md'>
                {/* Input */}
                <input placeholder='What are you looking for?'
                    className='outline-none pl-3'>
                </input>

                {/* Search dropdown */}
                <div className='text-sm relative'>

                    <div onClick={() => setSearchDropdownOpen(!searchDropdownOpen)} className='flex items-center'>
                        <span>{selectedSearchCategory}</span>
                        <FaAngleDown />
                    </div>
                    
                    {searchDropdownOpen && (
                        <div className='absolute bg-white rounded-lg p-1'>
                            {searchCategory.map((sCat) => (
                                <div className='py-2 px-4 hover:bg-gray-100 rounded-lg'
                                onClick={() => {setSearchDropdownOpen(false);
                                                setSelectedSearchCategory(sCat)
                                }}>
                                    {sCat}
                                </div>
                            ))}
                        </div>
                    )}

                </div>

                {/* Search Icon */}
                <div className='rounded-full bg-rose-300 p-2 text-3xl'>
                    <CiSearch />
                </div>

            </div>

            {/* Menu Items */}
            <div className=''>

            </div>

        </div>

        {/* Left Side Items */}
        <dev className='text-sm font-semibold flex items-center space-x-4 m-6'>

            {/* Sign Up */}

            <div className='hover:text-slate-800 cursor-pointer'>
                Sign Up
            </div>

            {/* Log In */}

            <button className='py-3 px-4 rounded-full bg-slate-950 text-white hover:bg-slate-800 cursor-pointer'>
                Log In
            </button>

        </dev>

    </div>
        
  )
}

export default Navbar