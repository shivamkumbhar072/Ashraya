import React from 'react'
import { assets } from '../../public/images/assets'
// In HotelRegistration.jsx
import { cities } from '../../public/images/assets' // correct path

<select>
    <option value="">Select City</option>
    {cities.map((city, index) => (
        <option key={index} value={city}>{city}</option>
    ))}
</select>



const HotelRegistration = () => {
    return (
        <div className="fixed top-0 bottom-0 left-0 right-0 z-[100] flex items-center justify-center bg-black/70">
            <form className="flex bg-white rounded-xl max-w-4xl max-md:mx-2">
                <img
                    src={assets.regImage}
                    alt="reg-image"
                    className="w-1/2 rounded-xl hidden md:block"
                />

                <div className="relative flex flex-col items-center md:w-1/2 p-8 md:p-10">
                    <img
                        src={assets.closeIcon}
                        alt="close-icon"
                        className="absolute top-4 right-4 h-4 w-4 cursor-pointer"
                    />

                    <p className="text-2xl font-semibold mt-6">
                        Register Your Hotel
                    </p>

                    <div className='w-full mt-4'>
                        <label htmlFor="hotelName">Hotel Name</label>
                        <input
                            type="text"
                            id="hotelName"
                            name='hotelName'
                            placeholder="Hotel Name"
                            className="w-full p-2 border border-gray-300 rounded-md"
                        />
                        <label htmlFor="hotelPhone" className="mt-4">Hotel Phone</label>
                        <input
                            type="tel"
                            name='hotelPhone'
                            id="hotelPhone"
                            placeholder="Hotel Phone"
                            className="w-full p-2 border border-gray-300 rounded-md"
                        />
                        <label htmlFor="hotelAddress" className="mt-4">Hotel Address</label>
                        <input
                            type="text"
                            id="hotelAddress"
                            name='hotelAddress'
                            placeholder="Hotel Address"
                            className="w-full p-2 border border-gray-300 rounded-md"
                        />
                        <div className='w-full mt-4 max-w-60 mr-auto '>
                            <label htmlFor="city" className='font-medium text-black'>City</label>
                            <select name="city" id="city" className="w-full p-2 border border-gray-300 rounded-md">
                                <option value="">Select City</option>
                                {cities.map((city, index) => (
                                    <option key={index} value={city}>{city}</option>
                                ))}
                            </select>

                        </div>
                        <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition duration-300">
                            Register Hotel
                        </button>

                    </div>
                </div>
            </form>
        </div>
    )
}

export default HotelRegistration