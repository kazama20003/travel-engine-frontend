const primaryLinks = [
  "Flights",
  "Hotels",
  "Holidays",
  "Bus",
  "Cab",
  "About Us",
  "Contact Us",
  "Careers",
  "Blog",
  "Timeline",
  "FAQ's",
];

const pageLinks = ["Coming Soon", "Maintenance", "404 Error", "Common page"];

const paymentMethods = ["VISA", "MASTERCARD", "AMEX", "RUPAY", "UPI", "PAYPAL"];

export function HomeFooter() {
  return (
    <footer className="mt-10 rounded-[12px] bg-white/45 px-6 py-8 sm:px-8 sm:py-10">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="text-[34px] font-semibold tracking-tight text-[#0E1320]">Useful Links</h3>

          <div className="mt-4 grid grid-cols-2 gap-x-6">
            <ul className="space-y-2.5">
              {primaryLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-[20px] text-[#0E1320]/70 hover:opacity-70">
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="space-y-2.5">
              {pageLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-[20px] text-[#0E1320]/70 hover:opacity-70">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <h3 className="text-[34px] font-semibold tracking-tight text-[#0E1320]">About Travel Engine</h3>

          <p className="mt-4 text-[20px] leading-[1.55] text-[#0E1320]/66">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>

          <p className="mt-4 text-[20px] leading-[1.55] text-[#0E1320]/66">
            Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type and scrambled...
          </p>

          <a href="#" className="mt-4 inline-block text-[20px] font-semibold text-[#1925AA] underline hover:opacity-70">
            Read More
          </a>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[34px] font-semibold tracking-tight text-[#0E1320]">Contact info.</h3>

          <a href="tel:+910000243724" className="mt-4 block text-[24px] font-medium text-[#0E1320] hover:opacity-70">
            +91 0000-24-37-24
          </a>
          <p className="mt-1 text-[18px] text-[#0E1320]/62">(07:30 - 23:59 Hrs, Mon - Fri)</p>

          <a
            href="mailto:support@yourdomain.com"
            className="mt-4 block text-[22px] text-[#0E1320]/72 hover:opacity-70"
          >
            support@yourdomain.com
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-black/10 pt-5">
        <div className="flex flex-col gap-4 text-[18px] text-[#0E1320]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <a href="#" className="hover:opacity-70">Home</a>
            <span className="mx-2">|</span>
            <a href="#top" className="hover:opacity-70">Back to Top</a>
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[#0E1320]">We Accept</span>
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-[7px] border border-[#0E1320]/18 bg-white/65 px-2.5 py-1 text-[12px] font-semibold text-[#0E1320]/80"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
