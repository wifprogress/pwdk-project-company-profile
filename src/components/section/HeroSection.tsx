export default function HeroSection() {
  return (
    <>
      <div className="flex flex-col justify-center items-center mt-20">
        <h1 className="text-center text-4xl sm:text-6xl font-medium">
          Your <span className="text-[#A9792B]">Career in Web Development</span>
        </h1>
        <h1 className="text-center text-4xl sm:text-6xl font-medium">
          Starts Here
        </h1>
        <div className="text-center text-[20px] mt-6 text-[#364153]">
          <p>Our full stack curriculum is free and supported by a</p>
          <p>passionate open source community.</p>
        </div>

        <button className="border py-2 px-3 w-fit rounded-md mt-10">
          View Full Curriculum
        </button>

        <div className="w-full">
          <img src="/home-isometric.svg" className="w-full" />
        </div>
      </div>
    </>
  );
}
