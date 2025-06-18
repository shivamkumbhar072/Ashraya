import React, { useState } from 'react'
import { assets } from '../../../public/images/assets';

const AddRoom = () => {
  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  });
  const [roomData, setRoomData] = useState({
    roomType: '',
    pricePernight: 0,
    amenities: {
      "Free wifi": false,
      "Breakfast": false,
      "Room service": false,
      "Mountain view": false,
      "Pool access": false,
    }
  });
  return (
    <form action="">
      <h1 className='text-4xl font-bold'>Add Room</h1>
      <p>Fill in the details carefully and accurate room details, pricing, and amenities, to enhance the user booking experience.</p>

      {/* upload area */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Images</h2>
        <div className="flex flex-wrap gap-4">
          {Object.keys(images).map((key) => (
            <label
              htmlFor={`roomImage${key}`}
              key={key}
              className="w-40 h-32 flex items-center justify-center border border-dashed border-indigo-300 bg-indigo-50 rounded-xl cursor-pointer hover:bg-indigo-100 transition-all overflow-hidden"
            >
              <img
                src={
                  images[key]
                    ? URL.createObjectURL(images[key])
                    : assets.uploadArea // fallback icon/image
                }
                alt="upload"
                className="object-contain h-full w-full p-4"
              />
              <input
                id={`roomImage${key}`}
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setImages({
                    ...images,
                    [key]: e.target.files[0],
                  })
                }
                className="hidden"
              />
            </label>
          ))}
        </div>
      </div>
      <div className='w-full flex max-sm:flex-col gap-4 mt-6'>
          <div className='flex-1 max-w-48'>
            <p className='mt-4'>Room Type</p>
            <select value={roomData.roomType} onChange={e=> setRoomData({...roomData, roomType: e.target.value})} className='border opacity-70 mt-1 w-full p-2 rounded'>
              <option value="">Select Room Type</option>
              <option value="Single Bed">Single Bed</option>
              <option value="Double Bed">Double Bed</option>
              <option value="Luxury Room">Luxury Room</option>
              <option value="Family suit">Family suit</option>

            </select>
          </div>
          <div>
            <p className='mt-4 '>Price<span className='text-xs'>/night</span></p>
            <input type="number" placeholder="0"  className='border opacity-70 mt-1 w-full p-2 rounded' value={roomData.pricePernight} onChange={e=> setRoomData({...roomData, pricePernight: e.target.value})}/>

          </div>
      </div>
      <p className='mt-4'>Amenities</p>
      <div className='flex flex-col flex-wrap mt-1 max-w-sm'>
          {Object.keys(roomData.amenities).map((amenity, index) => (
            <label key={index} className='flex items-center gap-2'>
              <input
                type="checkbox"
                id=''
                checked={roomData.amenities[amenity]}
                onChange={(e) => setRoomData({
                  ...roomData,
                  amenities: {
                    ...roomData.amenities,
                    [amenity]: e.target.checked
                  }
                })}
              />
              {amenity}
            </label>
          ))}
      </div>
      <button className='bg-indigo-600 text-white px-4 py-2 rounded mt-6 hover:bg-indigo-700 transition-all'>Add Room</button>

    </form>
  )
}

export default AddRoom