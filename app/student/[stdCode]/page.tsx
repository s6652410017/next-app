import React from 'react'

export default function page({params}:{params:{stdCode: string}}) {

    const {stdCode} = params
  return (
    <div>
      <h1 className="text-2xl text-center">
        hello name id : {stdCode}
      </h1>
      <hr/>
      <p className='text-center'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat debitis eum cum consectetur facer
      </p>
    </div>
  )
}
