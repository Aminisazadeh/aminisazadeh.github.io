import Link from 'next/link'
import React from 'react'
import { motion } from 'framer-motion'

const MotionLink = motion(Link)

const Logo = () => {
  return (
    <div className='flex items-center justify-center'>
      <MotionLink href="/" 
      className='w-16 h-16 bg-blue-950 flex items-center justify-center rounded-full'
      aria-label='Amin Isazadeh — Home'
      
      whileHover ={{
        backgroundColor: ["#252525", "rgba(131,58,180,1)","rgba(253,29,29,1)","rgba(252,176,69,1)","rgba(131,58,180,1)", "#252525"],
        transition: {duration:1, repeat: Infinity}
      }}
      >
        <svg viewBox="2 2 96 96" className="w-full h-full" aria-hidden="true" focusable="false">
          <path d="M19 75 L48 21 L60 43 L43 43 L26 75 Z" fill="#FFFFFF" />
          <path d="M53 48 L63 48 L81 75 L68 75 Z" fill="#FFFFFF" />
          <path d="M34 61 L63 61 L56 50 L40 50 Z" fill="#51C6DE" />
        </svg>
      </MotionLink>
    </div>
  )
}

export default Logo
