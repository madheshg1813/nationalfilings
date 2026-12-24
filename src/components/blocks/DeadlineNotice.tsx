import { ArrowRight, CalendarClock } from "lucide-react";
import { whatsappLink } from "@/lib/site";

type Props = {
  title: string;
  line: string;
  /** WhatsApp pre-filled message */
  message: string;
  /** First moment the notice must no longer show, with the time zone, e.g. "2027-01-01T00:00:00+05:30" */
  until: string;
};

/**
 * Slim strip above the hero for a filing deadline. Renders nothing once the deadline has passed, so the page that uses it
 * needs `export const revalidate = 3600` to drop it within the hour.
 */
export function DeadlineNotice({ title, line, message, until }: Props) {
  if (Date.now() >= Date.parse(until)) return null;
  return (
    <aside aria-label="Filing deadline" className="border-b border-brand/15 bg-lime-tint">
      <div className="shell flex flex-col py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-start gap-3">
          <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" aria-hidden />
          <p className="text-[14.5px] leading-snug text-ink-soft sm:text-[15px]">
            <strong className="font-semibold text-ink">{title}</strong> {line}
          </p>
        </div>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start pl-8 text-[14.5px] font-semibold text-brand-deep underline-offset-4 hover:underline sm:self-auto sm:pl-0"
        >
          Ask on WhatsApp
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </a>
      </div>
    </aside>
  );
}
