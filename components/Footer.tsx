import Link from "next/link";
import { TalkToNtombi } from "./TalkToNtombi";
import { EMAIL, gmailLink, waLink, WHATSAPP_ALT } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-mist bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="text-lg font-semibold tracking-tight text-abyss">Veloris</div>
            <p className="mt-2 text-sm text-inkblack/60">
              Ntombi runs the front of your business. We build the rest.
            </p>
            <div className="mt-5">
              <TalkToNtombi>Talk to Ntombi</TalkToNtombi>
            </div>
          </div>

          <div className="flex flex-col gap-2 font-mono text-[13px] text-inkblack/70">
            <a href={waLink("Hi Veloris — I'd like to talk to Ntombi.")} target="_blank" rel="noopener noreferrer" className="hover:text-core">
              WhatsApp · 078 596 2689
            </a>
            <a href={waLink("Hi Veloris — I'd like to talk to Ntombi.", WHATSAPP_ALT)} target="_blank" rel="noopener noreferrer" className="hover:text-core">
              WhatsApp · 067 006 4969
            </a>
            <a href={gmailLink("Veloris enquiry", "Hi Veloris,")} target="_blank" rel="noopener noreferrer" className="hover:text-core">
              {EMAIL}
            </a>
          </div>
        </div>

        {/* The one quiet door to the Back Room — earned, not advertised. */}
        <div className="mt-12 border-t border-mist pt-6">
          <Link
            href="/back-room"
            className="inline-flex items-center gap-2 font-mono text-[12px] text-inkblack/45 transition hover:text-core"
          >
            The Back Room — for the businesses we already work with →
          </Link>
          <p className="mt-4 font-mono text-[11px] text-inkblack/40">
            Built in Johannesburg · English today · Proof figures provisional pending final numbers.
          </p>
        </div>
      </div>
    </footer>
  );
}
