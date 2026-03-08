import { useState } from 'react'
import './App.css'
import butterfly from './assets/animation.json'
import love from './assets/love.json'
import bird from './assets/bird.json'
import heart from './assets/heart.json'
import flylove from './assets/fly.json'
import Lottie from 'lottie-react'
import fram from './assets/fram.png'
import Page1 from './page/Page1'
import Page2 from './page/Page2'

function App() {
  const [count, setCount] = useState(0)
  const hadleClick = () =>{
    setCount(count+2)
  }

  return (
    <div className='bg-pink-100 h-screen flex items-center justify-center relative'>
      <Lottie 
        animationData={love}
        loop={true}
        autoPlay={true}
        className='w-50 absolute top-50 left-10'
      />
      <img src={fram} alt="ede" className='absolute w-150 lg:-top-10 lg:left-120 pointer-events-none z-50'/>
      <div className='relative flex flex-col lg:h-[90vh] lg:w-[30vw] border border-amber-400 rounded-sm overflow-y-auto overflow-x-hidden'>
        
        
        <Lottie
          animationData={butterfly}
          loop
          autoPlay
          className='absolute w-100 h-full top-0 right-150 pointer-events-none'
        />

        <Page1 />
        <Page2 />
      </div>
      <Lottie 
        animationData={heart}
        loop={true}
        autoPlay={true}
        className='absolute top-0 right-20 w-50'
      />
      <Lottie 
        animationData={flylove}
        loop={true}
        autoPlay={true}
        className='absolute top-60 right-60 w-20'
      />
      <Lottie 
        animationData={bird}
        loop={true}
        autoPlay={true}
        className='w-50 absolute bottom-10 right-40'
      />
    </div>
  )
}

export default App
