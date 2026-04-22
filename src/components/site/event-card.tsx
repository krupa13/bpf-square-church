import type { EventItem } from "@/content/site-content";
import { CalendarDays, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type EventCardProps = {
  event: EventItem;
  inverted?: boolean;
};

export function EventCard({ event, inverted = false }: EventCardProps) {
  return (
    <Card
      className={
        inverted
          ? "hover-lift rounded-[1.75rem] border border-white/12 bg-white/8 py-0 text-white shadow-none"
          : "hover-lift rounded-[1.75rem] border-0 bg-white py-0 ring-[1px] ring-[color:var(--color-line)] soft-shadow-sm"
      }
    >
      <CardHeader className="flex flex-row items-start gap-4 px-6 pt-6">
        <div
          className={
            inverted
              ? "rounded-[1.25rem] bg-white px-4 py-3 text-center text-[color:var(--color-plum)]"
              : "rounded-[1.25rem] bg-[rgba(79,47,116,0.06)] px-4 py-3 text-center text-[color:var(--color-plum)]"
          }
        >
          <p className="text-2xl leading-none font-semibold">{event.day}</p>
          <p className="mt-1 text-xs font-semibold tracking-[0.18em]">{event.month}</p>
        </div>
        <div className="space-y-2">
          <CardTitle
            className={
              inverted ? "text-2xl text-white" : "text-2xl text-[color:var(--color-ink)]"
            }
          >
            {event.title}
          </CardTitle>
          <div
            className={
              inverted
                ? "flex flex-wrap gap-4 text-sm text-white/75"
                : "flex flex-wrap gap-4 text-sm text-[color:var(--color-muted)]"
            }
          >
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              {event.time}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {event.location}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent
        className={
          inverted
            ? "px-6 pb-6 text-white/78"
            : "px-6 pb-6 text-[color:var(--color-muted)]"
        }
      >
        <p className="text-sm leading-7">{event.description}</p>
      </CardContent>
    </Card>
  );
}
