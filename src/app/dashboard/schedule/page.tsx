import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { schedule, ScheduleEntry } from "@/lib/mock-data";
import { Calendar as CalendarIcon, Clock, MapPin, User } from "lucide-react";

const days = [
  { key: "monday", label: "Senin" },
  { key: "tuesday", label: "Selasa" },
  { key: "wednesday", label: "Rabu" },
  { key: "thursday", label: "Kamis" },
  { key: "friday", label: "Jumat" },
];

const DaySchedule = ({ entries }: { entries: ScheduleEntry[] }) => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
            <Card key={entry.id} className={entry.subject === 'Istirahat' ? 'bg-muted/50' : ''}>
            <CardHeader>
                <CardTitle>{entry.subject}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-1">
                    <Clock className="w-4 h-4" />
                    <span>{entry.time}</span>
                </CardDescription>
            </CardHeader>
            {entry.subject !== 'Istirahat' && (
                <CardContent className="grid gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>Ruang: {entry.room}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{entry.teacher}</span>
                    </div>
                </CardContent>
            )}
            </Card>
        ))}
    </div>
);


export default function SchedulePage() {
    const today = new Date().toLocaleString('en-us', {  weekday: 'long' }).toLowerCase();
    const defaultTab = days.some(d => d.key === today) ? today : 'monday';

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <CalendarIcon className="w-6 h-6 text-primary" />
        <h1 className="text-xl font-semibold md:text-2xl font-headline">Jadwal Pelajaran</h1>
      </div>
      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          {days.map((day) => (
            <TabsTrigger key={day.key} value={day.key}>
              {day.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {days.map((day) => (
          <TabsContent key={day.key} value={day.key}>
            <DaySchedule entries={schedule[day.key] || []} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
