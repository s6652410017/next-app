import Link from 'next/link'
import React from 'react'
 
export default function NavBarFac() {
    return (
        <nav>
            <div className='flex justify-center gap-4 font-bold text-green-500 py-5'>
                <Link className='hover:font-bold' href={'/faculty/artandsci'}>ArtandSci</Link>
                <Link className='hover:font-bold' href={'/faculty/Business'}>Business</Link>
                <Link className='hover:font-bold' href={'/faculty/Engineer'}>Engineer</Link>
                <Link className='hover:font-bold' href={'/faculty/Law'}>LAW</Link>
            </div>
        </nav>
    )
}
 
 