import React from 'react'
import { useAuth } from '../context/AuthProvider'
import { toast } from 'react-toastify'

export default function Logout() {

   const [authuser, setAuthuser] = useAuth()
   const handleLogout = ()=> {
       try {
          setAuthuser({
            ...authuser, 
            user:null
          })
          
          localStorage.removeItem("Users")
          toast.success("Logout Successfully")
          setTimeout(()=>{
          window.location.reload()
          }, 2000)
        } catch (error) { 
            toast.error("Error:" + error.message)
            setTimeout(()=> {}, 2000)
       }
   }

  return (
    <div>
        <button className='px-3 py-2 text-white cursor-pointer bg-red-500 rounded-md'
          onClick={handleLogout}
        >Logout</button>
    </div>
  )
}
