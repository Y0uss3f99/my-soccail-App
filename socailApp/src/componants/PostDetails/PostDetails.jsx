import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { AiOutlineLike, AiOutlineShareAlt } from 'react-icons/ai'
import { FaCommentDots } from "react-icons/fa";
import {Card, Skeleton, } from "@heroui/react";
import SingleComment from '../SingleComment/SingleComment'
import GetAllComments from '../GetAllComments/GetAllComments'
export default function PostDetails() {

    const [like, setLike] = useState(false)
    let {id}=useParams()

   async function postDetails(){
        return await axios.get(`https://route-posts.routemisr.com/posts/${id}`,{headers:{
            Authorization:`Bearer ${localStorage.getItem('userToken')}`
        }})
    }
  let{data, isLoading, isError, error} =  useQuery({
        queryKey:['postDetails'],
        queryFn:postDetails,
        select:(data)=>data?.data?.data?.post
    })
    console.log(data);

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
    
  return <>
  <div className="flex my-10 items-start justify-start">
         <div className="my-10">
             <div className="flex items-center gap-2 sm:gap-3">
        <div className="mx-1 my-0">
          <img
            className="w-10 h-10 rounded-full object-cover"
            src={data?.user?.photo}
            alt="photo"
          />
        </div>

        <div className="my-0">
          <h3 className=" text-sm sm:text-medium font-medium">
            {data?.user?.name}
          </h3>
          <p className="text-slate-500 my-1 text-xs">
            {new Date(data?.createdAt).toLocaleDateString("en-US", {
              month: "2-digit",
              day: "2-digit",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
         <GetAllComments comment={data.topComment} />
    </div>
  
  <div className="shadow-md bg-gray-50 p-4 sm:p-5 px-4 sm:px-8 my-4 w-[60%] mx-auto my-10 rounded-2xl">
      <div className="flex justify-between items-center">
     

      
    </div>

    
    <h2 className="my-2 font-semibold text-sm sm:text-base">
      {data?.body}
    </h2>

    
    <img
      src={data?.image}
      alt="post"
      className="w-full rounded-xl max-h-112.5 object-cover"
    />

    
    <div
      className="
        my-3
        text-lg sm:text-xl
        cursor-pointer
        flex justify-between
        flex-wrap sm:flex-nowrap
        gap-3
      "
    >
     <div
  onClick={() => setLike(prev => !prev)}
  className="flex items-center gap-2 cursor-pointer select-none"
>
  <AiOutlineLike
    className={`transition text-lg ${
      like ? "text-blue-600 scale-110" : "text-gray-500"
    }`}
  />
  <span className="text-xs sm:text-sm md:text-base">Like</span>
</div>


      <div className="flex items-center">
        <h4 className="mx-2 text-xs sm:text-sm md:text-base">
          Comments
        </h4>
        <FaCommentDots/> 
      </div>

      <div className="flex items-center">
        <h4 className="mx-2 text-xs sm:text-sm md:text-base">Share</h4>
        <AiOutlineShareAlt />
      </div>
    </div>
  </div>
  </div>
   
  </>
}
