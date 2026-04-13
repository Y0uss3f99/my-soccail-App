import React, { useState } from 'react'
import { AiOutlineLike, AiOutlineShareAlt } from 'react-icons/ai'
import { FaCommentDots } from "react-icons/fa";
import { BsStars } from 'react-icons/bs'
import SingleComment from '../SingleComment/SingleComment';
import { Link } from 'react-router-dom';


export default function PostCard({ post }) {
  const [like, setLike] = useState(false)
  return <>
   

    <div key={post.id} className="w-full">
  <div className="shadow-md bg-gray-50 p-4 sm:p-5 px-4 sm:px-8 my-4 rounded-2xl">
    
   
   
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="mx-1 my-0">
          <img
            className="w-10 h-10 rounded-full object-cover"
            src={post.user.photo}
            alt="photo"
          />
        </div>

        <div className="my-0">
          <h3 className=" text-sm sm:text-medium font-medium">
            {post.user.name}
          </h3>
          <p className="text-slate-500 my-1 text-xs">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "2-digit",
              day: "2-digit",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="text-amber-500 flex items-center gap-1 text-sm">
        New <BsStars />
      </div>
    </div>

           <Link to={`/postDetails/${post.id}`}>
    <h2 className="my-2 font-semibold text-sm sm:text-base">
      {post.body}
    </h2>

    
    <img
      src={post.image}
      alt="post"
      className="w-full rounded-xl max-h-112.5 object-cover"
    />

             </Link>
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
      like ?  " text-blue-600 scale-110" : "text-gray-500"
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
    <SingleComment comment={post.topComment} />
  
  </div>
</div>

  </>
}
