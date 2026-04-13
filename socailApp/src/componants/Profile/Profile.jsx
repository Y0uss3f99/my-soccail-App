import { Card, Skeleton } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function Profile() {

  const userProfile = () => {
    return axios.get(
      `https://route-posts.routemisr.com/users/profile-data`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('userToken')}`
        }
      }
    )
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['userProfile'],
    queryFn: userProfile,
    select: (res) => res?.data?.data?.user
  })

    if (isLoading) {
  return (
    <>
      {Array.from({ length: 1 }).map((_, index) => (
        <div key={index} className="mx-auto w-[50%] mb-4">
          <Card className="space-y-5 p-4" radius="lg">
            <Skeleton className="rounded-lg">
              <div className="h-24 rounded-lg bg-default-300" />
            </Skeleton>

            <div className="space-y-3">
              <Skeleton className="w-3/5 rounded-lg">
                <div className="h-3 w-3/5 rounded-lg bg-default-200" />
              </Skeleton>
              <Skeleton className="w-4/5 rounded-lg">
                <div className="h-3 w-4/5 rounded-lg bg-default-200" />
              </Skeleton>
              <Skeleton className="w-2/5 rounded-lg">
                <div className="h-3 w-2/5 rounded-lg bg-default-300" />
              </Skeleton>
            </div>
          </Card>
        </div>
      ))}
    </>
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
  return (

    <div className="min-h-screen py-10">

      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">

        <div className="h-40 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

        <div className="px-6 pb-6">

          <div className="flex items-center gap-4 -mt-12">
            <img
              src={data?.photo}
              alt="profile"
              className="w-24 h-24 rounded-full border-4 border-white object-cover"
            />

            <div>
              <h2 className="text-xl font-bold">{data?.name}</h2>
              <p className="text-gray-500 text-sm">{data?.email}</p>
            </div>
          </div>

          <p className="mt-4 text-gray-600">
            Welcome to your profile page
          </p>

        </div>
      </div>

    </div>
  )
}