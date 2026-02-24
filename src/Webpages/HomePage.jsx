import React from "react";
import { Link, useLocation } from "react-router-dom";
import HeroImg2 from "../assets/imgi_16_about-ts-768x819.webp";
import { facilities } from "../assets/Data";
import CTA from "../assets/imgi_14_back-school-background-with-books-pencils-apple-white-table_130265-2363.webp"
import { whyChooseUS } from "../assets/Data";

const HomePage = () => {
  const location = useLocation();

  

  return (
    <>
      {location.pathname === "/" && (
        <main className="p-3 lg:mt-60">
          {/* 1. About*/}
          <section className="relative flex flex-col gap-5 py-2.5">
            <div className="grid lg:grid-cols-2 w-full sm:gap-1 lg:px-20 lg:gap-6">
              <img
                src={HeroImg2}
                alt="Hero"
                className="md:w-full lg:h-120 lg:mt-20 shadow-lg sm:order-2 lg:order-1"
              />
              <div className="lg:w-150 lg:pl-5 sm:pl-0 sm:order-1 lg:order-2 ">
                <div>
                  <h3 className="text-texttitle2 text-tertiary">Welcome to </h3>
                  <h1 className="text-texttitle1 text-primary"><span className="underline underline-offset-9 text-primary decoration-tertiary"> NOVAH</span> SCHOOL</h1>
                </div>
                <div className="flex flex-col md:gap-4 lg:gap-6 [&>p]:text-textbody [&>p]:text-maintext [&>p>span]:font-bold">
                  <span className=" mt-2.5 font-semibold text-primary">
                  Novah is an all-inclusive school located in Ikorodu Agric, Lagos, committed to providing quality education in a safe and supportive environment.
                  </span>
                  <p>
                    Novah School is not just one school, it is a network of
                    excellence across Lagos, offering world-class education for
                    every stage of your child’s journey.
                  </p>
                  <p>
                    <span>Early Years & Primary:</span> Nurturing young minds in
                    serene Ilupeju, our Early Years program unlocks curiosity,
                    while our Primary curriculum lays a strong foundation for
                    success.
                  </p>
                  <p>
                    <span>Secondary & College:</span> Our dynamic Ikeja and
                    Allen Avenue campuses boast cutting-edge facilities that
                    ignite creativity and collaboration. Spacious fields and
                    dedicated common areas promote well-being and connection
                  </p>
                  <p>
                    <span>Convenience & Quality:</span> Wherever your child
                    learns, expect a safe, secure environment and easily
                    accessible locations within the Lagos mainland.
                  </p>
                  <p>
                    <span>Novah School:</span> Where a world-class education
                    awaits.
                  </p>
                </div>
              </div>
            </div>
            <button className="relative right-0 w-40  mt-2 bg-primary text-white px-6 py-3 rounded-md lg:ml-auto">
              About Us
            </button>
          </section>
          {/* 2. Why Choose Us */}
           <section className="py-16 bg-gray-100 px-6">
           <h2 className="text-primary text-texttitle2 font-bold text-center mb-8">Why Choose Us</h2>
            <div className="grid md:grid-cols-4 gap-6">
          {whyChooseUS.map(
            (item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow text-center">
                <i className={`text-3xl text-tertiary ${item.icon}`}></i>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm mt-2">{item.desc}</p>
              </div>
            )
          )}
        </div>
      </section>
        {/* 3. Admissions CTA */}
      <section className=" relative w-full h-90 text-secondary">
        <img src={CTA} alt="Admissions CTA" className="mx-auto mb-4 w-full h-full object-cover brightness-50" />
         <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center sm:w-full">
          <h2 className="text-3xl font-bold mb-4">Admissions Open</h2>
        <p className="mb-6">Enroll your child for the new academic session.</p>
        <Link to="/admissions"  className=" py-3 px-3.5 bg-button  hover:text-tertiary text-maintext font-bold inline-block mt-6">
          Start Application
        </Link>
         </div>
      </section>

      {/* 4. Facilities Preview */}
      <section className="py-16 px-6 bg-white">
  <h2 className="text-3xl font-bold text-center mb-4">Our Facilities</h2>
  <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
    Our campus is equipped with modern facilities designed to support academic excellence,
    creativity, and the overall development of every student.
  </p>

  <div className="grid md:grid-cols-4 gap-6 text-center">
    {facilities.map((facility, index) => (
      <div
        key={index}
        className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition"
      >
        <img src={facility.img} alt={facility.title} className="w-full h-40 object-cover mb-4 rounded" />
        <h3 className="text-lg font-semibold mb-2">{facility.title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {facility.desc}
        </p>
      </div>
    ))}
  </div>

  <div className="text-center mt-8">
    <Link
      to="/facilities"
      className="inline-block text-primary font-semibold hover:underline"
    >
      View All Facilities →
    </Link>
  </div>
</section>
       {/* 5. News & Events Preview */}
      <section className="py-16 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">News & Events</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map((item) => (
            <div key={item} className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold mb-2">School Event {item}</h3>
              <p>Brief description of the event.</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/news" className="text-blue-600 font-semibold">
            View All News →
          </Link>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">Gallery</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {[1,2,3,4,5,6].map((img) => (
            <div key={img} className="h-24 bg-gray-300 rounded"></div>
          ))}
        </div>
        <Link to="/gallery" className="inline-block mt-6 text-blue-600 font-semibold">
          View Full Gallery →
        </Link>
      </section>
        </main>
      )}
    </>
  );
};

export default HomePage;
