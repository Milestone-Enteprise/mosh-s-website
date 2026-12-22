import React from "react";
import styles from '../styles/bookerrands.module.css'

import { services } from "../data/services";
import { saveBooking,generateBookingId} from "../data/bookingData";
import {useNavigate} from 'react-router-dom';
import gsap from "gsap";




function logo(overLay, submitted, navigate){
    const overlay = overLay.current;
    if (!overlay) return;
    const targetScale = Math.min(
        4,
        window.innerWidth / overlay.offsetWidth,
        window.innerHeight / overlay.offsetHeight
    );

    gsap.set(overlay, {
        opacity: 0,
        scale: 0.12,
        xPercent: -50,
        yPercent: -50,
        position: "fixed",
        left: "50%",
        top: "50%",
        zIndex: 9999,
        pointerEvents: "none"
    });

    const tl = gsap.timeline({
        onComplete: () => {
            gsap.set(overlay, {
                opacity: 0,
                scale: 0.12
            });
            submitted.current = false;
            navigate('/yourErrands');
        }
    });

    tl.to(overlay, {
        opacity: 1,
        scale: targetScale,
        duration: 3,
        ease: "power1.inOut",
        delay: 0.2,
    })

}


function Errands(){
const navigate = useNavigate()
  const [formData, setFormData] = React.useState({
    fullName: "",
    phone: "",
    service: "",
    pickup: "",
    destination: "",
    date: "",
    description: ""
  });

const submitted = React.useRef(false);

React.useEffect(()=>{
    localStorage.setItem('errand', JSON.stringify(formData));
},[formData])

const overLay = React.useRef(null);

React.useLayoutEffect(() => {
    const overlay = overLay.current;
    if (overlay) {
        gsap.set(overlay, {
            opacity: 0,
            scale: 0.12,
            pointerEvents: "none"
        });
    }
    return () => gsap.killTweensOf(overlay);
}, []);

const selectedService = services.find((item) => {
  return item.taskType === formData.service;
});

const estimatedPrice = selectedService
  ? selectedService.price
  : 0;


  // Handle input changes
  function handleChange(event) {

    const { name, value } = event.target;

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }));

  }

  // Handle form submission
async function handleSubmit(event) {
    event.preventDefault();

    if (submitted.current) {
        return;
    }

    try{
    if (!selectedService) {
      return;
    }

    submitted.current = true;
    await postBooking();

    const booked=[{
        id: generateBookingId(),
        errand: selectedService.taskType,
        pickUp:formData.pickup,
        destination:formData.destination,
        price: estimatedPrice,
        description:formData.description,
        status:'confirmed',
    }]
    saveBooking(booked);
    logo(overLay,submitted,navigate);

}catch(error){
     submitted.current = false;
     alert (error)
   }
}
// ------------------------------------------------ gsap product containing the mosh wa errand details and overlay --------------------------------


 async function postBooking(){

       const id = generateBookingId();
        const errand = selectedService.taskType;
        const name = formData.fullName;
        const phone = formData.phone;
        const pickUp =formData.pickup;
        const destination =formData.destination;
        const description =formData.description;  
    try{
        const response = await fetch("https://mosh-wa-errands-backend.mmikeelvis001.workers.dev/api/bookederrand",{
            method:'POST',
            headers:{
                "Content-Type":"application/json",
                "Authorization": `Bearer ${localStorage.getItem('token')}`,
            },
            body: JSON.stringify({id,errand,name,phone,pickUp,destination,description})
        })
        if(!response.ok){
            throw new Error('the booking was not sent');

        }
        const feedback = await response.json();
        console.log(feedback.message);
    }catch(error){
        throw Error(error);
    }
}


  // Booking confirmation

return(
  <section className={styles.bookingLayout}>
        <aside className={styles.intro}>
            <span className={styles.eyebrow}>
                SIMPLE. FAST. RELIABLE.
            </span>

            <h1>
                Mosh wa Errands
            </h1>

            <p>
                More Time for What Matters
            </p>

            <div className={styles.benefits}>
                <div>📦 Parcels </div>
                <div> 🍒 Groceries </div>
                <div> 🛒 Shopping </div>
                 <div> 📆 Appointments </div>
            </div>

            <div className={styles.support}>
                <span>NEED ASSISTANCE?</span>
                <h3>We're here to help.</h3>
                <p>Book your errand today.</p>
            </div>
        </aside>

        <div className={styles.formCard}>

            <div className={styles.formHeading}>
                <h1>Book Your Errand</h1>
            </div>

            <form onSubmit={handleSubmit} >
                <div className={styles.formGroup}>
                    <label>Type of Errand</label>
                    <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    >
                    <option value="">Select a service</option>
                    {services.map((item) => (
                        <option key={item.id} value={item.taskType}>
                        {item.taskType}
                        </option>
                    ))}

                    </select>
                </div>
                <div className={styles.formGroup}>
                    <label>Full Name</label>
                    <input
                        type="text"
                        value={formData.fullName}
                        name="fullName"
                        minLength={4}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Phone number</label>
                    <input
                        type="tel"
                        value={formData.phone}
                        name="phone"
                        minLength={10}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        required
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Errands Location</label>
                    <input
                        type="text"
                        value={formData.pickup}
                        name="pickup"
                        onChange={handleChange}
                        placeholder="Enter the location for the Errand"
                        required
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Destination</label>
                    <input
                        type="text"
                        value={formData.destination}
                        name='destination'
                        onChange={handleChange}
                        placeholder="Where should we deliver?"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Preferred Date & Time</label>
                    <input type="datetime-local" 
                        value={formData.date}
                        name="date"
                        onChange={handleChange}
                    required />
                </div>

                <div className={styles.formGroup}>
                    <label>Errand Description</label>
                    <textarea
                        rows="5"
                        value={formData.description}
                        name="description"
                        onChange={handleChange}
                        placeholder="Tell us more about your errand..."
                        required
                    />
                </div>

                <div className={styles.price}>
                    <div>
                        <span>Estimated starting fee</span>
                        <h2>{estimatedPrice}</h2>
                    </div>
                    <span className={styles.priceLabel}>
                        Starting price
                    </span>
                </div>

                <button type="submit">
                    Confirm Booking <span>→</span>
                </button>

                <p className={styles.terms}>
                    By booking, you agree to our terms of service.
                </p>

            </form>
        </div>
        <img  className={styles.overlay} src={'https://res.cloudinary.com/dpvnxaxv4/image/upload/v1797524327/Screenshot_2026-12-17_182659_c4rnrl.png'} alt="company logo" ref={overLay}/>
    </section>
    )

 
}



export default Errands;