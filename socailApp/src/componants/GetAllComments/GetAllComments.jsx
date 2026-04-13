import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import SingleComment from '../SingleComment/SingleComment'

export default function GetAllComments({id}) {

    const getAllComment=()=>{
        return axios.get(`https://route-posts.routemisr.com/posts/${id}comments?page=1&limit=10`,{headers:{
            token:localStorage.getItem(`userToken`)
        }})
    }
    const{data,isLoading,isError,error}= useQuery({
            queryKey:'getAllComment',
            queryFn: getAllComment ,
            select:(data)=>data?.data?.data?.commments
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

  return <>
  
        {data.map((commment)=><SingleComment comment={commment}/>)}
  </>
}
