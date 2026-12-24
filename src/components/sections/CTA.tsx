import { IoArrowForward } from "react-icons/io5";

export default function CallToAction() {
  return (
    <>
      <div className="flex flex-col justify-center items-center bg-[#F3F4F6] py-20 px-8">
        <div className="max-w-lg text-center">
          <h2 className="text-[30px] font-semibold mb-4">Support us!</h2>
          <p className="text-[14px]">
            The Odin Project is funded by the community. Join us in empowering
            learners around the globe by supporting The Odin Project!
          </p>
          <div className="mt-4 flex justify-center items-center gap-3">
            <button className="border px-6 py-3 rounded-md">Learn more</button>
            <button className="border px-6 py-3 rounded-md bg-[#00786F] text-white flex items-center gap-2">
              Donate now
              <IoArrowForward />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
