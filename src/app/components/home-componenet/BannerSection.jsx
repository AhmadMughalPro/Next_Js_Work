"use client"
import React from 'react'

export default function BannerSection() {
  return (
  <>

  <section className='bg-[url("https://images.pexels.com/photos/27269620/pexels-photo-27269620.jpeg")] bg-cover bg-center h-screen w-full'>
  
  <div className='w-[1280px] mx-auto h-full flex flex-col items-center justify-center gap-6'>
    <h1 className='text-4xl text-white text-center'>Hello, Zeeshan Afzal</h1>
    <p className='text-white text-center'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Temporibus exercitationem reiciendis libero voluptates</p>
    <button className='bg-white p-3'>Enquire Now</button>
  </div>
  
  </section>
    
    
  </>
  )
}
