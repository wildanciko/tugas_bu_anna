type Course = {
  id: number;
  title: string;
  description: string;
  price: string;
  badge: string;
  badgeColor: string;
  icon: string;
};

const courses: Course[] = [
  {
    id: 1,
    title: "Next.js untuk Pemula",
    description:
      "Pelajari dasar-dasar Next.js dan bangun aplikasi web modern dari nol dengan cepat.",
    price: "Rp 149.000",
    badge: "Beginner",
    badgeColor: "bg-emerald-100 text-emerald-700",
    icon: "🚀",
  },
  {
    id: 2,
    title: "React Advanced Patterns",
    description:
      "Kuasai pola-pola lanjutan di React seperti custom hooks, render props, dan compound components.",
    price: "Rp 299.000",
    badge: "Popular",
    badgeColor: "bg-orange-100 text-orange-600",
    icon: "⚛️",
  },
  {
    id: 3,
    title: "Tailwind CSS Masterclass",
    description:
      "Desain UI yang indah dan responsif menggunakan Tailwind CSS utility-first framework.",
    price: "Rp 199.000",
    badge: "New",
    badgeColor: "bg-sky-100 text-sky-600",
    icon: "🎨",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">📚</span>
            <span className="text-lg font-bold text-slate-900">KursusPintar</span>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Home
            </a>
            <a
              href="#courses"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Courses
            </a>
            <a
              href="#"
              className="rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
            >
              Login
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-700 py-28 text-center px-6">
        {/* decorative circles */}
        <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -bottom-16 -right-16 h-96 w-96 rounded-full bg-white/5" />

        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-400">
          Platform Belajar Online
        </p>
        <h1 className="text-4xl font-extrabold text-white md:text-5xl leading-tight">
          Tingkatkan Skill Kamu
          <br />
          <span className="text-amber-400">Bersama Para Ahli</span>
        </h1>
        <p className="mt-5 text-slate-300 max-w-xl mx-auto text-base leading-relaxed">
          Ratusan kursus berkualitas tersedia untuk membantu kamu berkembang
          di bidang teknologi, desain, dan bisnis.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#courses"
            className="rounded-lg bg-amber-400 px-7 py-3 text-sm font-bold text-slate-900 hover:bg-amber-300 transition-colors"
          >
            Jelajahi Kursus
          </a>
          <a
            href="#"
            className="rounded-lg border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Pelajari Lebih Lanjut
          </a>
        </div>

        {/* Stats */}
        <div className="mt-14 flex flex-wrap justify-center gap-10">
          {[
            { label: "Kursus Tersedia", value: "200+" },
            { label: "Pelajar Aktif", value: "15K+" },
            { label: "Instruktur Ahli", value: "50+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-extrabold text-white">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Catalog ── */}
      <section id="courses" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-500">
            Kursus Pilihan
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
            Mulai Belajar Sekarang
          </h2>
          <p className="mt-2 text-slate-500 max-w-md mx-auto text-sm">
            Pilih kursus yang sesuai dengan tujuanmu dan mulai perjalanan belajarmu hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-2xl">
                  {course.icon}
                </div>

                {/* Badge */}
                <span
                  className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${course.badgeColor}`}
                >
                  {course.badge}
                </span>

                {/* Title */}
                <h3 className="mt-3 text-base font-bold text-slate-900 leading-snug">
                  {course.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm text-slate-500 leading-relaxed line-clamp-2">
                  {course.description}
                </p>

                {/* Divider */}
                <div className="my-4 border-t border-slate-100" />

                {/* Price */}
                <p className="text-lg font-extrabold text-slate-900">
                  {course.price}
                </p>
              </div>

              {/* Button */}
              <button
                type="button"
                className="mt-5 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
              >
                Beli / Ikuti
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-400">
        © 2025 KursusPintar. Dibuat dengan ❤️ menggunakan Next.js & Tailwind CSS.
      </footer>

    </div>
  );
}
