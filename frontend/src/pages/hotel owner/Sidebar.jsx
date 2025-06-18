import React from 'react'
import  {assets}  from '../../../public/images/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
    const sidebarLinks = [
        { name: 'Dashboard', path: '/owner' ,icon :assets.dashboardIcon},
        { name: 'Add Room', path: '/owner/add-room', icon: assets.addIcon },
        { name: 'List Rooms', path: '/owner/list-rooms', icon: assets.listIcon }
    ]
  return (
    <div className='md:w-64 w-16 border-r h-full text-base border-gray-300 flex flex-col transition-all duration-300'>
        {sidebarLinks.map((link, index) => (
            <NavLink to = {link.path} key={index} end = "/owner" className={({isActive}) => `flex items-center gap-4 p-2 text-gray-700 hover:bg-gray-100 ${isActive ? 'bg-gray-200' : ''}`}>
                <img src={link.icon} alt={link.name} className='w-6 h-6' />
                <span className='hidden md:inline-block'>{link.name}</span>
            </NavLink>
        ))}

    </div>
  )
}

export default Sidebar;