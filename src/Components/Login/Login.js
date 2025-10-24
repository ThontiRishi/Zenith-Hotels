import React, { useState } from 'react'
import './design.css'
import { Link } from 'react-router-dom/cjs/react-router-dom.min'
import Headtitle from '../Home/HeadTitle/Headtitle'


export default function Login() {
    
        const [email,setEmail]= useState('')
        const [password,setPassword]= useState('')
       
        const [allValue, setAllValue] =  useState([])
    
        const formSubmit = (e)=>{
            e.preventDefault()
    
            const newValue = {email,password}
            setAllValue([...allValue,newValue])
    
         setEmail("")
         setPassword("")
         
        }
  return (
    <>
    <Headtitle/>
    <section className='forms top'>
        <div className='container'>
            <div className='sign-box'>
                <p>Enter your E-mail and password below to login in to your account and use the benefits of our website.</p>

                <form onSubmit={formSubmit}>
                  
                        <input type="text"  name="email" value={email}  onChange={(e)=> setEmail(e.target.value)}  placeholder='Enter your Email ' required/>
                         <input type="password"  name="password" value={password}  onChange={(e)=> setPassword(e.target.value)}  placeholder='Enter your password ' required/>
                         <div className='flex_space'>
                            <div className='flex'>
                                <input type="checkbox" />
                                <label> Remember me</label>
                            </div>
                            <div className='flex'>
                                <span>I forgot my password </span>
                            </div>
                             </div>
                            <button type="submit" className='primary-btn'>
                                Sign In
                            </button>
                            <p> Dont  Have Account?<Link to='./register'>SignUp</Link> </p>
                        
            </form>
            </div>
        </div>

    </section>
     <section className='show-data'>
        {allValue.map((currentValue)=>{
            const {email,password}= currentValue
            return(

         
        <div className='sing-box'>
            <h1> Send Successfully </h1>

            <h3> Email :<p>{email}</p> </h3>
            <h3>Password :<p>{password}</p> </h3>
           

        </div>
           )
        })}

    </section>


    
      
    </>
  )
}
