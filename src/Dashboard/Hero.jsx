


const Hero = () => {
  return (
    <div>
      <div
        className="w-full min-h-[400px] bg-gradient-to-r  from-teal-300 to-teal-400 
            rounded-4xl py-10  flex items-center justify-around "
      >
        <div className="w-[40%] px-10 h-full">
            <div className="bg-white/30 backdrop-blur-lg p-6 flex gap-4 flex-col rounded-3xl w-[300px] h-[300px] ">
          <h2 className="text-xl font-semibold mb-2">Connect With Us</h2>
          <input
            type="text"
            placeholder="Name/Number"
            className="w-full p-2 rounded-xl mb-2 bg-white/80"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 rounded-xl mb-3 bg-white/80"
          />
          <button className="w-full bg-white text-teal-600 font-semibold py-2 rounded-xl">
            Login/Sign Up
          </button>
        </div>
        <div className=" p-6 flex  flex-col rounded-3xl max-w-[380px] ">
            <p>connect with your profeccinal doctors who are ready to help you manage you health with expertise and dedication</p>
        </div>
        </div>
<div  className="w-[50%] h-full overflow-hidden flex items-center justify-center ">
        <img src="\public\images\hero3.svg"/>

</div>
      </div>
    </div>
  );
};

export default Hero;
