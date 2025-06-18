import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AllRooms from './pages/AllRooms';
import RoomDetails from './pages/RoomDetails';
import MyBookings from './pages/MyBookings';
import HotelRegistration from './components/HotelRegistration';
import Layout from './pages/hotel owner/Layout';
import AddRoom from './pages/hotel owner/AddRoom';
import ListRoom from './pages/hotel owner/ListRoom';
import Dashboard from './pages/hotel owner/dashBoard';

function App() {
  
  let isOwner = useLocation().pathname.startsWith('/owner');
  
  return (
    <>
      {!isOwner &&<Navbar/>}
      {false && <HotelRegistration />}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<AllRooms/>} />
          <Route path="/room/:id" element={<RoomDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/owner" element={<Layout />}>
            <Route index element={<Dashboard/>} />
            <Route path="add-room" element={<AddRoom />} />
            <Route path="list-rooms" element={<ListRoom />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;