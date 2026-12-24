export default function FooterSection() {
  return (
    <>
      <div className="py-8 px-6 text-sm">
        <div className="py-8 px-8 grid xl:grid-cols-3 sm:pt-12">
          {/* odin */}
          <div className="flex flex-col gap-y-6 items-start text-left">
            <img src="/odin-icon-text.svg" className="h-12" />
            <p>
              High quality coding education maintained by an open source
              community.
            </p>
            <img src="/odin-icon-text.svg" className="h-12" />
          </div>

          {/* link container */}
          <div className="grid grid-cols-2 xl:col-span-2 mt-16 xl:mt-0">
            {/* about support */}
            <div className="md:grid md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold">About us</h3>
                <ul className="mt-4 space-y-3">
                  <li>About</li>
                  <li>Team</li>
                  <li>Blog</li>
                  <li>Success Stories</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold mt-10 md:mt-0">Support</h3>
                <ul className="mt-4 space-y-3">
                  <li>FAQ</li>
                  <li>Contribute</li>
                  <li>Contact Us</li>
                </ul>
              </div>
            </div>

            {/* guides legal */}
            <div className="md:grid md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold">Guides</h3>
                <ul className="mt-4 space-y-3">
                  <li>Community Guides</li>
                  <li>Installation Guides</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold mt-10 md:mt-0">Legal</h3>
                <ul className="mt-4 space-y-3">
                  <li>Terms</li>
                  <li>Privacy</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-900/10 pt-8 mt-16">
          2026 The Odin Project.
        </div>
      </div>
    </>
  );
}
