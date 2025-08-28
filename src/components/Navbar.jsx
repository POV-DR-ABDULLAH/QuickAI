import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ArrowRightIcon } from 'lucide-react'
import { useClerk, useUser, UserButton } from '@clerk/clerk-react'

const Navbar = () => {
    const navigate = useNavigate()
    const { user } = useUser()
    const { openSignIn } = useClerk()

  return (
    <div className='fixed flex z-5 w-full backdrop-blur-2xl justify-between items-center py-3 px-4 sm:px-20 xl:px-32'>
        <img src={assets.logo} alt="logo" className='w-32 sm:w-44 cursor-pointer' onClick={() => navigate('/')} />

        {
        user ? <UserButton /> 
        : 
            (
                <button className='flex items-center gap-2 cursor-pointer text-sm bg-primary text-white px-10 py-2.5 rounded-full' onClick={openSignIn}>Get Started <ArrowRightIcon className='w-4 h-4' /></button>
            )
        }

    </div>
  )
}

export default Navbar