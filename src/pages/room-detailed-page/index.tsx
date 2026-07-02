import React from 'react'
import { useParams } from 'react-router-dom';
import { useGetByIdQuery } from '../../redux/services/room/roomApi';

const RoomDetailedPage = () => {
    const { id } = useParams();
const {
  data: room,
  isLoading,
  error,
} = useGetByIdQuery({
  id: id || "",
});
    console.log("Room data:", room);
  return (
   <div className='bg-white dark:bg-gray-900 text-black dark:text-white'>
    
   </div>
  )
}

export default RoomDetailedPage