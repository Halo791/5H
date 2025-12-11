import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { grades } from "@/lib/mock-data";
import { BookOpen } from "lucide-react";

export default function GradesPage() {

    const getGradeColor = (grade: number) => {
        if (grade >= 90) return "bg-green-100 text-green-800 border-green-200";
        if (grade >= 80) return "bg-blue-100 text-blue-800 border-blue-200";
        if (grade >= 70) return "bg-yellow-100 text-yellow-800 border-yellow-200";
        return "bg-red-100 text-red-800 border-red-200";
    }

  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-semibold md:text-2xl font-headline">Nilai & Transkrip</h1>
        </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Mata Pelajaran</TableHead>
              <TableHead>Guru</TableHead>
              <TableHead className="text-center">Nilai Tengah Semester</TableHead>
              <TableHead className="text-center">Nilai Ujian Akhir</TableHead>
              <TableHead className="text-right">Nilai Akhir</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {grades.map((grade) => (
              <TableRow key={grade.id}>
                <TableCell className="font-medium">{grade.subject}</TableCell>
                <TableCell className="text-muted-foreground">{grade.teacher}</TableCell>
                <TableCell className="text-center">{grade.midTerm || "-"}</TableCell>
                <TableCell className="text-center">{grade.finalExam || "-"}</TableCell>
                <TableCell className="text-right">
                    <Badge variant="outline" className={`font-semibold ${getGradeColor(grade.overall)}`}>
                        {grade.overall}
                    </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
