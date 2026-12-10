import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
interface USSDFloatingButtonProps { onClick: () => void; }
export default function USSDFloatingButton({ onClick }: USSDFloatingButtonProps) {
  return <div className="fixed bottom-5 right-5 z-30 group">
    <Button onClick={onClick} className="rounded-full h-12 w-12 shadow-lg" size="icon" aria-label="USSD information" title="USSD information"><Phone /></Button>
    <span className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-secondary text-secondary-foreground rounded-sm px-3 py-2 text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none">USSD Code *256#</span>
  </div>;
}
