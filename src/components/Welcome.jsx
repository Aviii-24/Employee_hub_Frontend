import React from 'react'
import WelcomeMenu from './WelcomeMenu'
import Footer from './Footer'

function Welcome() {
  return (
    <>
    <WelcomeMenu />
    
    <div className=''>
       
      <img className='w-full h-max ' src="ems.png" alt="employee_banner" />
        
    </div>

     <Footer/>

    </>
  )
}

export default Welcome;
