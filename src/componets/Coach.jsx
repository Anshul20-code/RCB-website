import React from "react";
import coach1 from "../assets/Coach-section/andy-flower.png";
import coach2 from "../assets/Coach-section/dinesh-karthik.png";
import coach3 from "../assets/Coach-section/mo-bobat.png";
import coach4 from "../assets/Coach-section/omkar-salvi.png";
import coach5 from "../assets/Coach-section/tamara-zweck.png";
import coach6 from "../assets/Coach-section/navnita-gautam.png";
function Coach() {
  const coaches = [
  { name: "Andy Flower", img: coach1 },
  { name: "Dinesh Karthik", img: coach2 },
  { name: "Mo Bobat", img: coach3 },
  { name: "Omkar Salvi", img: coach4 },
  { name: "Tamara Zweck", img: coach5 },
  { name: "Navnita Gautam", img: coach6 },
  ];

  return (
    <section id="coach" className="bg-gradient-to-r from-black via-red-900 to-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
          RCB <span className="text-red-500">Coaches</span>
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
          {coaches.map((coach, index) => (
            
            <div
              key={index}
                className="text-center hover:scale-105 transition duration-300 "
            >
              
              <img
                src={coach.img}
                alt={coach.name}
                className="mx-auto h-[220px] object-contain bg-white rounded-xl p-4 inline-block"
              />

              <h3 className="text-lg md:text-xl font-bold mt-4">
                {coach.name}
              </h3>


            </div>

          ))}
        </div>
      </div>
    </section>
  );
}

export default Coach;