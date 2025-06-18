    import React, { use, useState } from 'react'
    import { assets, roomsDummyData } from '../../public/images/assets'
    import { useNavigate } from 'react-router-dom';

    const CheckBox = ({label,selected=false,onChange = ()=>{}})=>{
        return(
            <label className='flex items-center gap-2 mb-3 cursor-pointer'>
                <input type="checkbox" checked = {selected} onChange={(e)=>{onChange(e.target.checked,label)} }/>
                <span className='font-light select-none'>{label}</span>
            </label>
        )
    }
    const RadioButton = ({label,selected=false,onChange = ()=>{}})=>{
        return(
            <label className='flex items-center gap-2 mb-3 cursor-pointer'>
                <input type="radio" name = "sortOption"checked = {selected} onChange={()=>{onChange(label)} }/>
                <span className='font-light select-none'>{label}</span>
            </label>
        )
    }

    const AllRooms = () => {
        const navigate = useNavigate();
        const [openFilters, setOpenFilters] = useState(false);
        const roomTypes = [
            "Single Bed",
            "Double Bed",
            "Luxury Rooms",
            "Family Suite",
        ];
        const priceRanges =[
            "0 to 500",
            "500 to 1000",
            "1000 to 1500",
            "1500 to 2000",
        ];
        const sortOptions = [
            " Low to High",
            "High to Low",
            "newest first",
        ];

    return (
        <div className='flex flex-col-reverse lg:flex-row items-start justify-between pt-20 ms:pt-35 px-4 md:px-16 lg:px-24 xl:px-32'>
            <div>
                <div className='    flex flex-col items-start justify-start gap-2 mb-8'>
                    <h1 className='font-playfair text-4xl md:text-[40px]'>Hotel Rooms</h1>
                    <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-174'>Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.</p>
                </div>
                {roomsDummyData.map((room,index) => (  
                    
                    <div key={index} className='mb-8 flex flex-col md:flex-row items-start md:items-center gap-4 bg-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'>
                        <img onClick = {()=>{navigate(`/room/${room._id}`);scrollTo(0,0)}} src={room.images[0]} alt={room.hotel.name} className='w-sm h-64 object-cover rounded-lg mb-4' />
                        <div className='flex flex-col gap-2 md:w-1/2'>
                        <h2 className='text-xl font-semibold'>{room.hotel.name}</h2>
                        <p className='text-gray-600'>{room.hotel.city}</p>
                        <div className='flex items-center gap-2 mt-2'>
                            <p>rating</p>
                            <p>200+ reviews</p>
                        </div>
                        <div className='flex items-center gap-2 text-sm text-gray-500'>
                            <img src={assets.locationIcon} alt="locationIcon" />
                            <span>{room.hotel.address}</span>
                        </div>
                        <div className='flex flex-wrap mt-2'>
                            {room.amenities.map((amenity, amenityIndex) => (
                                <span key={amenityIndex} className='inline-block bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs mr-2 mb-2'>
                                    {amenity}
                                </span>
                            ))}
                        </div>
                        <p className='text-lg font-bold mt-2'>${room.pricePerNight}/night</p>
                        </div>
                    </div>
                ))}

            </div>
            {/* {filters} */}
            <div className='bg-white w-90 border border-gray-200 rounded-lg shadow-md p-3 mb-8 lg:mb-0 ml-20 mt-33'>
                <div className='flex flex-row justify-between items-center mb-4 '>
                    <p>Filters</p>
                    <div className='textxs cursor-pointer'>
                        <span onClick ={()=> setOpenFilters(!openFilters)} className=' lg:hidden'>
                            {openFilters ? 'Hide' : 'Show'}
                        </span>
                        <span className='hidden lg:block' >Clear</span>
                        </div>
                </div>
                <div className={`${openFilters ? 'block' : 'hidden'} lg:block overflow-hidden transition-all duration-700`}>
                    <div className='px-5 pt-5'>
                        <p className='font-semibold'>Popular Filters</p>
                        {roomTypes.map((type, index) => (
                            <CheckBox key={index} label={type} />
                        ))}
                    </div>
                    <div className='px-5 pt-5'>
                        <p className='font-semibold'>Price range</p>
                        {priceRanges.map((range, index) => (
                            <CheckBox key={index} label={`$ ${range}`} />
                        ))}
                    </div>
                    <div className='px-5 pt-5'>
                        <p className='font-semibold'>Sort by</p>
                        {sortOptions.map((option, index) => (
                            <RadioButton key={index} label={option} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
    }

    export default AllRooms;