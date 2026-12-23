import HtmlCssBadge from "../../assets/badge-html-css-4d74ba92.svg";

export default function BadgeSection() {
  return (
    <>
      <div className="bg-[#F3F4F6]">
        <h2 className="text-center text-[30px]">What you'll explore</h2>

        {/* card container */}
        <div className="flex flex-row flex-wrap justify-center py-6 px-10 w-full max-w-5xl mx-auto">
          {/* card 1 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>

          {/* card 2 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>

          {/* card 3 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>
          {/* card 1 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>

          {/* card 2 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>

          {/* card 3 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>
          {/* card 1 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>

          {/* card 2 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>

          {/* card 3 */}
          <div className="rounded-lg p-5 text-center py-6 px-10 m-4 bg-white w-60 sm:w-56 hover:shadow-lg ">
            {/* card image */}
            <div>
              <img src={HtmlCssBadge} className="mx-auto h-20 sm:h-40" />
            </div>

            {/* card name */}
            <div>
              <h3 className="font-semibold text-xl mt-4 flex grow items-center h-21">
                Advanced HTML and CSS
              </h3>
            </div>
          </div>
        </div>

        <button className="border py-2 px-3 w-fit rounded-md mt-5 block mx-auto">
          Explore curriculum
        </button>
      </div>
    </>
  );
}
