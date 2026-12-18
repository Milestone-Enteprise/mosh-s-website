//const storage= 'errandsstorage'

export function generateBookingId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function getBooking() {
 const bookings = JSON.parse(localStorage.getItem('booking')) || [];

 if (!Array.isArray(bookings)) {
  return [];
 }

 return bookings.flatMap((booking) => {
  if (
   booking &&
   typeof booking === "object" &&
   !booking.errand &&
   Object.keys(booking).every((key) => /^\d+$/.test(key))
  ) {
   return Object.values(booking);
  }

  return [booking];
 });
}

export function saveBooking(booked){
 
  const prevBooking = getBooking()
 const data = Array.isArray(booked) ? booked : [];
 const updatedBooking = [...prevBooking,data]
  console.log(prevBooking)
 
 localStorage.setItem('booking', JSON.stringify(updatedBooking));

}

/*export function addBooking(booking){
 saveBooking([...getBooking(), booking]);
}*/

export function removeBooking(product){
 const bookings = getBooking();
 const newBooking = bookings.filter((item) => item && item.id !== product);
 localStorage.setItem('booking', JSON.stringify(newBooking));
}