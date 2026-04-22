import React from 'react'
import king from "../assets/IconicPlayer/virat.jpg"
import king2 from "../assets/IconicPlayer/abd.jpg"
import king3 from "../assets/IconicPlayer/Chris Gayle.jpg"

function IconicPlayers() {
  return (
    <section id="Iconic Players" className="bg-gradient-to-r from-black via-red-900 to-black text-white py-16">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-extrabold hover:text-red-600 mb-10 md:text-6xl text-center">
          RCB <span className='text-red-500'>Iconic Players</span>
        </h2>

        {/* GRID START */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* TEXT */}
          <div>
            <h1 className="text-4xl hover:text-red-600 font-bold">
              Virat <span className="text-red-500">Kohli</span> (#18)
            </h1>
<p className="text-gray-300 leading-7 text-xl mt-6">

  🔢 <span className="text-white font-semibold">Jersey Number:</span> #18  
  <br />
  ⭐ <span className="text-white font-semibold">Tag:</span> King Kohli
  <br />
  🏏 <span className="text-white font-semibold">Loyalty:</span> Played only for RCB since 2008  

  <br /><br />

  🏆 <span className="text-white font-semibold">Achievements:</span>  
  Orange Cap winner (2016,2024), led RCB to IPL Final (2016), multiple centuries  

  <br /><br />

  📊 <span className="text-white font-semibold">Records:</span>  
  Highest run scorer in IPL history (9000+ runs),  
  Most runs in a single IPL season (973 runs in 2016),  
  Most centuries for RCB  

  <br /><br />

  Virat Kohli is the heart and soul of Royal Challengers Bangalore. 
  His passion, consistency, and unmatched loyalty have made him the most iconic player in RCB history. 
  He is not just a player but an emotion for millions of fans worldwide.

</p>
          </div>

          {/* IMAGE */}
          <div className="flex justify-center mb-22">
            <img
              src={king}
              alt="virat kohli"
              className="w-[600px] h-[600px] object-cover bg-white rounded-xl p-4 hover:scale-110 transition duration-300"
            />
          </div>

        </div>
        <div className="grid md:grid-cols-2 gap-10 items-center">
             <div className="flex justify-center">
            <img
              src={king2}
              alt="virat kohli"
              className="w-[600px] h-[600px] object-cover bg-white rounded-xl p-4 hover:scale-110 transition duration-300"
            />
          </div>

          {/* TEXT */}
          <div>
            <h1 className="text-4xl hover:text-red-600 font-bold">
              AB <span className="text-red-500">de Villiers</span> (#17)
            </h1>
<p className="text-gray-300 leading-7 text-xl mt-6">

  🔢 <span className="text-white font-semibold">Jersey Number:</span> #17  
  <br />
  ⭐ <span className="text-white font-semibold">Tag:</span>Mr. 360 
  <br />
  🏏 <span className="text-white font-semibold">Loyalty:</span> One of RCB’s most iconic players (2011–2021)  

  <br /><br />

  🏆 <span className="text-white font-semibold">Achievements:</span>  
  Multiple match-winning innings, fastest 50s & 100s in IPL,  
  key player in RCB’s 2016 final run  

  <br /><br />

  📊 <span className="text-white font-semibold">Records:</span>  
  Known as “Mr. 360” for playing shots all around the ground,  
  one of the highest strike rates in IPL history,  
  countless finishes under pressure for RCB  

  <br /><br />

  AB de Villiers is one of the most explosive and innovative batters in cricket history. 
  His ability to play shots in every direction made him a nightmare for bowlers. 
  With unforgettable innings and match-winning performances, ABD became a fan favorite 
  and a true legend of Royal Challengers Bangalore.

</p>
          </div>

       

        </div>
           <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* TEXT */}
          
          <div className='mt-10'>
            <h1 className="text-4xl hover:text-red-600 font-bold">
             Chris  <span className="text-red-500">Gayle</span> (#333)
            </h1>
<p className="text-gray-300 leading-7 text-xl mt-6">

  🔢 <span className="text-white font-semibold">Jersey Number:</span> #333  
  <br />
  ⭐ <span className="text-white font-semibold">Tag:</span>Universe Boss 
  <br />
  🏏 <span className="text-white font-semibold">Loyalty:</span> One of RCB’s most explosive players (2011–2017)  

  <br /><br />

  🏆 <span className="text-white font-semibold">Achievements:</span>  
  Orange Cap winner (2011, 2012), fastest century in IPL history,  
  match-winner in multiple seasons  

  <br /><br />

  📊 <span className="text-white font-semibold">Records:</span>  
  Highest individual score in IPL history (175*),  
  most sixes in IPL, one of the most destructive T20 batters ever  

  <br /><br />

  Chris Gayle, known as the "Universe Boss", is one of the most powerful 
  and entertaining players in cricket history. His fearless batting and 
  ability to hit massive sixes made him a nightmare for bowlers. 
  Gayle’s unforgettable performances brought excitement and dominance to RCB, 
  making him a true icon of the franchise.

</p>
          </div>

          {/* IMAGE */}
          <div className="flex justify-center mb-10 mt-14">
            <img
              src={king3}
              alt="Chris Gayle"
              className="w-[600px] h-[600px] object-cover bg-white rounded-xl p-4 hover:scale-110 transition duration-300"
            />
          </div>

        </div>
   

      </div>
    </section>
    
  )
}

export default IconicPlayers