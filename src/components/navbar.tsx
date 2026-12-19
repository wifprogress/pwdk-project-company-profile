import { IoMoonOutline } from "react-icons/io5";

export default function NavBar() {
  return (
    <>
      {/* NavBar container */}
      <div className="flex justify-between bg-gray-200/80 items-center sticky top-0">
        {/* Logo: leftmost */}
        <div className="ml-5">
          <img src="/odin-icon.svg" alt="Odin Project Icon" />
        </div>

        {/* links: rightmost */}
        <div className="flex justify-between gap-10 mr-5 items-center">
          <span>All Paths</span>
          <span>About</span>
          <span>Community</span>
          <span>Support Us</span>
          <span>Sign In</span>
          <span>
            <IoMoonOutline />
          </span>
          {/* <div className="bg-green-900">
            <span
              className="m-10
            text-white"
            >
              Get Started
            </span>
          </div> */}
          <button className="bg-[#00786F] text-white  py-2 px-3 items-center justify-center rounded-md">
            Get Started
          </button>
        </div>
      </div>
    </>
  );
}
