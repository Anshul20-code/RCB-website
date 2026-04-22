import img from "../assets/winning.jpg";

function Home() {
  return (
<section className="bg-gradient-to-r from-black via-red-900 to-black text-white py-16 flex justify-between">
      
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight hover:text-red-600">
            Royal Challengers <span className="text-red-500">Bangalore</span>
          </h1>

          <p className="mt-6 text-gray-300 text-2xl font-semibold font-light">
           Royal Challengers Bengaluru is one of the most popular teams in the IPL, known for its bold gameplay and iconic players.
The team has built a massive fanbase over the years, making it one of the most loved franchises in cricket.
RCB represents passion, energy, and the spirit of “Play Bold” among millions of fans worldwide.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold">
              View Team
            </button>

            <button className="border border-black px-6 py-3 rounded-xl hover:bg-red-600 hover:text-black transition">
              Buy Jersey
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center ">
          <img
            src={img}
            alt="RCB Player"
        className="w-[650px] h-[450px] md:w-[950px] drop-shadow-lg border-4 border-black hover:scale-110 transition duration-300 "
          />
        </div>

      </div>
    </section>
  );
}

export default Home;