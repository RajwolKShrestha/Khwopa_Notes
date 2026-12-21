import {
    FiBell,
    FiBookOpen,
    FiBookmark,
    FiChevronRight,
    FiClock,
    FiFileText,
    FiLayers,
    FiMail,
    FiMapPin,
    FiPhone,
    FiSearch,
    FiUser,
} from 'react-icons/fi';
import khwopaLogo from '../../assets/KhwopaCollegeOfEngineeringLogo.webp';

const departments = [
    { name: 'Computer', shortName: 'CE', color: 'bg-[#4f74df]', count: '0 resources' },
    { name: 'Civil', shortName: 'CIV', color: 'bg-[#ed9d53]', count: '0 resources' },
    { name: 'Electrical', shortName: 'EE', color: 'bg-[#52a98e]', count: '0 resources' },
    { name: 'Architecture', shortName: 'ARC', color: 'bg-[#9d77c7]', count: '0 resources' },
];

const recentNotes = [
    {
        title: 'Data Structures and Algorithms',
        meta: 'Computer Engineering • Semester 3',
        date: 'Updated 2 hours ago',
        pages: '42 pages',
        color: 'bg-blue-100 text-blue-700',
    },
    {
        title: 'Engineering Mathematics II',
        meta: 'Common Course • Semester 2',
        date: 'Updated yesterday',
        pages: '68 pages',
        color: 'bg-amber-100 text-amber-700',
    },
    {
        title: 'Surveying I',
        meta: 'Civil Engineering • Semester 3',
        date: 'Updated 3 days ago',
        pages: '54 pages',
        color: 'bg-emerald-100 text-emerald-700',
    },
];

const browseCategories = [
    {
        title: 'Academic Books',
        description: 'Textbooks and prescribed course materials',
        count: '320 titles',
        icon: FiBookOpen,
        color: 'bg-[#edf4ff] text-[#3157a8]',
    },
    {
        title: 'Question Banks',
        description: 'Past questions and exam preparation sets',
        count: '180 sets',
        icon: FiFileText,
        color: 'bg-[#fff4e8] text-[#bb7132]',
    },
    {
        title: 'Reference Books',
        description: 'Supplementary guides and technical references',
        count: '210 titles',
        icon: FiBookmark,
        color: 'bg-[#edf8f4] text-[#41836f]',
    },
    {
        title: 'Lecture Notes',
        description: 'Faculty and student-shared class notes',
        count: '460 resources',
        icon: FiLayers,
        color: 'bg-[#f4effa] text-[#7d5a9e]',
    },
];

const HomePage = () => {
    return (
        <div className="min-h-screen bg-[#f7f9fc] text-[#172033]">
            <header className="border-b border-slate-200/80 bg-white">
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
                    <div className="flex items-center gap-3">
                        <img
                            src={khwopaLogo}
                            alt="Khwopa College of Engineering"
                            className="h-13 w-13 object-contain"
                        />
                        <div>
                            <p className="text-base font-bold leading-tight text-[#18253d] sm:text-lg">
                                Khwopa College
                            </p>
                            <p className="text-xs font-medium text-slate-500">Digital Library</p>
                        </div>
                    </div>

                    <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
                        <div className="group relative py-7">
                            <a
                                className="flex items-center gap-1 text-[#3157a8] transition hover:text-[#3157a8]"
                                href="#home"
                            >
                                Home
                                <FiChevronRight className="rotate-90 transition-transform group-hover:rotate-[270deg]" size={14} />
                            </a>
                            <div className="invisible absolute left-0 top-full z-20 w-52 -translate-y-2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_16px_40px_rgba(32,52,86,0.14)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                                <a href="#home" className="block rounded-xl px-3 py-3 text-sm font-semibold text-[#263450] transition hover:bg-[#edf4ff] hover:text-[#3157a8]">
                                    Home
                                </a>
                                <a href="#browse" className="block rounded-xl px-3 py-3 text-sm font-semibold text-[#263450] transition hover:bg-[#edf4ff] hover:text-[#3157a8]">
                                    Browse resources
                                </a>
                                <a href="#recent" className="block rounded-xl px-3 py-3 text-sm font-semibold text-[#263450] transition hover:bg-[#edf4ff] hover:text-[#3157a8]">
                                    Recently added
                                </a>
                            </div>
                        </div>

                        <div className="group relative py-7">
                            <a
                                className="flex items-center gap-1 transition hover:text-[#3157a8]"
                                href="#browse"
                            >
                                Browse
                                <FiChevronRight className="rotate-90 transition-transform group-hover:rotate-[270deg]" size={14} />
                            </a>
                            <div className="invisible absolute left-0 top-full z-20 w-64 -translate-y-2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_16px_40px_rgba(32,52,86,0.14)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                                {browseCategories.map((category) => {
                                    const CategoryIcon = category.icon;

                                    return (
                                        <a
                                            key={category.title}
                                            href="#browse"
                                            className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-[#edf4ff]"
                                        >
                                            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${category.color}`}>
                                                <CategoryIcon size={17} />
                                            </span>
                                            <span>
                                                <span className="block text-sm font-bold text-[#263450]">{category.title}</span>
                                                <span className="mt-0.5 block text-[11px] font-normal text-slate-500">{category.count}</span>
                                            </span>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="group relative py-7">
                            <a
                                className="flex items-center gap-1 transition hover:text-[#3157a8]"
                                href="#departments"
                            >
                                Departments
                                <FiChevronRight className="rotate-90 transition-transform group-hover:rotate-[270deg]" size={14} />
                            </a>
                            <div className="invisible absolute left-0 top-full z-20 w-60 -translate-y-2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_16px_40px_rgba(32,52,86,0.14)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                                {departments.map((department) => (
                                    <a
                                        key={department.name}
                                        href="#departments"
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-50"
                                    >
                                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[10px] font-black text-white ${department.color}`}>
                                            {department.shortName}
                                        </span>
                                        <span>
                                            <span className="block text-sm font-bold text-[#263450]">{department.name}</span>
                                            <span className="mt-0.5 block text-[11px] font-normal text-slate-500">{department.count}</span>
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </nav>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <button
                            type="button"
                            aria-label="Notifications"
                            className="relative grid h-10 w-10 place-items-center rounded-full text-slate-600 transition hover:bg-slate-100"
                        >
                            <FiBell size={20} />
                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#d85a5a]" />
                        </button>
                        <button
                            type="button"
                            aria-label="User profile"
                            className="grid h-10 w-10 place-items-center rounded-full bg-[#3157a8] text-white"
                        >
                            <FiUser size={19} />
                        </button>
                    </div>
                </div>
            </header>

            <main id="home">
                <section className="relative overflow-hidden bg-linear-to-r from-[#edf5ff] via-[#eef5ff] to-[#dfeaff]">
                    <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-blue-300/20" />
                    <div className="pointer-events-none absolute bottom-[-180px] left-[45%] h-72 w-72 rounded-full bg-white/40" />
                    <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
                        <div className="max-w-3xl">
                            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#5270b2]">
                                Knowledge begins here
                            </p>
                            <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#18253d] sm:text-5xl">
                                Find the notes you need.
                            </h1>
                            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                                Search, explore, and download course resources shared by Khwopa students and faculty.
                            </p>

                            <form
                                className="mt-8 flex max-w-2xl items-center rounded-2xl bg-white p-2 shadow-[0_14px_40px_rgba(66,103,168,0.12)]"
                                onSubmit={(event) => event.preventDefault()}
                            >
                                <FiSearch className="ml-3 shrink-0 text-slate-400" size={21} />
                                <input
                                    type="search"
                                    aria-label="Search notes"
                                    placeholder="Search for notes, subjects, or faculty..."
                                    className="h-12 min-w-0 flex-1 border-0 bg-transparent px-3 text-sm outline-none placeholder:text-slate-400 sm:text-base"
                                />
                                <button
                                    type="submit"
                                    className="h-11 shrink-0 rounded-xl bg-[#3157a8] px-5 text-sm font-bold text-white transition hover:bg-[#27498f]"
                                >
                                    Search
                                </button>
                            </form>
                        </div>
                    </div>
                </section>

                <section id="browse" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
                    <div className="mb-6">
                        <p className="text-sm font-bold text-[#5270b2]">Browse library</p>
                        <h2 className="mt-1 text-2xl font-bold text-[#18253d]">Explore by resource type</h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {browseCategories.map((category) => {
                            const CategoryIcon = category.icon;

                            return (
                                <button
                                    type="button"
                                    key={category.title}
                                    className="group rounded-2xl border border-slate-200/80 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_32px_rgba(49,87,168,0.10)]"
                                >
                                    <span className={`grid h-12 w-12 place-items-center rounded-xl ${category.color}`}>
                                        <CategoryIcon size={22} />
                                    </span>
                                    <h3 className="mt-5 font-bold text-[#263450] group-hover:text-[#3157a8]">
                                        {category.title}
                                    </h3>
                                    <p className="mt-1 min-h-10 text-sm leading-5 text-slate-500">
                                        {category.description}
                                    </p>
                                    <span className="mt-4 block text-xs font-bold text-[#5270b2]">
                                        {category.count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section id="departments" className="border-t border-slate-200/70 bg-[#fafcff]">
                    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
                    <div className="mb-6 flex items-end justify-between">
                        <div>
                            <p className="text-sm font-bold text-[#5270b2]">Explore</p>
                            <h2 className="mt-1 text-2xl font-bold text-[#18253d]">Browse by department</h2>
                        </div>
                        <a
                            href="#all-departments"
                            className="hidden items-center gap-1 text-sm font-bold text-[#3157a8] sm:flex"
                        >
                            View all <FiChevronRight />
                        </a>
                    </div>

                    <div id="all-departments" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {departments.map((department) => (
                            <button
                                type="button"
                                key={department.name}
                                className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-[0_8px_24px_rgba(32,52,86,0.05)] transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_32px_rgba(49,87,168,0.10)]"
                            >
                                <span className={`grid h-13 w-13 shrink-0 place-items-center rounded-xl text-sm font-black text-white ${department.color}`}>
                                    {department.shortName}
                                </span>
                                <span>
                                    <span className="block font-bold text-[#263450]">{department.name}</span>
                                    <span className="mt-1 block text-xs text-slate-500">{department.count}</span>
                                </span>
                            </button>
                        ))}
                    </div>
                    </div>
                </section>

                <section id="recent" className="border-t border-slate-200/70 bg-white">
                    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
                        <div className="mb-6 flex items-end justify-between">
                            <div>
                                <p className="text-sm font-bold text-[#5270b2]">Library</p>
                                <h2 className="mt-1 text-2xl font-bold text-[#18253d]">Recently added notes</h2>
                            </div>
                            <a
                                href="#all-notes"
                                className="hidden items-center gap-1 text-sm font-bold text-[#3157a8] sm:flex"
                            >
                                See all <FiChevronRight />
                            </a>
                        </div>

                        <div id="all-notes" className="grid gap-4 lg:grid-cols-3">
                            {recentNotes.map((note) => (
                                <article
                                    key={note.title}
                                    className="group rounded-2xl border border-slate-200/80 p-5 transition hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(49,87,168,0.08)]"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${note.color}`}>
                                            <FiBookOpen size={22} />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-bold leading-snug text-[#263450] group-hover:text-[#3157a8]">
                                                {note.title}
                                            </h3>
                                            <p className="mt-1 text-xs text-slate-500">{note.meta}</p>
                                        </div>
                                    </div>
                                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                                        <span className="flex items-center gap-1.5">
                                            <FiClock size={14} /> {note.date}
                                        </span>
                                        <span>{note.pages}</span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <footer id="contact" className="bg-[#18253d] text-white">
                <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-[1.2fr_1fr_1fr]">
                    <div>
                        <div className="flex items-center gap-3">
                            <img
                                src={khwopaLogo}
                                alt=""
                                className="h-12 w-12 rounded-lg bg-white object-contain p-1"
                            />
                            <div>
                                <h2 className="font-bold">Khwopa College of Engineering</h2>
                                <p className="mt-0.5 text-sm text-blue-100/70">Digital Library</p>
                            </div>
                        </div>
                        <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100/70">
                            Need help finding a resource? Get in touch with Khwopa College of Engineering.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold">Contact us</h3>
                        <ul className="mt-4 space-y-3 text-sm text-blue-100/80">
                            <li className="flex items-start gap-3">
                                <FiMapPin className="mt-0.5 shrink-0 text-blue-300" />
                                <span>Libali, Bhaktapur-8, Nepal</span>
                            </li>
                            <li>
                                <a
                                    href="tel:+97715122012"
                                    className="flex items-center gap-3 transition hover:text-white"
                                >
                                    <FiPhone className="shrink-0 text-blue-300" />
                                    <span>+977 1-5122012, 5122098</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:info@khwopa.edu.np"
                                    className="flex items-center gap-3 transition hover:text-white"
                                >
                                    <FiMail className="shrink-0 text-blue-300" />
                                    <span>info@khwopa.edu.np</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold">Explore the library</h3>
                        <ul className="mt-4 space-y-3 text-sm text-blue-100/80">
                            <li><a className="transition hover:text-white" href="#browse">Browse resources</a></li>
                            <li><a className="transition hover:text-white" href="#departments">Departments</a></li>
                            <li><a className="transition hover:text-white" href="#recent">Recently added</a></li>
                            <li>
                                <a
                                    className="transition hover:text-white"
                                    href="https://khwopa.edu.np/site/contact.html"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    College website
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10">
                    <div className="mx-auto max-w-7xl px-5 py-4 text-xs text-blue-100/60 sm:px-8">
                        Khwopa College of Engineering Digital Library
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;