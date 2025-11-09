import React from 'react'
import Btn from './Btn'

const Background = () => {
  return (
    <>
      <div className=' bg-[url(assets/Background.png)] bg-cover bg-center bg-no-repeat]'>

        <div className='container '>
          <div className='pt-[106px] pb-[246px]  mt-[86px] lg:mt-0'>
            <h1 className='lg:text-[66px] text-[29px] font-black font-mine 
            text-white'>Welcome! <span className='block'>We Made Delicious</span> <span className='block'>Food for You</span></h1>
            <p className='text-[20px] text-white pt-2.5 pb-10'>Lorem Ipsum is simply dummy text of the printing and <span>typesetting industry.</span> </p>
            <Btn/>
          </div>
        </div>
      </div>
    </>
  )
}

export default Background
