import { churchInfo } from "@/content/site-content";

export function ContactMap() {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[color:var(--color-line)] bg-white soft-shadow sm:rounded-[2rem]">
      <iframe
        title="BPF Gospel Square map near Ameerpet Hyderabad"
        src={churchInfo.mapEmbedSrc}
        width="100%"
        height="420"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[320px] border-0 sm:h-[420px]"
      />
    </div>
  );
}
