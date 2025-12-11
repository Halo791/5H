import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { announcements } from "@/lib/mock-data";
import { Megaphone, Calendar } from "lucide-react";

export default function DashboardPage() {
  return (
    <div>
      <div className="flex items-center mb-6">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Dashboard</h1>
      </div>
      <div className="grid gap-6">
        <div className="flex items-center gap-3">
            <Megaphone className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">Pengumuman Sekolah</h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {announcements.map((ann) => (
            <AccordionItem value={ann.id} key={ann.id}>
              <AccordionTrigger className="text-left hover:no-underline">
                <div className="flex flex-col gap-1 items-start">
                    <span className="font-medium">{ann.title}</span>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(ann.date).toLocaleDateString("id-ID", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-base text-muted-foreground">{ann.content}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
