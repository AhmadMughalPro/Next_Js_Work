import React from 'react'

export default function ProductCard() {
  return (
    <figure className='bg-white rounded-lg shadow-md p-4'>
        <img src="https://images.pexels.com/photos/25637367/pexels-photo-25637367.jpeg" alt="" />
        <h3 className='text-2xl py-3'>Product1</h3>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quam totam rem amet autem explicabo reiciendis esse sunt ad facere</p>
        <button className='bg-brand text-white px-4 py-2 rounded'>Read more</button>
    </figure>
  )
}
