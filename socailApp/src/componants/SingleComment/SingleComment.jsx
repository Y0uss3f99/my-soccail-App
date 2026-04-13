import React from 'react'

export default function SingleComment({comment}) {

    if (!comment) return null
   
    

    let {commentCreator,content, createdAt} =comment
    let {name ,photo} = commentCreator 
     console.log(content);
    
  return <>
  <div className=" bg-zinc-100 shadow-md p-3.5 rounded-xl my-4">
  <div className=" flex items-center">
    <div className="size-10 rounded-full"><img src={photo} alt="user photo" /></div>
    <div className="  px-3 py-2">
    <div className=" flex items-center mx-1">
        <h5>{name}</h5> 
         <p className="text-slate-500 my-1 mx-1 text-xs">
            {new Date(createdAt).toLocaleDateString("en-US", {
              month: "2-digit",
              day: "2-digit",
              year: "numeric",
            })}
          </p>
    </div>
    </div>
  </div>
  <div className="font-extralight text-sm px-10   my-2">
    <p>{content}</p>
  </div>
  </div>
  </>
}
