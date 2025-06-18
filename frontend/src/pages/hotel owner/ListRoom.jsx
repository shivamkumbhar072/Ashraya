import React, { useState } from 'react'
import { assets, roomsDummyData } from '../../../public/images/assets'

const ListRoom = () => {
  const [rooms, setRooms] = useState(roomsDummyData);

  return (
    <div>
      <h1 className='text-4xl font-bold'>Room Listings</h1>
      <p>View, edit, or manage all listed rooms. Keep the information up-to-date to provide the best experience for users.</p>
      <div >
        <h1 className='text-xl text-blue-950/70 font-medium mb-5 mt-5'>All Rooms</h1>

        <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-4'>
          <table className='w-full'>
            <thead className='bg-blue-950/10 text-blue-950/70 p-2 text-left'>
              <tr>
                <th className='p-2'>Name</th>
                <th className='p-2'>Facility</th>
                <th className='p-2'>Price Per Night</th>
                <th className='p-2'>Action</th>
              </tr>
            </thead>
            <tbody className='text-sm'>
              {rooms.map((item, index) => (
                <tr key={index} className='border-b border-gray-200'>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.roomType}</td>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.amenities.join(', ')}</td>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.pricePerNight}</td>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300 flex gap-2 items-center'>
                    <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                      <input type="checkbox" className='sr-only peer' checked={item.isAvailable} />
                      <div className='w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition left-1 top-1 w-5 duration-200'></div>
                      <span className='dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5'></span>
                    </label>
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

export default ListRoom