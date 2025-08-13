import React from 'react'
import link from "next/link"

export default function NavbarMain() {
  return (
    <nav>
    <div className='flex justify-center gap-4 bg-amber-600 py-5'>
     <link className="hover:font-bold"href='/'>Home</link>
     <link className="hover:font-bold" href='/About'>About</link>
     <link className="hover:font-bold" href='/Contact'>Contact</link>
     <link className="hover:font-bold"href='/faculty/Artandsci'>Artandsci</link>
    </div>
    </nav>
  )
}
