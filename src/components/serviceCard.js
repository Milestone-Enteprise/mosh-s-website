import * as React from 'react';


function ServiceCard({ service }) {
  return (
    <div className="service-card">

      <div className="service-icon">
        <img className='service-icon' src={service.service_image} alt="product"/>
      </div>

      <h3>{service.service}</h3>

      <p>{service.servicesdetails}</p>

      <h4>Ksh: {service.price}</h4>

      <button type="button">
        Learn More →
      </button>

    </div>
  );
}

export default ServiceCard;
