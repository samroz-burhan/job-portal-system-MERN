/* eslint-disable no-unused-vars */
import React from 'react'
import RegisterUserForm from '../../components/auth/RegisterUserForm'

function Register() {
  return (
    <div className='flex w-full min-h-screen p-4' >
        {/* Left side of page */}
        <div className='w-full min-h-0 flex flex-col' >
          <h1 className='text-2xl font-black tracking-tighter mb-10 md:mb-10'> <span className='bg-ember px-4 py-0 rounded-3xl mr-2' ></span> Krasrel</h1>
          
          {/* Main registration form */}
          <div className='w-full min-h-0 flex-1 flex justify-center items-center' >
            <div className='w-4/5 md:w-4/7 flex flex-col gap-1 pb-8' >
              <span className='bg-slate-100 text-[12px] tracking-tight font-semibold rounded-lg text-slate-600 w-max px-2 py-1'>Step 1 of 3</span>
              <h1 className='text-3xl md:text-4xl font-black mt-3 tracking-tight md:mt-4' >Create your account</h1>
              <p className='text-slate-500 text-md md:text-lg tracking-tight' >Take less than a minuite. You can change these details later.</p>
              <RegisterUserForm />
            </div>   
          </div>

        </div>

        {/* Right side of page */}
        <div className='bg-ember w-full rounded-4xl md:flex hidden' >
          
        </div>
    </div>
  )
}

export default Register