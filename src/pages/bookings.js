
import React from "react";
import { getBooking,removeBooking } from "../data/bookingData";
import styles from "../styles/booking.module.css";


function Bookings() {
  const [errandBooking, setErrandBooking] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  const handleCancelBooking = (async (id) => {
  try{
    removeBooking(id);
     setErrandBooking((currentBookings) =>
      currentBookings.filter((booking) => booking.id !== id))
    const response = await fetch(`https://mosh-wa-errands-backend.mmikeelvis001.workers.dev/api/cancellederrand/${id}`,{
       method:'DELETE',
       headers:{
         "Authorization": `Bearer ${localStorage.getItem('token')}`,
       },
    })
    const deleted = await response.json();
    console.log(deleted)

    }catch(error){
      throw Error(error)
    }

      console.log(getBooking)

  });




  React.useEffect(() => {
    try {
      async function fetchbooking(){
        try{
              const response = await fetch("https://mosh-wa-errands-backend.mmikeelvis001.workers.dev/api/getbooking", {
                headers:{
                  "Authorization": `Bearer ${localStorage.getItem('token')}`,
                },
              })
              if(!response.ok){
                throw Error(" failed to get your booking. Please try again later!")
              }
              const bookings = await response.json();
              console.log( bookings);
              setErrandBooking(
              bookings.booking
            );
          }catch(error){
            throw Error(error)
          }
      }
        fetchbooking();
    } catch (error) {
      console.error("Error loading bookings:", error);
      setErrandBooking([]);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className={styles.message}>
        Loading your bookings...
      </div>
    );
  }
  return (
    <main className={styles.bookingPage}>
        <header className={styles.header}>
        <div>
          <h1>My Bookings</h1>
          <p>Track and manage your errand requests.</p>
        </div>

        <span className={styles.bookingCount}>
          {errandBooking.length} Bookings
        </span>
      </header>

      {errandBooking.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📋</div>
          <h2>No bookings yet</h2>
          <p>
            You haven't made any errand bookings.
            Your bookings will appear here.
          </p>
        </div>
      ) : ( 
        <>
        <a href={`https://wa.me/${process.env.REACT_APP_WHATSAPP_NUMBER}?text=${encodeURIComponent(process.env.REACT_APP_WHATSAPP_MESSAGE)}`} target="blank"  rel="noopener noreferrer">
          <img className={styles.whatsapp} src={'https://res.cloudinary.com/dpvnxaxv4/image/upload/v1797622801/1280px-WhatsApp_Logo_green.svg.png_x4k09u.png'} alt="whatsapp"/>
        </a>
       <RenderBooking booking ={errandBooking} onCancel={handleCancelBooking}/>
      </>
      )}
    </main>
  );
}

function RenderBooking({booking, onCancel}){
         console.log(process.env.REACT_APP_WHATSAPP_NUMBER);
          console.log(process.env.REACT_APP_WHATSAPP_MESSAGE);
  return(
 <article className={styles.details}>
      {
      booking.map(({
        id,
        errand_type,
        errand_status,
        errand_description,
        pickup_location,
        destination,
        services,
        price
      })=>(
     <section className={styles.container} key={id}>
      <div className={styles.cardHeader}>
        <div>
          <span className={styles.bookingLabel}>
            ERRAND BOOKING
          </span>
          <h2>
            {errand_type}
          </h2>
        </div>

        <span className={styles.status}>
          {errand_status || 'pending'}
        </span>
      </div>

      <p className={styles.description}>
        {errand_description}
      </p>

      <div className={styles.details}>

        <div className={styles.detailItem}>
          <span>Pickup location</span>
          <strong>
            {pickup_location}
          </strong>
        </div>

        <div className={styles.detailItem}>
          <span>Destination</span>
          <strong>
            {destination || "Not provided"}
          </strong>
        </div>

      </div>

      <div className={styles.cardFooter}>
        <button className={styles.cancel} onClick={()=>onCancel(id)}>Cancel</button>
         <span > KSH: <strong className={styles.price}>
          {price }
        </strong></span>     
      </div>
      </section>
        )
      )
   
    }
     </article>
    )
}

export default Bookings;
