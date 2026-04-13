import { Button, Input, Textarea } from '@heroui/react'
import {Image} from "@heroui/react";
import { FiSend } from "react-icons/fi"
import { FaCloudUploadAlt } from "react-icons/fa"
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast';



export default function CreatePost() {
const [body, setBody] = useState('')
const [image, setImage] = useState('')
const [imgsrc, setImgsrc] = useState('')
const queryClient =useQueryClient()

  const createPost=(FormData)=>{
    return axios.post(`https://route-posts.routemisr.com/posts`,FormData,{headers:{
      Authorization: `Bearer${localStorage.getItem('userToken')}`
    }})
  }

  const {mutate} =useMutation({
    mutationKey:['createPost'],
    mutationFn:createPost,
    onMutate:()=>{
      const loding =toast.loading('Waiting...');
      return {loding}
    },
    onSuccess:(context)=>{
      toast.dismiss(context.loading)
      toast.success(`Successfully created!`)
      queryClient.invalidateQueries({
        queryKey:['getAllPosts']
      })
    },
    onError:(context)=>{
       toast.dismiss(context.loading),
      toast.error(`This is an error!`)

    }
  })
  function handelChange(e){
    const file =e.target.files[0]
    if(file){
      setImgsrc(URL.createObjectURL(file))
      setImage(file)
    }
  }
  function handelAddPost(){
    const formData = new FormData()
    if(body){
      formData.append('body',body)
    }
     if(image){
      formData.append('img',image)
    }
    mutate(formData)
  }

  return <>


    <div className=" w-[60%] mx-auto my-2 ">
      <header>
      <h3 className='tect-2xl font-body text-gray-300'>Create post</h3>
      </header>
      <Input  onChange={(e)=>setBody(e.target.value)} value={body} label="Title" type="text" />
       {/* <Textarea className="max-w-xs" label="Description" placeholder="Enter your description" /> */}
        <Image
      isBlurred
      alt="HeroUI Album Cover"
      className="m-5 "
      src={imgsrc}
      width={240}
    />
    <div className="flex justify-between items-center mt-4">

      <label className='cursor-pointer'>
        <input onChange={handelChange} type="file" accept='image/*' className='hidden' />
        <div className="">
          <FaCloudUploadAlt className='text-2xl text-gray-100' />
        </div>
      </label>
      <Button onClick={handelAddPost} color="primary" variant="flat">
  <FiSend />
  <span>post</span>
</Button>

    </div>
    </div>
  
  </>
}
