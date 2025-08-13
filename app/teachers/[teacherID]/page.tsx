import React from 'react'

export default function page({params}:{params:{teacherID: string}}) {

    const {teacherID} = params
    console.log('wee wee wee')
  return (
    <div>
      <h1 className="text-2xl text-center">
        watsub name id : {teacherID}
      </h1>
      <hr/>
      <p className='text-center'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat debitis eum cum consectetur facere
      </p>
    </div>
  )
}
