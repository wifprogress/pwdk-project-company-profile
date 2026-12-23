import robPandoImg from "../../assets/success-stories/rob_pando.jpg";

export default function TestimonialsSection() {
  return (
    <>
      <div className="text-center my-20 mx-6">
        <h2 className="text-[30px]">Success Stories</h2>

        {/* testimonial container */}
        <div className="mt-16 flex flex-col xl:flex-row flex-wrap justify-center items-center gap-8">
          {/* testimonial card 1*/}
          <div className="flex pb-9 w-xl">
            {/* picture */}
            <div className="w-24 h-27 pt-4 flex justify-center shrink-0">
              <img
                src={robPandoImg}
                alt="avatar"
                className="h-12 w-12 rounded-full object-cover"
              />
            </div>
            <div className="w-120 text-justify">
              {/* name and link */}
              <h4 className="underline">Rob Pando</h4>
              <p className="text-[18px]">
                TOP was a perfect match for my learning style. Not walking me
                through an entire project but actually forcing me to figure it
                out on my own, by pointing me...
              </p>
            </div>
          </div>
          {/*  */}
          {/* testimonial card 1*/}
          <div className="flex pb-9 w-xl">
            {/* picture */}
            <div className="w-24 h-27 pt-4 flex justify-center shrink-0">
              <img
                src={robPandoImg}
                alt="avatar"
                className="h-12 w-12 rounded-full object-cover"
              />
            </div>
            <div className="w-120 text-justify">
              {/* name and link */}
              <h4 className="underline">Rob Pando</h4>
              <p className="text-[18px]">
                TOP was a perfect match for my learning style. Not walking me
                through an entire project but actually forcing me to figure it
                out on my own, by pointing me...
              </p>
            </div>
          </div>
          {/* testimonial card 1*/}
          <div className="flex pb-9 w-xl">
            {/* picture */}
            <div className="w-24 h-27 pt-4 flex justify-center shrink-0">
              <img
                src={robPandoImg}
                alt="avatar"
                className="h-12 w-12 rounded-full object-cover"
              />
            </div>
            <div className="w-120 text-justify">
              {/* name and link */}
              <h4 className="underline">Rob Pando</h4>
              <p className="text-[18px]">
                TOP was a perfect match for my learning style. Not walking me
                through an entire project but actually forcing me to figure it
                out on my own, by pointing me...
              </p>
            </div>
          </div>
          {/* testimonial card 1*/}
          <div className="flex pb-9 w-xl">
            {/* picture */}
            <div className="w-24 h-27 pt-4 flex justify-center shrink-0">
              <img
                src={robPandoImg}
                alt="avatar"
                className="h-12 w-12 rounded-full object-cover"
              />
            </div>
            <div className="w-120 text-justify">
              {/* name and link */}
              <h4 className="underline">Rob Pando</h4>
              <p className="text-[18px]">
                TOP was a perfect match for my learning style. Not walking me
                through an entire project but actually forcing me to figure it
                out on my own, by pointing me...
              </p>
            </div>
          </div>
          {/*  */}
        </div>
        {/* link to more testimonies */}

        <p className="underline pt-4">Read more success stories</p>
      </div>
    </>
  );
}
