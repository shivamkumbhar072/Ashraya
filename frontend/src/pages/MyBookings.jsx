import React, { useEffect, useState } from 'react';
import Title from '../components/Title';
import { assets, userBookingsDummyData } from '../../public/images/assets';

const MyBookings = () => {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    setBookings(userBookingsDummyData)
  }, [])

  return (
    <div className='p-4 md:p-8'>
      <Title title='My Bookings' />
      
      <div className='grid grid-cols-3 gap-4 text-gray-500 text-sm font-semibold border-b pb-2 mt-8 px-2'>
        <p className='col-span-1'>Hotel & Room</p>
        <p className='text-center'>Date</p>
        <p className='text-center'>Payment</p>
      </div>

      {bookings.map((booking) => (
        <article key={booking._id} className='grid grid-cols-3 w-full text-black font-medium text-base py-3 border-b px-2'>
          
          {/* Hotel & Room Info */}
          <div className='flex flex-col items-center text-center'>
            <img
              src={booking.room.images[0]}
              alt="room"
              className='w-full md:w-44 h-32 object-cover rounded shadow'
            />
            <p className='font-playfair text-xl mt-2'>
              {booking.hotel.name} 
              <span className='text-sm font-inter'> ({booking.room.roomType})</span>
            </p>
            <div className='flex items-center gap-1 text-gray-500'>
              <img src={assets.locationIcon} alt="location" className='w-4 h-4' />
              <span>{booking.hotel.address}</span>
              
            </div>
            <p className='text-base font-semibold mt-1'>₹{booking.totalPrice}</p>
            <div className='flex items-center gap-1 text-gray-500'>
              <img src={assets.guestsIcon} alt="guests" className='w-4 h-4' />
              <span>{booking.guests} Guest{booking.guests > 1 ? 's' : ''}</span>
            </div>
          </div>

          {/* Booking Date */}
          <div className='flex flex-col items-center justify-center text-center'>
            <p>{new Date(booking.checkInDate).toLocaleDateString()} -</p>
            <p>{new Date(booking.checkOutDate).toLocaleDateString()}</p>
          </div>

          {/* Payment Info */}
          <div className='flex flex-col items-center justify-center text-center'>
            <span className={`font-bold ${booking.isPaid ? 'text-green-600' : 'text-red-500'}`}>
              {booking.isPaid ? 'Paid' : 'Unpaid'}
            </span>
            <span className='text-sm text-gray-500'>{booking.paymentMethod}</span>
            {booking.isPaid === false && <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition duration-300">
  Pay now
</button>
}
          </div>
        </article>
      ))}
    </div>
  )
}

export default MyBookings
