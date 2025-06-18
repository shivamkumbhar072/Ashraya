import React, { useState } from 'react'
import { assets, dashboardDummyData } from '../../../public/images/assets'

const dashBoard = () => {

  const [dashBoardData, setDashBoardData] = useState(dashboardDummyData);
  return (
    <div>
      <h1 className='text-4xl font-bold'>Dashboard</h1>
      <p>Monitor your room listings, track bookings and analyze revenue—all in one place. Stay updated with real-time insights to ensure smooth operations.</p>
      <div className='flex flex-col md:flex-row gap-4 mt-4'>
          <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
          <img src={assets.totalBookingIcon} alt="total bookings"  className='max-sm:hidden h-10'/>
          <div>
            <p className='text-blue-500 text-lg'>Total Bookings</p>
            <p className='text-neutral-400 ml-4'>{dashBoardData.totalBookings}</p>
          </div>
          </div>
          <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
          <img src={assets.totalRevenueIcon} alt="total revenue"  className='max-sm:hidden h-10'/>
          <div>
            <p className='text-blue-500 text-lg'>Total Revenue</p>
            <p className='text-neutral-400 ml-4'>{dashBoardData.totalRevenue}</p>
          </div>
          </div>
      </div>
      <div >
      <h1 className='text-xl text-blue-950/70 font-medium mb-5 mt-5'>Recent Bookings</h1>
      <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
        <table className='w-full'>
          <thead className='bg-blue-950/10 text-blue-950/70 p-2 text-left'>
          <tr>
            <th className='p-2'>User Name</th>
            <th className='p-2'>Room Name</th>
            <th className='p-2'>Total Amount</th>
            <th className='p-2'>Payment Status</th>
          </tr>
          </thead>
          <tbody className='text-sm'>
          {dashBoardData.bookings.map((booking, index) => (
            <tr key={index} className='border-b border-gray-200'>
              <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{booking.user.username}</td>
              <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{booking.room.roomType}</td>
              <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{booking.totalPrice}</td>
              <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                <button className={`px-3 py-1 rounded ${booking.isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {booking.isPaid ? 
                    <span className='text-green-500'>Paid</span> : 
                    <span className='text-red-500'>Pending</span>
                  }
                </button>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
      
      </div>
    </div>
  )
}

export default dashBoard