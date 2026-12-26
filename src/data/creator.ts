/**
 * Profil pembuat dan pengelola PROVENANCE.
 * Seluruh data di sini berasal langsung dari pemilik situs — jangan menambah
 * fakta (kampus, kota, atau akun lain) yang belum dikonfirmasi.
 */
export interface CreatorInterest {
  label: string;
  en: string;
}

export interface CreatorProfile {
  name: string;
  nameLines: [string, string];
  role: string;
  age: number;
  studyShort: string;
  studyProgram: string;
  studySemester: string;
  bio: string;
  interests: CreatorInterest[];
  favoredBodyTypes: string[];
  lessFavoredBodyTypes: string[];
  tasteNote: string;
  instagram: {
    handle: string;
    url: string;
  };
}

export const creator: CreatorProfile = {
  name: "Rahmad Sains Al Hafidz",
  nameLines: ["Rahmad Sains", "Al Hafidz"],
  role: "Pembuat & Kurator Arsip",
  age: 18,
  studyShort: "Mahasiswa semester 1",
  studyProgram: "Teknik Kimia",
  studySemester: "Semester 1",
  bio: "Rahmad Sains Al Hafidz membangun dan mengelola PROVENANCE. Berusia 18 tahun dan sedang menempuh semester pertama Teknik Kimia, ia menyukai otomotif, coding, dan olahraga. Arsip ini adalah tempat dua minat pertamanya bertemu: riset kendaraan, penulisan editorial, dan perancangan situs dikerjakan sendiri — tanpa redaksi, dealer, atau sponsor di belakangnya.",
  interests: [
    { label: "Otomotif", en: "Automotive" },
    { label: "Coding", en: "Web & Code" },
    { label: "Olahraga", en: "Sport" },
  ],
  favoredBodyTypes: ["Sedan", "Wagon", "Hatchback", "Coupé & Roadster"],
  lessFavoredBodyTypes: ["SUV", "LMPV", "MPV"],
  tasteNote:
    "Selera pribadi pembuat arsip, bukan aturan kurasi koleksi. Kendaraan tetap dipilih karena pengaruh dan ceritanya.",
  instagram: {
    handle: "@rahmdsai",
    url: "https://www.instagram.com/rahmdsai/",
  },
};
