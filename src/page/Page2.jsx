import React from 'react'
import w2 from '../assets/w2.jpg'
import w3 from '../assets/w3.jpg'

const Page2 = () => {
  return (
    <div className="grid grid-cols-2">
  <div className="bg-amber-300 h-[45vh]"></div>

  <img
    src={w2}
    alt=""
    className="h-[45vh] w-full object-cover"
  />

  <img
    src={w3}
    alt=""
    className="h-[45vh] w-full object-cover"
  />

  <div className="bg-amber-300 h-[45vh]"></div>
</div>
  )
}

export default Page2
