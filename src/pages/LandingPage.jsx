import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div>
      <section className='container-fluid first' style={{ width: '100%', height: '450px', backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/034/343/214/non_2x/group-of-business-people-discussing-business-plan-at-meeting-table-in-office-photo.jpg')", backgroundAttachment: 'fixed', backgroundPosition: 'top', backgroundSize: 'cover' }}>

        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 shadow border py-5 rounded my-5 text-center " style={{ backgroundColor: "rgb(255,255,255,0.3)" }} >
            <h3>Designed to get hired .</h3>
            <h4>Your skills , your story your next job - all in one .</h4>
            <Link to={'/resume'}>
              <button className='btn btn-primary'>Make your Resume</button>
            </Link>

          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>

      <section className='tools'>
        <h1 className='text-center'>Tools</h1>
        <div className='row align-items center' >
          <div className='tool-content col-12 col-md-6 p-5' >
          <h4>Resume</h4>
          <p> Create unlimited new resume and easily edit them afterwards</p>

          <h4> cover letter</h4>
           <p> easily write professional cover letters. </p>

          <h4>jobs</h4>
           <p> automatically receive new and relevant  job posting </p>

          <h4> application</h4>
           <p> effortslessly manage and trak your job applications in an orangized manner</p>
           </div>

          <div className='tool-image col-12 col-md-6'>
            <img src="https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/257338339/original/0ffcc4386ca47ba43ef83fca5ae6cf5ee2102b4b/create-professional-resume-or-modern-cv-template.jpg" alt="no image" />
            </div>

        </div>
      </section>

      <section className='container-fluid first' style={{ width: '100%', height: '450px', backgroundImage: "url('https://professional.dce.harvard.edu/wp-content/uploads/sites/9/2015/11/great-workplace-communication.jpg')", backgroundAttachment: 'fixed', backgroundPosition: 'top', backgroundSize: 'cover' }}>
 
      </section>

       <section className='tools'>
        <h1 className='text-center'>Testimonial</h1>
        <div className='row align-items center' >
          <div className='tool-content col-12 col-md-6 p-5' >
          <h2>Trusted by professionals worldwide</h2>
          <h4> Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam maxime vero unde sequi tempore corporis facilis repellat praesentium quam vitae modi illum dolorum quidem deleniti ipsum, assumenda quo minima itaque?</h4>
          <h4>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo animi ullam cumque deserunt, repudiandae reprehenderit voluptas ipsam fuga consequatur deleniti nobis reiciendis adipisci alias? Assumenda, et. Similique molestiae numquam id.</h4>

           </div>

          <div className='tool-image col-12 col-md-6 p-5'>
            <div className='row'>
              <div className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShEeYbTe8TxtgP5npbMVDmx0LAINKYpA3Mf3xgXchiHiOzUBNv0N1WKOaShFjWfGwVM-E&usqp=CAU" alt="" />
              </div>
              <div className=" col-3">
                <img className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>
              <div  className=" col-3">
                <img  className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_CffUsRH2_YzLMpGjviV4s9dOH0fikpbwRdSFU8SDOs3D3W8Emr3lmwRR7p1x5r93uQ&usqp=CAU" alt="" />
              </div>

            </div>
            </div>

        </div>
      </section>
    
    </div>


  )
}

export default LandingPage