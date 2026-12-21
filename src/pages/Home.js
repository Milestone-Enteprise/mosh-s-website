
import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';

import ServiceCard from '../components/serviceCard';
import { useNavigate } from 'react-router-dom';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Home() {

  const [services, setService] = useState([]);

  const navigate = useNavigate();

  // Main references
  const mainRef = useRef(null);
  const servicesRef = useRef(null);

  // ------------------------------------------------
  // FETCH SERVICES
  // ------------------------------------------------

  useEffect(() => {

    const controller = new AbortController();

    async function getService() {

      try {

        const response = await fetch(
          'https://mosh-wa-errands-backend.mmikeelvis001.workers.dev/api/services',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch services');
        }

        const data = await response.json();

        setService(data.data || []);

      } catch (error) {

        if (error.name !== 'AbortError') {
          console.error(error.message);
        }

      }
    }

    getService();

    return () => controller.abort();

  }, []);


  // ------------------------------------------------
  // HERO ANIMATION
  // ------------------------------------------------

  useLayoutEffect(() => {

    const ctx = gsap.context(() => {

      const heroTimeline = gsap.timeline({
        defaults: {
          ease: 'power3.out'
        }
      });

      heroTimeline
        .from('.hero-label', {
          y: 25,
          opacity: 0,
          duration: 0.8
        })

        .from('.hero h1', {
          y: 60,
          opacity: 0,
          duration: 1
        }, '-=0.5')

        .from('.hero-content > p', {
          y: 30,
          opacity: 0,
          duration: 0.8
        }, '-=0.6')

        .from('.hero-buttons', {
          y: 25,
          opacity: 0,
          duration: 0.7
        }, '-=0.5')

        .from('.hero-stats > div', {
          y: 20,
          opacity: 0,
          stagger: 0.15,
          duration: 0.7
        }, '-=0.4')

        .from('.hero-image', {
          x: 70,
          opacity: 0,
          duration: 1.2
        }, '-=1');

    }, mainRef);

    return () => ctx.revert();

  }, []);


  // ------------------------------------------------
  // RESPONSIVE SCROLL ANIMATIONS
  // ------------------------------------------------

  useLayoutEffect(() => {

    if (!services.length) return;

    const ctx = gsap.context(() => {

      const mm = gsap.matchMedia();

      // ============================================
      // LARGE SCREENS: DESKTOP
      // ============================================

      mm.add('(min-width: 1024px)', () => {

        // Services heading

        gsap.from('.services-section .section-heading', {

          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: '.services-section',
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }

        });


        // Service cards

        gsap.from('.products', {

          x: 100,
          y: 40,
          opacity: 0,

          duration: 1.1,
          stagger: 0.2,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: '.services-container',
            start: 'top 80%',
            end: 'bottom 50%',
            toggleActions: 'play none none reverse'
          }

        });


        // How it works heading

        gsap.from('.how-it-works .section-heading', {

          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: '.how-it-works',
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }

        });


        // How it works steps

        gsap.from('.step', {

          y: 100,
          opacity: 0,
          scale: 0.9,

          duration: 1,
          stagger: 0.25,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: '.steps-container',
            start: 'top 80%',
            end: 'bottom 40%',
            toggleActions: 'play none none reverse'
          }

        });

      });


      // ============================================
      // MEDIUM SCREENS: TABLETS
      // ============================================

      mm.add('(min-width: 600px) and (max-width: 1023px)', () => {

        gsap.from('.services-section .section-heading', {

          y: 50,
          opacity: 0,
          duration: 0.9,

          scrollTrigger: {
            trigger: '.services-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }

        });


        gsap.from('.products', {

          y: 65,
          opacity: 0,

          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',

          scrollTrigger: {
            trigger: '.services-container',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }

        });


        gsap.from('.how-it-works .section-heading', {

          y: 50,
          opacity: 0,
          duration: 0.9,

          scrollTrigger: {
            trigger: '.how-it-works',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }

        });


        gsap.from('.step', {

          y: 60,
          opacity: 0,

          duration: 0.8,
          stagger: 0.2,

          scrollTrigger: {
            trigger: '.steps-container',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }

        });

      });


      // ============================================
      // SMALL SCREENS: MOBILE
      // ============================================

      mm.add('(max-width: 599px)', () => {

        // Mobile animations should be lighter
        // and should avoid large horizontal movement.

        gsap.from('.services-section .section-heading', {

          y: 35,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',

          scrollTrigger: {
            trigger: '.services-section',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }

        });


        gsap.from('.products', {

          y: 45,
          opacity: 0,

          duration: 0.65,
          stagger: 0.12,
          ease: 'power2.out',

          scrollTrigger: {
            trigger: '.services-container',
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }

        });


        gsap.from('.how-it-works .section-heading', {

          y: 35,
          opacity: 0,
          duration: 0.7,

          scrollTrigger: {
            trigger: '.how-it-works',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }

        });


        gsap.from('.step', {

          y: 45,
          opacity: 0,

          duration: 0.65,
          stagger: 0.15,
          ease: 'power2.out',

          scrollTrigger: {
            trigger: '.steps-container',
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }

        });

      });

      return () => mm.revert();

    }, mainRef);

    // Refresh after dynamically loaded service cards render
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();

  }, [services]);


  // ------------------------------------------------
  // EXPLORE SERVICES BUTTON
  // ------------------------------------------------

  const exploreServices = () => {

    servicesRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

  };


  // ------------------------------------------------
  // JSX
  // ------------------------------------------------

  return (

    <div className="home-page" ref={mainRef}>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-label">
            YOUR TIME MATTERS
          </span>

          <h1>
            Your Everyday Errands,
            <span> Handled With Care.</span>
          </h1>

          <p>
            From shopping to parcel delivery,
            we help you complete everyday tasks
            conveniently and reliably.
          </p>

          <div className="hero-buttons">

            <button
              type="button"
              className="primary-btn"
              onClick={() => navigate('/BookErrand')}
            >
              Book an Errand
            </button>

            <button
              type="button"
              className="secondary-btn"
              onClick={exploreServices}
            >
              Explore Services
            </button>

          </div>

          <div className="hero-stats">

            <div>
              <h2>24/7</h2>
              <p>Booking access</p>
            </div>

            <div>
              <h2>4+</h2>
              <p>Service categories</p>
            </div>

            <div>
              <h2>100%</h2>
              <p>Customer focused</p>
            </div>

          </div>

        </div>


        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh groceries ready for shopping"
          />

        </div>

      </section>


      {/* SERVICES SECTION */}

      <section
        className="services-section"
        ref={servicesRef}
      >

        <div className="section-heading">

          <span>WHAT WE DO</span>

          <h2>Services Designed Around You</h2>

          <p>
            Let us handle the little things while you
            focus on what matters most.
          </p>

        </div>


        <div className="services-container">

          {services.map((service) => (

            <div className="products" key={service.id}>

              <ServiceCard service={service} />

            </div>

          ))}

        </div>

      </section>


      {/* HOW IT WORKS */}

      <section className="how-it-works">

        <div className="section-heading">

          <span>SIMPLE PROCESS</span>

          <h2>How QuickErrands Works</h2>

        </div>


        <div className="steps-container">

          <div className="step">

            <h2>01</h2>

            <h3>Choose a Service</h3>

            <p>
              Select the errand you need completed.
            </p>

          </div>


          <div className="step">

            <h2>02</h2>

            <h3>Submit Your Request</h3>

            <p>
              Provide your location and task details.
            </p>

          </div>


          <div className="step">

            <h2>03</h2>

            <h3>Relax and Receive</h3>

            <p>
              Our service team handles your request.
            </p>

          </div>

        </div>

      </section>

    </div>

  );

}

export default Home;
