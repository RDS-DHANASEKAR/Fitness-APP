import React from 'react'
import Buttton from './Buttton'

function Hero() {
  return (
    <div className='p-4 min-h-screen flex flex-col gap-10 items-center justify-center max-w-[800px] w-full mx-auto'>
        <div className='flex flex-col gap-4'>
        <p>IT'S TIME TO GET</p>
        <h1 className='uppercase font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl'>GIGA<span className='text-blue-400'>HULKED</span></h1>
        </div>
        <p className='text-sm md:text-base font-light'>Warning : Pursuit of ultimate swole may result in <span className='text-blue-400'>shirt explosions, confused onlookers, and becoming your gym’s mascot</span>. I accept my fate and accept all risks of becoming the local mass <span className='text-blue-400'>montrosity</span>, afflicted
        with severe body dismorphia, unable to fit through doors.
        </p>
        <Buttton func={()=>{
          window.location.href='#generate'
        }} text={"Sign the Hulk Contract" }/>
    </div>
  )
}

export default Hero
