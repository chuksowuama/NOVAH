import HomePage from "../Webpages/HomePage";
import library from "../assets/imgi_140_photo-nov-14-2025-3-09-16-pm.webp";
import Lab from "../assets/imgi_185_1620924036.sciencelab_2-Copy.webp";
import playGround from "../assets/imgi_103_kids-playground-flooring.webp";
import ICTRoom from "../assets/imgi_117_gm3.webp"

const navData = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Academics",
    path: "/academics",
  },
  {
    id: 4,
    name: "Admissions",
    path: "/admissions",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
  {
    id: 6,
    name: "Apply Now",
    path: "",
  },
];

export default navData;


// HomePage UI DATAS
export const whyChooseUS = [
  {
    icon:"fa fa-chalkboard-teacher",
    title: "Qualified Teachers",
    desc: "Our experienced and certified educators are dedicated to guiding students with modern teaching methods and personal attention.",
  },
  {
    icon:"fa fa-shield-alt",
    title: "Safe Environment",
    desc: "We provide a secure and supportive atmosphere where students feel protected, respected, and motivated to learn.",
  },
  {
    icon:"fa fa-building",
    title: "Modern Facilities",
    desc: "Our classrooms, laboratories, and ICT centers are equipped with up-to-date resources that enhance effective learning.",
  },
  {
    icon:"fa fa-heart",
    title: "Strong Values",
    desc: "We instill discipline, integrity, and respect in every student, preparing them to become responsible citizens.",
  },
];

export const facilities=[
      {
        img:library,
        title: "Library",
        desc: "A well-stocked library providing a wide range of academic resources that encourage reading, research, and independent learning."
      },
      {
        img:Lab,
        title: "Science Laboratory",
        desc: "Fully equipped laboratories that enable students to conduct experiments and develop practical scientific knowledge."
      },
      { 
        img:ICTRoom,
        title: "ICT Room",
        desc: "Modern computer laboratories designed to enhance digital literacy and prepare students for technology-driven learning."
      },
      {
        img:playGround,
        title: "Playground & Sports",
        desc: "Safe and spacious recreational areas that promote physical fitness, teamwork, and healthy competition."
      }
    ]

