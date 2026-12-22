import {
  // IoHomeOutline,
  // IoMapOutline,
  // IoInformationCircleOutline,
  // IoHeartOutline,
  // IoChatbubblesOutline,
  // IoRocketOutline,
  IoMoonOutline,
  // IoSunnyOutline,
  // IoLogInOutline,
} from "react-icons/io5";

export default function NavBar() {
  return (
    <>
      {/* NavBar container */}
      <div className="flex justify-between bg-white items-center sticky top-0">
        {/* Logo: left */}
        <div className="ml-5 flex items-center">
          <img
            src="/odin-icon.svg"
            alt="Odin Project Icon"
            className="flex lg:hidden scale-80"
          />
          <img
            src="/odin-icon-text.svg"
            alt="Odin Project Icon"
            className="hidden lg:flex scale-80"
          />
        </div>

        {/* links: right */}
        <div className="hidden md:flex justify-between gap-10 mr-5 items-center">
          <span>All Paths</span>
          <span>About</span>
          <span>Community</span>
          <span>Support Us</span>
          <span>Sign In</span>
          <span>
            <IoMoonOutline />
          </span>
          <button className="bg-[#00786F] text-white  py-2 px-3 items-center justify-center rounded-md">
            Get Started
          </button>
        </div>
      </div>
    </>
  );
}
