import HNY25 from './HNY25.gif';
const Home = () => {
  return (
    <div className="p-6 py-10  bg-slate-400 h-screen">
      <h1 className="text-3xl font-bold text-slate-600">Home Page</h1>
      <h3 className=" text-2xl mt-4 font-bold text-blue-500">Welcome 2025</h3>
      <div id="hny25" className="flex justify-center mt-4 h-[90%]">
      <img
        src={HNY25}  // Replace with the actual URL of the Santa GIF
        alt="Happy New Year Welcome 2025" 
        width="100%"
        height="100%" 
      />
      </div>
    </div>
  )
}

export default Home