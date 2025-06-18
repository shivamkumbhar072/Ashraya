import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, roomsDummyData } from '../../public/images/assets';

const RoomDetails = () => {
    const { id } = useParams();
    const [room, setRoom] = useState(null);
    const [image, setImage] = useState(null);

    useEffect(() => {
        const room = roomsDummyData.find(room => room._id === id);
        if (room) {
            setRoom(room);
            setImage(room.images[0]);
        }
    }, []);
    return room && (

        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32'>
            {/* {room detailes} */}
            <div className=' flex flex-col md:flex-row gap-6'>
                <h1 className='text-3xl font-playfair'>{room.hotel.name} <span className='font-inter text-sm'>({room.roomType})</span></h1>
                <p className='text-xs font-inter py-3 px-5 text-white bg-orange-500 rounded-full'>20% off</p>
            </div>
            <div className='flex flex-row md:flex-row gap-6'><p>rating</p><p>200+ reviews</p></div>
            <div className='flex flex-row md:flex-row gap-6'>
                <p className='flex flex-row'><img src={assets.locationIcon} alt="" />{room.hotel.address}</p>
            </div>
            {/* {Room Image} */}
            <div className='flex flex-col lg:flex-row gap-6 mt-6'>
                <div className='lg:w1/2 w-full'>
                    <img src={image} alt="image room" className='w-full rounded-xl shadow-lg object-cover' />
                </div>
                <div className=''>
                    {room.images.map((imagee, index) => (
                        <img
                            key={index}
                            src={imagee}
                            alt="Room image"
                            className={`w-57 rounded-xl shadow-lg object-cover mb-4 cursor-pointer hover:opacity-80 transition-opacity duration-30 ${image === imagee ? 'border-2 border-orange-500' : ''}`}
                            onClick={() => setImage(imagee)}
                        />
                    ))}
                </div>

            </div>
            <div><h1 className='text-4xl font-playfair'>Luxury rooms </h1></div>

            {/* form */}
            <form className="flex items-center mt-10 border justify-between bg-white shadow-lg rounded-xl p-6 space-x-6 w-fit">
                {/* Check-In */}
                <div className="flex flex-col">
                    <label className="text-gray-600 font-semibold mb-1">Check-In</label>
                    <input
                        type="date"
                        className="border rounded-md px-4 py-2 w-44 text-gray-600"
                        required
                    />
                </div>

                <div className="h-12 w-px bg-gray-200"></div>

                {/* Check-Out */}
                <div className="flex flex-col">
                    <label className="text-gray-600 font-semibold mb-1">Check-Out</label>
                    <input
                        type="date"
                        className="border rounded-md px-4 py-2 w-44 text-gray-600"
                        required
                    />
                </div>

                <div className="h-12 w-px bg-gray-200"></div>

                {/* Guests */}
                <div className="flex flex-col">
                    <label className="text-gray-600 font-semibold mb-1">Guests</label>
                    <input
                        type="number"
                        min="1"
                        defaultValue="1"
                        className="border rounded-md px-4 py-2 w-16 text-center text-gray-600"
                        required
                    />
                </div>

                {/* Button */}
                <button className="bg-blue-600  cursor-pointer hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-md transition" type='submit'>
                    Check Availability
                </button>
            </form>

        </div>
    )
}

export default RoomDetails