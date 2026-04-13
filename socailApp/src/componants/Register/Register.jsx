import React, {  useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Login from '../Login/Login'
import { Button } from '@heroui/button'
import { Alert } from '@heroui/react'
import { useForm } from 'react-hook-form'
import z, {  } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import Swal from 'sweetalert2'
import {  } from 'framer-motion'
import { FaEyeSlash, FaRegEye, FaRegEyeSlash, FaSpinner } from 'react-icons/fa'
import { UserContext } from '../../Context/UserContext'


export default function Register() {

   const [token, setToken] = useState(null)
  const [isLooding, setIsLooding] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showRePassword, setShowRePassword] = useState(false)
  let navigate =useNavigate()
  let schama = z.object({
    name: z
    .string()
    .min(3, "minlenth must be 3 char")
    .max(10, "maxlenth must be 10 char"),
    email:z.email('invald Email'),
    password: z.string().regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"Password must be at least 8 characters and include uppercase, lowercase, number, and special character."),
    rePassword: z.string(),
    dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/," must be a valid date").refine((date)=>{
      const userDate= new Date(date)
      const now =new Date()
      now.setHours(0,0,0)
      return userDate < now
    },"can't enter future date"),
    gender: z.enum(['male','female'],'gender must be male or female')
  }).refine((obj)=>obj.password === obj.rePassword,{
    error:"password & rePassword must be smae",
    path:['rePassword']
  });

  let form = useForm({
    mode:"onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: ""
    },
    resolver:zodResolver(schama)
  })

  
  let { register, handleSubmit,formState,watch } = form
  let passwordValue =watch(`password`)
  let rePasswordValue = watch('rePassword')

 async function handleRegister(values) {
    

    try {
      setIsLooding(true)
      let response = await axios.post('https://route-posts.routemisr.com/users/signup',values)

      console.log(response?.data?.data?.token);
       localStorage.setItem('userToken',response.data.data.token) 
        setToken(response?.data?.data?.token)
      
      if(response?.data?.success==true)
      {
        Swal.fire({
  title: 'success!',
  text: response.data.message,
  icon: 'success',
  confirmButtonText: 'OK'
}).then((result)=>{
  if(result.isConfirmed){
    setTimeout(() => {
      navigate("/login")
    }, 2000);
    
  }
})
    }
     
    } 
   
    catch (error) {
      console.log(error.response?.data?.error);
         Swal.fire({
  title: 'error!',
  text: error.response.data.error ,
  icon: 'error',
  confirmButtonText: 'cool'
})
    }
    finally{
      setIsLooding(false)
    }
  }



  return <>
    <div className="text-center text-2xl font-semibold text-blue-600 my-5">
      <h1>Regester</h1>
    </div>
    <form onSubmit={handleSubmit(handleRegister)}>

      {/* ====================================== Name ============================== */}

      <div className="relative z-0 my-4  mx-auto w-[60%]">
        <input
          {...register('name')}
          type="text" id="name" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="name" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Name</label>
        {formState.errors.name && <Alert color='danger' title={formState.errors.name.message} />}
      </div>

      {/* ====================================== Email ============================= */}

      <div className="relative z-0 my-4  mx-auto w-[60%]">
        <input
          {...register('email')}
          type="email" id="email"
          className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label
          htmlFor="name"
          className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">
          Enter Your Email
        </label>
        {formState.errors.email && <Alert color='danger' title={formState.errors.email.message} />}
      </div>

      {/* ====================================== Password ========================== */}

      <div className="relative z-0 my-4  mx-auto w-[60%]">
        {passwordValue&&<span onClick={()=>setShowPassword(!showPassword)} className='absolute top-0 right-0 cursor-pointer'>{showPassword?<FaRegEye />:<FaEyeSlash />}</span>}
        
        <input
          {...register('password')}
          type={showPassword?"text":"password"} id="password" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Password</label>
        {formState.errors.password && <Alert color='danger' title={formState.errors.password.message} />}
      </div>

      {/* ====================================== RePassword ======================== */}

      <div className="relative z-0 my-4  mx-auto w-[60%]">
        {rePasswordValue&&<span onClick={()=>setShowRePassword(!showRePassword)} className='absolute top-0 right-0 cursor-pointer'>{showRePassword?<FaRegEye />:<FaEyeSlash />}</span>}
        
        <input
          {...register('rePassword')}
          type={showRePassword?"text":"password"} id="rePassword" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="rePassword" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your RePassword</label>
        {formState.errors.rePassword && <Alert color='danger' title={formState.errors.rePassword.message} />}
      </div>

      {/* ====================================== Date Of Barth ===================== */}

      <div className="relative z-0 my-4  mx-auto w-[60%]">
        <input
          {...register('dateOfBirth')}
          type="date" id="dateOfBirth" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="dateOfBirth" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Date Of Birth</label>
        {formState.errors.dateOfBirth && <Alert color='danger' title={formState.errors.dateOfBirth.message} />}
      </div>

      {/* ====================================== Gender ============================ */}

      <div className="flex  w-[60%] mx-auto">
        <div className="flex items-center me-4">
          <input id="male" type="radio" value={'male'} defaultValue {...register('gender')} className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none" />
          <label htmlFor="male" className="select-none ms-2 text-sm font-medium text-heading">Male</label>
        </div>
        <div className="flex items-center me-4">
          <input id="female" type="radio" value={'female'} defaultValue {...register('gender')} className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none" />
          <label htmlFor="female" className="select-none ms-2 text-sm font-medium text-heading">Female</label>
        </div>
        {formState.errors.gender && <Alert color='danger' title={formState.errors.gender.message} />}
      </div>
      {/* ====================================== Button ============================ */}

      <div className="flex items-center w-[40%] my-4 mx-auto">
        <Button disabled={isLooding} type='submit' className={`w-[30%] ${isLooding?" cursor-not-allowed":"cursor-pointer"}`} color="primary">{isLooding?<FaSpinner className='animate-spin'/>:"Register" }</Button>
        <span className='text-xs sm-1 mx-2'>have an acount? <Link to={"/login"} className='text-blue-600 font-semibold'>Login</Link></span>
      </div>
    </form>

  </>
}
