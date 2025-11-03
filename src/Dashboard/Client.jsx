import React, { useState } from 'react'
import SingleClient from '../SingleClient/SingleClient'
import Comment from '../SingleClient/Comment'

const Client = () => {
    
  return (
    <div className='mt-30 flex  items-center  flex-col  w-full  min-h-[350px]'>
        <h4>Feedback from </h4>
        <h2>Our Clients</h2>
        <div className='w-full flex bg-red-300'>
            <div className='w-1/2 bg-amber-400 h-full'>
            <SingleClient/>
            </div>
            <div className='w-1/2 bg-blue-400 h-full'>
            <Comment/>
            </div>

        </div>
    </div>
  )
}

export default Client