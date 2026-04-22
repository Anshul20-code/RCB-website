import React from "react";
import img1 from "../assets/Team-section/Rajat patidar.jpg";
import img2 from "../assets/Team-section/virat.jpg";
import img3 from "../assets/Team-section/jacob Bethell.jpg";
import img4 from "../assets/Team-section/krunal Pandya.jpg";
import img5 from "../assets/Team-section/solt.jpg";
import img6 from "../assets/Team-section/jitesh Sharma.jpg";
import img7 from "../assets/Team-section/Bhuvneshwar Kumar.jpg";
import img8 from "../assets/Team-section/Josh Hazlewood.jpg";
import img9 from "../assets/Team-section/Tim David.jpg";
import img10 from "../assets/Team-section/Devdutt Padikkal.jpg";
import img11 from "../assets/Team-section/Romario Shepherd.jpg";
import img12 from "../assets/Team-section/Suyash Sharma.jpg";


function Team() {
  const players = [
    {
      name: "Rajat Patidar",
      role: "Batter  C",
      img: img1,
    },
    {
      name: "Virat Kohli",
      role: "Batter",
      img: img2,
    },
    {
      name: "Jacob Bethell",
      role: "All-Rounder",
      img: img3,
    },
    {
      name: "Krunal Pandya",
      role: "All-Rounder",
      img: img4,
    },
    {
      name: "Salt",
      role: "Batter",
      img: img5,
    },
      { name: "Jitesh Sharma", role: "Wicketkeeper", img: img6 },
  { name: "Bhuvneshwar Kumar", role: "Bowler", img: img7 },
  { name: "Josh Hazlewood", role: "Bowler", img: img8 },
  { name: "Tim David", role: "All-Rounder", img: img9 },
  { name: "Devdutt Padikkal", role: "Batter", img: img10},


  { name: "Romario Shepherd", role: "All-Rounder", img: img11 },
  { name: "Suyash Sharma", role: "Bowler", img: img12 },
  // { name: "Yash Dayal", role: "Bowler", img: img15 },
  ];

  return (
    <section
      id="team"
      className="bg-gradient-to-r from-black via-red-900 to-black text-white py-16"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-center  mb-12 hover:text-red-500">
          RCB <span className="text-red-500">Squad</span> 
        </h1>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-10">
          {players.map((player, index) => (
            <div
              key={index}
              className="text-center hover:scale-105 transition duration-300"
            >
              <img
                src={player.img}
                alt={player.name}
                className="mx-auto h-[220px] object-contain"
              />

              <h3 className="text-xl font-bold mt-4">{player.name}</h3>
              <p className="text-gray-300">{player.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
