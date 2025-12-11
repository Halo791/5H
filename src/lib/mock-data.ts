export type Announcement = {
  id: string;
  title: string;
  date: string;
  content: string;
};

export type Grade = {
  id: string;
  subject: string;
  teacher: string;
  semester: number;
  midTerm: number | null;
  finalExam: number | null;
  overall: number;
};

export type ScheduleEntry = {
  id: string;
  subject: string;
  time: string;
  room: string;
  teacher: string;
};

export const announcements: Announcement[] = [
  {
    id: "ann-1",
    title: "Ujian Akhir Semester Ganjil",
    date: "2024-06-01",
    content: "Ujian Akhir Semester Ganjil akan dilaksanakan mulai tanggal 10 Juni hingga 14 Juni 2024. Pastikan untuk mempersiapkan diri dengan baik. Jadwal detail akan segera diumumkan.",
  },
  {
    id: "ann-2",
    title: "Kegiatan Class Meeting",
    date: "2024-05-28",
    content: "Dalam rangka menyambut liburan semester, akan diadakan kegiatan class meeting pada tanggal 17-18 Juni 2024. Akan ada berbagai perlombaan antar kelas. Segera daftarkan kelasmu!",
  },
  {
    id: "ann-3",
    title: "Libur Kenaikan Kelas",
    date: "2024-05-25",
    content: "Libur semester genap dan kenaikan kelas akan dimulai pada tanggal 20 Juni hingga 10 Juli 2024. Selamat berlibur!",
  },
];

export const grades: Grade[] = [
  { id: "grd-1", subject: "Matematika", teacher: "Budi Santoso", semester: 2, midTerm: 85, finalExam: 90, overall: 88 },
  { id: "grd-2", subject: "Bahasa Indonesia", teacher: "Siti Aminah", semester: 2, midTerm: 92, finalExam: 88, overall: 90 },
  { id: "grd-3", subject: "Bahasa Inggris", teacher: "John Smith", semester: 2, midTerm: 88, finalExam: 91, overall: 90 },
  { id: "grd-4", subject: "Fisika", teacher: "Endang Pujiastuti", semester: 2, midTerm: 78, finalExam: 82, overall: 80 },
  { id: "grd-5", subject: "Kimia", teacher: "Rahmat Hidayat", semester: 2, midTerm: 80, finalExam: 85, overall: 83 },
  { id: "grd-6", subject: "Biologi", teacher: "Dewi Lestari", semester: 2, midTerm: 90, finalExam: 92, overall: 91 },
  { id: "grd-7", subject: "Sejarah", teacher: "Agus Salim", semester: 2, midTerm: 85, finalExam: 87, overall: 86 },
];

export const schedule: Record<string, ScheduleEntry[]> = {
  monday: [
    { id: "sch-m-1", subject: "Bahasa Indonesia", time: "07:00 - 08:30", room: "R-101", teacher: "Siti Aminah" },
    { id: "sch-m-2", subject: "Matematika", time: "08:30 - 10:00", room: "R-203", teacher: "Budi Santoso" },
    { id: "sch-m-3", subject: "Istirahat", time: "10:00 - 10:30", room: "-", teacher: "-" },
    { id: "sch-m-4", subject: "Fisika", time: "10:30 - 12:00", room: "LAB-IPA-1", teacher: "Endang Pujiastuti" },
  ],
  tuesday: [
    { id: "sch-t-1", subject: "Bahasa Inggris", time: "07:00 - 08:30", room: "R-102", teacher: "John Smith" },
    { id: "sch-t-2", subject: "Kimia", time: "08:30 - 10:00", room: "LAB-KIMIA", teacher: "Rahmat Hidayat" },
    { id: "sch-t-3", subject: "Istirahat", time: "10:00 - 10:30", room: "-", teacher: "-" },
    { id: "sch-t-4", subject: "Sejarah", time: "10:30 - 12:00", room: "R-301", teacher: "Agus Salim" },
  ],
  wednesday: [
    { id: "sch-w-1", subject: "Biologi", time: "07:00 - 08:30", room: "LAB-BIO", teacher: "Dewi Lestari" },
    { id: "sch-w-2", subject: "Matematika", time: "08:30 - 10:00", room: "R-203", teacher: "Budi Santoso" },
    { id: "sch-w-3", subject: "Istirahat", time: "10:00 - 10:30", room: "-", teacher: "-" },
    { id: "sch-w-4", subject: "Pendidikan Jasmani", time: "10:30 - 12:00", room: "Lapangan", teacher: "Tri Wibowo" },
  ],
  thursday: [
    { id: "sch-th-1", subject: "Fisika", time: "07:00 - 08:30", room: "LAB-IPA-1", teacher: "Endang Pujiastuti" },
    { id: "sch-th-2", subject: "Bahasa Indonesia", time: "08:30 - 10:00", room: "R-101", teacher: "Siti Aminah" },
    { id: "sch-th-3", subject: "Istirahat", time: "10:00 - 10:30", room: "-", teacher: "-" },
    { id: "sch-th-4", subject: "Bahasa Inggris", time: "10:30 - 12:00", room: "R-102", teacher: "John Smith" },
  ],
  friday: [
    { id: "sch-f-1", subject: "Kimia", time: "07:00 - 08:30", room: "LAB-KIMIA", teacher: "Rahmat Hidayat" },
    { id: "sch-f-2", subject: "Biologi", time: "08:30 - 10:00", room: "LAB-BIO", teacher: "Dewi Lestari" },
    { id: "sch-f-3", subject: "Istirahat", time: "10:00 - 10:30", room: "-", teacher: "-" },
    { id: "sch-f-4", subject: "Seni Budaya", time: "10:30 - 12:00", room: "R-SENI", teacher: "Anisa Fitri" },
  ],
};
