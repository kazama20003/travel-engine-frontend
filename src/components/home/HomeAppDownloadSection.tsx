import { Mail, MessageSquareText, QrCode, Smartphone } from "lucide-react";

export function HomeAppDownloadSection() {
  return (
    <section className="mt-10 rounded-[10px] bg-white/45 px-5 py-7 sm:px-6 sm:py-8 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-[12px] bg-white/35 p-6 lg:col-span-4">
          <div className="flex items-center gap-2 text-[#1925AA]">
            <QrCode className="h-5 w-5" />
            <p className="text-[14px] font-semibold tracking-[0.02em]">Scan QR Code</p>
          </div>

          <h2 className="mt-3 text-[38px] font-semibold leading-[0.95] tracking-tight text-[#0E1320] sm:text-[46px]">
            Download Our App
          </h2>

          <div className="mt-6 flex h-[220px] items-center justify-center rounded-[10px] border border-[#0E1320]/20 bg-[#f2f2f2]">
            <div className="grid grid-cols-6 gap-1.5 rounded-[8px] bg-white p-4 shadow-sm">
              {Array.from({ length: 36 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3 w-3 rounded-[2px] ${i % 2 === 0 ? "bg-[#111]" : "bg-[#d9d9d9]"}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[12px] bg-white/35 p-6 lg:col-span-8">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-[10px] bg-[#efefef] p-5">
              <div className="flex items-center gap-2 text-[#1925AA]">
                <Smartphone className="h-5 w-5" />
                <h3 className="text-[24px] font-semibold tracking-tight text-[#0E1320]">
                  Download via SMS
                </h3>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-[8px] border border-black/20 bg-white px-3 py-3 text-[15px] font-medium text-[#0E1320]">
                  +966
                </span>
                <input
                  type="tel"
                  placeholder="Enter your 10 digit mobile number"
                  className="w-full rounded-[8px] border border-black/20 bg-white px-3 py-3 text-[14px] text-[#0E1320] placeholder:text-[#0E1320]/45 focus:outline-none"
                />
              </div>

              <button className="mt-3 rounded-[9px] bg-[#1925AA] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:opacity-90">
                Submit
              </button>

              <p className="mt-4 text-[14px] leading-[1.45] text-[#0E1320]/60">
                Or you can also give a missed call on 8888888888 to download the app.
              </p>
            </article>

            <article className="rounded-[10px] bg-[#efefef] p-5">
              <div className="flex items-center gap-2 text-[#1925AA]">
                <MessageSquareText className="h-5 w-5" />
                <h3 className="text-[24px] font-semibold tracking-tight text-[#0E1320]">
                  Sign up for Exclusive Coupons / Deals
                </h3>
              </div>

              <p className="mt-3 text-[14px] leading-[1.45] text-[#0E1320]/60">
                Exclusive access to coupons, special offers and promotions.
              </p>

              <label className="mt-4 block text-[13px] font-medium text-[#0E1320]/70">
                Enter your e-mail address
              </label>
              <input
                type="email"
                placeholder="name@email.com"
                className="mt-2 w-full rounded-[8px] border border-black/20 bg-white px-3 py-3 text-[14px] text-[#0E1320] placeholder:text-[#0E1320]/45 focus:outline-none"
              />

              <button className="mt-3 inline-flex items-center gap-2 rounded-[9px] bg-[#1925AA] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:opacity-90">
                <Mail className="h-4 w-4" />
                Send
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
