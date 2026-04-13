import { Alert } from '@heroui/alert'
import { Button } from '@heroui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import React, { useContext, useState } from 'react'
import { useForm, Watch } from 'react-hook-form'
import { FaEyeSlash, FaRegEye, FaSpinner } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import z, {  } from 'zod'
import { UserContext } from '../../Context/UserContext'

export default function Login() {
  let{setToken}=useContext(UserContext)
  let navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLooding, setisLooding] = useState(false)

  let schama =z.object({
    email: z.email(`invald Email`),
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,`Password must be at least 8 characters and include uppercase, lowercase, number, and special character.`),
  })

  let form =useForm({
    mode:"onBlur",
    defaultValues:{
        email:"",

    password:"",
    },
  
   resolver:zodResolver(schama)
  })
  let{register,formState,handleSubmit,watch}=form
  async function handelLogin(value) {
    try {
      setisLooding(true)
      let response = await axios.post(`https://route-posts.routemisr.com/users/signin`,value)
      console.log(response.data.data.token);
      setToken(response.data.data.token)
       localStorage.setItem('userToken',response.data.data.token)
       
      if(response.data.data.token){
        Swal.fire({
         title: 'success!',
         text: response.data.message,
         icon: 'success',
         confirmButtonText: 'OK'
       }).then((result)=>{

        if(result.isConfirmed){
          setTimeout(() => {
            navigate(`/`)
          }, 2000);
        }
       })
      }
     
    } 
    
    catch (error) {
        Swal.fire({
        title: 'error!',
        text: error.response.data.error ,
        icon: 'error',
        confirmButtonText: 'cool'
      })
      
    } finally{
       setisLooding(false)
    }
  }
  
    

      

let passwordValue =watch(`password`)

  return <>
  
    <form onSubmit={handleSubmit(handelLogin)} >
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
        {passwordValue&& <span onClick={()=>setShowPassword(!showPassword)} className='absolute top-0 right-0 cursor-pointer'>{showPassword?<FaRegEye />:<FaEyeSlash />}</span>}
       
        <input
          {...register('password')}
          type={showPassword?"text":"password"} id="password" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Password</label>
        {formState.errors.password && <Alert color='danger' title={formState.errors.password.message} />}
      </div>



       {/* ====================================== Button ============================ */}

      <div className="flex items-center w-[40%] my-4 mx-auto">
       <Button disabled={isLooding} type='submit' className={`w-[30%] ${isLooding?" cursor-not-allowed":"cursor-pointer"}`} color="primary">{isLooding?<FaSpinner className='animate-spin'/>:"Login" }</Button>
        <span className='text-xs sm-1 mx-2'>create a new acount ? <Link to={"/register"} className='text-blue-600 font-semibold'>Register</Link></span>
      </div>
    </form>
  </>

}