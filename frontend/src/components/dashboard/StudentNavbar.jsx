/* eslint-disable no-unused-vars */
import React from 'react'
import "../../index.css"
import { Bell, ChevronDown, MapPin, MessageCircle, Search,  } from "lucide-react"
import ProfileDropdown from './ProfileDropdown'


function StudentNavbar() {
  return (
    <div className='bg-white border-b-2 border-slate-200 w-full h-18 flex items-center justify-between px-10' >
      <div className='relative' >
        <Search className='absolute top-1/2 left-3 -translate-y-1/2 text-slate-400' width={14} strokeWidth={2.45} />
        <input 
          className='form-input-field px-10 py-3 bg-slate-100 w-100 text-sm' 
          type="text" 
          placeholder='Search roles, companies and skills'
        />
      </div>

      <div className='flex items-center gap-6 justify-center' >
        <span className='flex text-sm text-slate-500 font-semibold items-center justify-center gap-1' ><MapPin className='text-ember' width={18} strokeWidth={2} /> Lahore, PK</span>

        <div className='hover:bg-slate-100 hover:cursor-pointer px-2 py-1 rounded-lg' >
          <Bell className='text-slate-500' width={18} strokeWidth={2} />
        </div>


        {/* Profile DropDown */}
        <ProfileDropdown />

      </div>
    </div>
  )
}

export default StudentNavbar