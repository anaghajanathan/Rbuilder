import { blue } from '@mui/material/colors'
import React from 'react'
import { RiFacebookFill } from "react-icons/ri";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

function Footer() {
  return (
    
      <div style={{backgroundColor:'purple' ,height:'400px'}} className='d-flex justify-content-center align-text-center text-light'>
       <div className='text-center'>
          <h1>CONTACT US</h1>
          <h5><MdEmail />resumebuilder@gmail.com</h5>
          <h5> <FaPhoneAlt />8980664587</h5>
          <h4> Connect with us </h4>
          <div className='d-flex justify-content-center fs-4 mt-3'>
            <IoLogoWhatsapp  className='me-3'/>
            <IoLogoInstagram className='me-3' />
            <RiFacebookFill  className='me-3'/>

          </div>
          <p> Design & build with ❤️ using react</p>
          

       </div>
      </div>
    
  )
}

export default Footer