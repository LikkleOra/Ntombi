import Link from "next/link";
import { waLink, gmailLink } from "@/lib/config";

export function Footer() {
  return (
    <footer id="login" className="bg-night px-6 pb-12 pt-20 text-cloud sm:px-14">
      <div className="flex flex-wrap justify-between gap-12 border-b border-edge2 pb-14">
        <div className="max-w-md">
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-block h-[22px] w-[22px] bg-white" />
            <span className="font-mono text-xl font-bold text-white">NTOMBI</span>
          </div>
          <p className="mb-2 text-base leading-relaxed text-mute">
            An AI receptionist for South African service businesses. WhatsApp-native, ZAR-priced, built in Joburg.
          </p>
          <p className="font-mono text-xs text-mute2">A Veloris product · tpb.studio</p>
        </div>

        <div className="flex gap-16">
          <div className="flex flex-col gap-3.5 text-[15px]">
            <div className="mb-1 font-mono text-xs text-mute2">PRODUCT</div>
            <a href="#how" className="text-dim hover:text-white">How she works</a>
            <a href="#pricing" className="text-dim hover:text-white">Pricing</a>
            <a href="#demo" className="text-dim hover:text-white">Ring her</a>
          </div>
          <div className="flex flex-col gap-3.5 text-[15px]">
            <div className="mb-1 font-mono text-xs text-mute2">CLIENTS</div>
            <Link href="/back-room" className="font-semibold text-pink hover:brightness-110">→ The Back Room</Link>
            <a href={waLink("Hi Veloris — I need support with Ntombi.")} target="_blank" rel="noopener noreferrer" className="text-dim hover:text-white">Support</a>
            <a href={gmailLink("Veloris enquiry", "Hi Veloris,")} target="_blank" rel="noopener noreferrer" className="text-dim hover:text-white">Contact</a>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-3 pt-7 font-mono text-xs text-mute2">
        <span>© 2026 Ntombi · Veloris</span>
        <span>Answering your calls while you read this.</span>
      </div>
    </footer>
  );
}
