import React, { useState , useRef } from 'react'
import emailjs from '@emailjs/browser';
import './Contact.css'


export default function ContactForm() {
    const [fname,setFname]= useState('')
    const [lname,setLname]= useState('')
    const [phone,setPhone]= useState('')
    const [email,setEmail]= useState('')
    const [subject,setSubject]= useState('')
    const [company,setCompany]= useState('')
     const [message,setMessage]= useState('')

    const [allValue, setAllValue] =  useState([])
    const form = useRef();

    const formSubmit = (e)=>{
        e.preventDefault()
          emailjs
      .sendForm("service_rq7zxyw", "template_myrvogm", form.current, {
        publicKey: "58kYqMEHJyJHwG7kL",
      })
      .then(
        () => {
          alert('MESSAGE SENT SUCCESS!');
        },
        (error) => {
          alert('FAILED TO SEND MESSAGE ...', error.text);
        },
      );

        const newValue = {fname,lname,phone,email,subject,company,message}
        setAllValue([...allValue,newValue])

     setFname("")
     setLname("")
     setPhone("")
     setEmail("")
     setSubject("")
     setCompany("")
     setMessage("")
    }
  return (
    <>
    <section className='contact mtop'>
        <div className="container flex">
            <div className='main-content'>
                <h2>Contact Form</h2>
                <p>Fill out the form below, we will get back soon. </p>

                <form   ref={form}onSubmit={formSubmit}>
                    <div className='grid1'>
                    
                    <div className='input'>
                        <span>First Name
                            <label>*</label>
                        </span>
                        <input type="text"  name="fname" value={fname}  onChange={(e)=> setFname(e.target.value)}  placeholder='Enter your first name ' required/>
                    </div>

                     <div className='input'>
                        <span>Last Name
                            <label>*</label>
                        </span>
                        <input type="text"  name="lname" value={lname}  onChange={(e)=> setLname(e.target.value)}   placeholder='Enter your last name '  required/>
                    </div>

                     <div className='input'>
                        <span>Phone Number
                            <label>*</label>
                        </span>
                        <input type="number"  name="phone" value={phone}  onChange={(e)=> setPhone(e.target.value)} placeholder='+91  '  required/>
                    </div>

                      <div className='input'>
                        <span>Email
                            <label>*</label>
                        </span>
                        <input type="email"  name="email" value={email}  onChange={(e)=> setEmail(e.target.value)} placeholder='Enter your email' required/>
                    </div>

                     <div className='input'>
                        <span>Subject
                            <label>*</label>
                        </span>
                        <input type="text"  name="subject" value={subject}  onChange={(e)=> setSubject(e.target.value)} placeholder='Enter your subject '  required/>
                    </div>

                     <div className='input'>
                        <span> Your Company
                           
                        </span>
                        <input type="text"  name="company" value={company}  onChange={(e)=> setCompany(e.target.value)}  placeholder='Enter your company ' />
                    </div>
                    </div>
                    
                     <div className='input inputlast'>
                        <span>Write Your message  </span>
                        <label>*</label>
                        <textarea name="message" value={message} rows="10" cols="30" onChange={(e)=> setMessage(e.target.value)} placeholder='Enter your message '  required ></textarea>

                    </div>

                <button className='primary-btn'> Submit Now</button>
                </form>
            </div>
            <div className='side-content'>
        <h3> Visit our location </h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
        <br/>
        <h3> Message Us</h3>
        <span> zenithotel123@gmail.com</span>
        <br/>
        <span> +91 12345 67890</span>
        <br/>
        <div className='icon'>
            <h3> Follow us</h3>
            <div className='flex_space'>
                <i className="fab fa-facebook-f"></i>
                <i className="fab fa-instagram"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-youtube"></i>
                

            </div>

        </div>
    </div>
    


        </div>
    </section>

    

    <section className='show-data'>
        {allValue.map((currentValue)=>{
            const {fname,lname,phone,email,subject,company,message}= currentValue
            return(

         
        <div className='sign-box'>
            <h1> Send Successfully </h1>
            <h3> First Name :<p>{fname}</p></h3> 
            <h3> Last Name :<p>{lname}</p> </h3>
            <h3> Phone number  :<p>{phone}</p> </h3>
            <h3> Email :<p>{email}</p> </h3>
            <h3>Subject :<p>{subject}</p> </h3>
            <h3>Your Company Name:<p>{company}</p> </h3>
            <h3>Message:<p>{message}</p> </h3>

        </div>
           )
        })}

    </section>
      
    </>
  )
}
