import React from "react";
import { Link, useLocation } from "react-router-dom";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import HeroImg from "../assets/hero-school.jpg";
import HeroImg2 from "../assets/imgi_32_Oyesanya.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HeroSection = () => {
  const location = useLocation();

  return (
    <>
      <div className="flex flex-col">
        {location.pathname !== "/" ? (
          <div className="bg-linear-to-b from-maintext to-primary flex justify-center items-center h-100">
            <div className="text-center">
              <h3 className="text-button">page Header</h3>
              <h1 className="text-secondary">Hero Section</h1>
              <p>There will be a random text here</p>
            </div>
          </div>
        ) : (
          <div>
            <Swiper
              effect={"fade"}
              navigation={true}
              pagination={{
                clickable: true,
              }}
              modules={[EffectFade, Navigation, Pagination]}
              className="w-full sm:h-150 lg:h-170"
            >
              <SwiperSlide className="mt-20">
                <img
                  src={HeroImg}
                  className="w-full h-full object-cover brightness-50"
                />
                <div className="text-center absolute sm:top-1/2 lg:top-48 left-1/2 -translate-y-1/2 -translate-x-1/2 w-full ">
                  <p className="text-tertiary text-texttitle2 font-bold">Hello there!</p>
                  <h3 className="text-secondary text-texttitle1 font-bold">
                    WELCOME TO NOVAH <br /> PRIMARY AND SECONDARY SCHOOL
                  </h3>
                  <p className="text-textbody text-secondary">
                    Our Mission is to empower the pupils to pursue a passion for
                    acquiring knowledge, <br /> lead lives of integrity, be
                    self-motivated and socially responsible citizens of the
                    world
                  </p>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        )}
        {location.pathname === "/" ? (
          <div
            className=" lg:absolute z-40  lg:-bottom-65  lg:left-1/2 transform lg:-translate-x-1/2 grid md:grid-cols-3 w-full
         sm:gap-3.5 lg:gap-3.5 [&>div]:bg-secondary broder sm:p-5 lg:px-18 "
          >
            <div className="rounded-md shadow-sm relative ">
              <img src={HeroImg2} alt="" className="w-full h-92 brightness-50 hover:brightness-40" />
              <span className="absolute top-30 left-0.5 w-20  h-1 bg-tertiary"></span>
               <h1 className="absolute top-35 left-0.5 text-white font-bold">EARLY YEARS</h1>
                <Link to="/academics" className="absolute top-40 right-2  text-tertiary font-semibold">
                 <i className="fa fa-arrow-right font-extrabold text-3xl"></i>
                </Link>
              <div className="absolute bottom-3.5 bg-secondary sm:min-w-52 lg:max-w-60 left-1/2 -translate-x-1/2 p-1.5">
                Spark a love for learning through play-based experiences that
                lay the foundation for future academic success.
              </div>
            </div>

            <div className="rounded-md shadow-sm relative ">
              <img src={HeroImg2} alt="" className="w-full h-92 brightness-50 hover:brightness-40" />
              <span className="absolute top-30 left-0.5 w-20  h-1 bg-tertiary"></span>
               <h1 className="absolute top-35 left-0.5 text-white font-bold">PRIMARY</h1>
                <Link to="/academics" className="absolute top-40 right-2  text-tertiary font-semibold">
                 <i className="fa fa-arrow-right font-extrabold text-3xl"></i>
                </Link>
              <div className="absolute bottom-3.5 bg-secondary sm:min-w-52 lg:max-w-60 left-1/2 -translate-x-1/2 p-1.5">
                Empower your child to excel in diverse subjects and discover their passions through our engaging and challenging secondary program.
              </div>
            </div>
            
            <div className="rounded-md shadow-sm relative ">
              <img src={HeroImg2} alt="" className="w-full h-92 brightness-50 hover:brightness-40" />
              <span className="absolute top-30 left-0.5 w-20  h-1 bg-tertiary"></span>
               <h1 className="absolute top-35 left-0.5 text-white font-bold">SECONDARY</h1>
                <Link to="/academics" className="absolute top-40 right-2  text-tertiary font-semibold">
                 <i className="fa fa-arrow-right font-extrabold text-3xl"></i>
                </Link>
              <div className="absolute bottom-3.5 bg-secondary sm:min-w-52 lg:max-w-60 left-1/2 -translate-x-1/2 p-1.5">
                Empower your child to excel in diverse subjects and discover their passions through our engaging and challenging secondary program.
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  );
};

export default HeroSection;
