import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import {Skeleton} from "@heroui/react";
import { FaBell } from 'react-icons/fa';


export default function Notification() {

  async function getNotifications() {
    const response =  await axios.get(
      'https://route-posts.routemisr.com/notifications?unread=false&page=1&limit=10',
      {
        headers: {
         Authorization: `Bearer ${localStorage.getItem('userToken')}`,
        },
      }
    )
    return response.data
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['notifications'],
    queryFn: getNotifications,
    select: (data)=>data?.data?.notifications
  })
  
   if (isLoading) {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="mx-auto w-full sm:w-[80%] md:w-[60%] lg:w-[40%]"
        >
          <div className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm">
            
            
            <Skeleton className="rounded-full w-12 h-12 flex-shrink-0" />

            
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-2/5 rounded-lg" />
              <Skeleton className="h-3 w-4/5 rounded-lg" />
            </div>

          </div>
        </div>
      ))}
    </div>
  )
}
if(isError){
  return<>
  <div className="mx-auto w-[50%] mt-10 p-6 border border-red-200 bg-red-50 rounded-lg text-center">
  <h3 className="text-red-600 font-semibold text-lg">
     {error.message}
  </h3>
  <p className="text-sm text-red-500 mt-2">
    Please check your internet connection.
  </p>
</div>

  </>
}
  console.log(data)

  return (
    <div className="w-full max-w-md mx-auto p-4">
      {data?.length === 0 && (
        <div className="flex flex-col items-center justify-center mt-24 text-center">
      <FaBell className="text-6xl text-gray-300 mb-4" />
      <h3 className="text-lg font-semibold text-gray-600">
        No notifications
      </h3>
      <p className="text-sm text-gray-400">
        You don't have any notifications right now
      </p>
    </div>
      )}

      {data?.notifications?.map((item) => (
        <div
          key={item._id}
          className={`p-3 rounded-lg mb-2 ${
            item.read ? 'bg-gray-100' : 'bg-blue-100'
          }`}
        >
          <p className="text-sm">{item.message}</p>
          <span className="text-xs text-gray-400">
            {new Date(item.createdAt).toLocaleDateString()}
          </span>
        </div>
      ))}
    </div>
  )
}