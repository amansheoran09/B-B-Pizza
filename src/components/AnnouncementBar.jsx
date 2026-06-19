import { Phone, Truck, Sparkles } from "lucide-react";
import { RESTAURANT } from "../data/config";

// Slim top strip with rotating offers. The track is duplicated and animated so
// it scrolls seamlessly; on larger screens the content is comfortably visible.
export default function AnnouncementBar() {
  const items = [
    {
      icon: <Truck className="h-3.5 w-3.5" />,
      text: `Free home delivery on orders above ${RESTAURANT.currency}${RESTAURANT.freeDeliveryAbove}`,
    },
    {
      icon: <Sparkles className="h-3.5 w-3.5" />,
      text: "100% pure veg • Fresh dough made daily",
    },
    {
      icon: <Phone className="h-3.5 w-3.5" />,
      text: `Order now on WhatsApp — ${RESTAURANT.phoneDisplay}`,
    },
  ];

  const Track = () => (
    <div className="flex shrink-0 items-center gap-10 px-5">
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-2 whitespace-nowrap">
          <span className="text-brand-yellow">{it.icon}</span>
          {it.text}
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden bg-brand-redDeep text-xs font-semibold text-white/90">
      <div className="flex w-max animate-marquee py-2">
        <Track />
        <Track />
      </div>
    </div>
  );
}
