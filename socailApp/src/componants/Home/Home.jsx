import React, {  } from 'react'
import PostCard from '../PostCard/PostCard'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import {Card, Skeleton} from "@heroui/react";
import {Autocomplete, AutocompleteItem} from "@heroui/react";
import CreatePost from '../CreatePost/CreatePost';


export const setting = [
  {label: "changepassword", key: "changepassword", description: "The second most popular pet in the world"},

];

export default function Home() {


   function getAllPosts(){
    return   axios.get(`https://route-posts.routemisr.com/posts`,{headers:{
    Authorization:`Bearer ${localStorage.getItem('userToken')}`
    }})
  }

let {data, isLoading, isError, error} = useQuery({
  queryKey:['getAllPosts'],
  queryFn:getAllPosts,
  select:(data)=>data?.data?.data?.posts
})
console.log(data);

if (isLoading) {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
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
 <div className="flex flex-wrap">
  <div className="mx-auto w-[70%] cursor-pointer">
    <CreatePost/>
    <div className="flex flex-wrap">
      {data?.map(post => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  </div>
</div>
 
  
  </>
}
