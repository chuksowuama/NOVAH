import React, { useState } from "react";
import navData from "../assets/Data";
import { Link } from "react-router-dom";
import { useMediaQuery } from "react-responsive";

const Navigation = () => {
  const mobile = useMediaQuery({ query: "(min-width:275px)" });
  const Laptop = useMediaQuery({ query: "(min-width:1200px)" });
  const [active, setActive] = useState("Home");
  const[openNav,setOpenNav]=useState(false)

  const MobilemenuClass=`z-50 absolute flex flex-col gap-3 border px-5 py-5 top-28 left-0 w-full h-80 bg-primary ${openNav?"flex":"hidden"} `

  return (
    <>
      <nav className=" fixed top-0 left-0 w-full h-30 bg-linear-to-b from-primary to-maintext flex flex-col text-secondary divide-y divide-neutral-500 z-50">
        <div className="flex justify-between items-center px-5 py-3">
          <span className="text-[0.9rem] text-secondary">
            {" "}
            <a href="tel:+2349022542838"><i class="fa-solid fa-phone"> </i> 9022542838</a>
          </span>
          <div className="divide-x divide-neutral-200">
        <Link className="px-2.5 [&>span]:text-secondary [&>span]:text-[0.9rem]">
              <span>Student Portal</span>
            </Link>
            <Link className="px-2.5 [&>span]:text-secondary [&>span]:text-[0.9rem]">
              <span>Parent Portal</span>
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-between px-5 py-5">
          <Link to={"/"}><h2 className="text-yellow-600 font-semibold">NOVAH</h2></Link>
          {!Laptop&&<span onClick={()=>setOpenNav(!openNav)}className="cursor-pointer"><i class={openNav?"fa-solid fa-xmark":"fa-solid fa-bars"}></i></span>} 
          <div className={`${!Laptop?MobilemenuClass:"flex gap-4.5"}`}>
            {navData.map((nav) => (
              <span>
                {Laptop && nav.name !== "Apply Now" ? (
                  <Link to={nav.path} onClick={() => {setActive(nav.name);setOpenNav(false)}}>
                    <p
                      className={`${active === nav.name ? "underline underline-offset-4 text-button hover:text-tertiary" : ""}`}
                    >
                      {nav.name}
                    </p>
                  </Link>
                ) : (
                  !Laptop && (
                    <Link to={nav.path} onClick={() => {setActive(nav.name);setOpenNav(false)}}>
                      <p className={mobile && nav.name==="Apply Now"?"pl-1 bg-button text-maintext font-bold inline-block mt-6 w-full":""}>{nav.name}</p>
                    </Link>
                  )
                )}
              </span>
            ))}
          </div>
          {
            Laptop && <Link to={"/Apply Now"}>
            <button  className="cursor-pointer p-1.5 rounded-b-sm bg-button text-maintext text-[0.9rem] font-bold">Apply Now</button>
          </Link>
          }
        </div>
      </nav>
    </>
  );
};

export default Navigation;
