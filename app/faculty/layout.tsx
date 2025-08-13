import React from 'react'

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    
  return (
    <div>
      <h1 className='text-2xl text-center text-amber-700'>
        Faculty
      </h1>
    </div>
  )
}
