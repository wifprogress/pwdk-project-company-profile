import buildImg from "../../assets/img-build-a02a424b.svg";
import connectImg from "../../assets/img-connect-866e9700.svg";
import learnImg from "../../assets/img-learn-0a725ad1.svg";

export default function HeroSection() {
  return (
    <>
      <div className="flex flex-col justify-center items-center mt-20 text-center">
        {/* header */}
        <h1 className=" text-4xl sm:text-6xl font-medium">
          Your <span className="text-[#A9792B]">Career in Web Development</span>
        </h1>
        <h1 className=" text-4xl sm:text-6xl font-medium">Starts Here</h1>
        <div className=" text-[20px] mt-6 text-[#364153]">
          <p>Our full stack curriculum is free and supported by a</p>
          <p>passionate open source community.</p>
        </div>
        <button className="border py-2 px-3 w-fit rounded-md mt-10">
          View Full Curriculum
        </button>
        <div className="w-full pt-4">
          <img src="/home-isometric.svg" className="w-full" />
        </div>

        {/* desc section */}
        <div className="w-full py-20 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-medium text-[30px] text-center mb-5">
              How it works
            </h2>
            <p className="text-[18px] text-[#364153]  text-center">
              This is the website we wish we had when we were learning on our
              own. We scour the internet looking for only the best resources to
              supplement your learning and present them in a logical order.
            </p>
          </div>

          <div className="flex flex-col md:flex-row w-full justify-center items-center md:items-start gap-8 max-w-6xl mx-auto py-20 px-4">
            {/* card 1 */}
            <div className="p-5 flex-1 max-w-sm text-center">
              <div>
                <img src={learnImg} className="mx-auto h-20 sm:h-32 md:h-40 " />
              </div>
              <div>
                <h3 className="pt-8 pb-4 font-semibold text-lg">Learn</h3>
              </div>
              <div>
                <p className="text-gray-600">
                  Learn from a curriculum with the best curated online
                  tutorials, blogs, and courses.
                </p>
              </div>
            </div>

            {/* card 2 */}
            <div className="p-5 flex-1 max-w-sm text-center">
              <div>
                <img src={buildImg} className="mx-auto h-20 sm:h-32 md:h-40 " />
              </div>
              <div>
                <h3 className="pt-8 pb-4 font-semibold text-lg">Build</h3>
              </div>
              <div>
                <p className="text-gray-600">
                  Build dozens of portfolio-worthy projects along the way, from
                  simple scripts to full programs and deployed websites.
                </p>
              </div>
            </div>

            {/* card 3 */}
            <div className="p-5 flex-1 max-w-sm text-center">
              <div>
                <img
                  src={connectImg}
                  className="mx-auto h-20 sm:h-32 md:h-40 "
                />
              </div>
              <div>
                <h3 className="pt-8 pb-4 font-semibold text-lg">Connect</h3>
              </div>
              <div>
                <p className="text-gray-600">
                  You're not alone. Learn and get help from our friendly
                  community of beginner and experienced developers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
