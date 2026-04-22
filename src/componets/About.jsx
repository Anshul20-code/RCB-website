import React from 'react'
import fanImg from "../assets/fanbase.jpg";
import lossImg from "../assets/2016.jpg";
import winImg from "../assets/2025.jpg"

function About() {
  return (
<section  id = "about"className="bg-gradient-to-r from-black via-red-900 to-black text-white py-16 flex justify-between">

  {/* ✅ SINGLE CENTER WRAPPER */}
  <div className="max-w-6xl mx-auto px-6">

    {/* Heading */}
    <h2 className="text-5xl font-extrabold hover:text-red-600 mb-10 md:text-6xl text-center">
      History of <span className='text-red-500'>RCB</span>
    </h2>

    {/* 🔴 FANBASE */}
    <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
      
      <div>
        <h1 className="text-4xl hover:text-red-600 font-bold">
          Massive <span className="text-red-500">Fanbase</span>
        </h1>

        <p className="text-gray-300 leading-7 text-2xl font-semibold mt-6">
      Royal Challengers Bengaluru is known for having one of the biggest 
  and most loyal fanbases in the IPL. Despite ups and downs, fans 
  have always supported the team with passion and energy.
  <br />
  <br /> 
  
  With millions of supporters worldwide, RCB represents not just a team 
  but an emotion that connects fans through the spirit of "Play Bold".
        </p>

        <button className="mt-6 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold text-white">
          Join Fanbase
        </button>
      </div>

      <div className="flex justify-center">
        <img
          src={fanImg}
          alt="fanbase"
          className="w-[650px] h-[450px] object-cover border-4 border-black hover:scale-110 transition duration-300"
        />
      </div>

    </div>

    {/* 🔴 2026 */}
    <div className="grid md:grid-cols-2 gap-10 items-center mb-20">

      <div className="flex justify-center order-2 md:order-1">
        <img
          src={lossImg}
          alt="2016"
          className="w-[650px] h-[450px] object-cover border-4 border-black hover:scale-110 transition duration-300"
        />
      </div>

      <div className="order-1 md:order-2">
        <h1 className="text-4xl hover:text-red-600 font-bold">
          2016 Final <span className="text-red-500">Heartbreak</span>
        </h1>

        <p className="text-gray-300 leading-7 text-2xl font-semibold mt-6">
          In 2016, RCB reached the IPL final after an incredible season led by 
          Virat Kohli. However, the team faced a heartbreaking loss.
        </p>
      </div>

    </div>


    <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
      
      <div>
        <h1 className="text-4xl hover:text-red-600 font-bold">
          Winning <span className="text-red-500">Moment</span>
        </h1>
<p className="text-gray-300 leading-7 text-2xl font-semibold mt-6">
  In 2025, Royal Challengers Bengaluru finally achieved their dream 
  after 18 long years of waiting by winning their first IPL trophy. 
  It was a historic and emotional moment for the team and millions of 
  loyal fans around the world. 
<br />
<br />
  The victory was not just about lifting the trophy, but about proving 
  resilience, belief, and the spirit of "Play Bold". Every fan celebrated 
  this moment with pride, making it one of the most unforgettable chapters 
  in IPL history.
</p>

      </div>

      <div className="flex justify-center">
        <img
          src={winImg}
          alt="fanbase"
          className="w-[650px] h-[450px] object-cover border-4 border-black hover:scale-110 transition duration-300"
        />
      </div>

    </div>
  </div>


</section>
  )
}

export default About