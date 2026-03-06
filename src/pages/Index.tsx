import heroBg from "@/assets/hero-bg.jpg";

const NAV_LINKS = ["About", "Education", "Skills", "Interests"];

const EDUCATION = [
  {
    title: "B.E. in Computer Engineering",
    place: "Vidyalankar Institute of Technology, Wadala, Mumbai",
    detail: "CGPA: 8.06",
  },
  {
    title: "Diploma in Computer Engineering",
    place: "Vidyalankar Polytechnic, Mumbai",
    detail: "83%",
  },
  {
    title: "Schooling",
    place: "Our Lady of Good Counsel High School, Mumbai",
    detail: "80%",
  },
];

const SKILLS = [
  "React", "React Native", "TypeScript", "JavaScript",
  "Tailwind CSS", "HTML5", "CSS3", "Redux",
  "REST APIs", "Git", "Responsive Design", "UI/UX",
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <span className="font-display text-xl font-bold text-primary">AI.</span>
          <ul className="hidden md:flex gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="relative z-10 container mx-auto px-6 text-center animate-fade-up">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">Frontend Developer</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6">
            Aditya <span className="text-gradient">Ingle</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary-foreground max-w-2xl mx-auto mb-8">
            4.5 years crafting web &amp; mobile experiences. Based in Mumbai.
          </p>
          <a
            href="#about"
            className="inline-block border border-primary text-primary px-8 py-3 rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Know More
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-8 text-gradient inline-block">About Me</h2>
          <p className="text-secondary-foreground leading-relaxed text-lg">
            Born and brought up in Mumbai, I'm a passionate frontend developer specializing in
            building high‑quality web and mobile applications. With 4.5 years of hands-on experience
            in React and React Native ecosystems, I love turning complex problems into clean,
            intuitive interfaces that users enjoy.
          </p>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-card">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 text-gradient inline-block">Education</h2>
          <div className="space-y-8">
            {EDUCATION.map((e, i) => (
              <div
                key={i}
                className="relative pl-8 border-l-2 border-primary/30 hover:border-primary transition-colors"
              >
                <div className="absolute left-[-7px] top-1 w-3 h-3 rounded-full bg-primary" />
                <h3 className="font-display text-xl font-semibold text-foreground">{e.title}</h3>
                <p className="text-muted-foreground mt-1">{e.place}</p>
                {e.detail && <span className="inline-block mt-2 text-sm text-primary font-medium">{e.detail}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 text-gradient inline-block">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {SKILLS.map((s) => (
              <span
                key={s}
                className="px-5 py-2.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium border border-border hover:border-primary hover:text-primary transition-all cursor-default"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Interests */}
      <section id="interests" className="py-24 bg-card">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-8 text-gradient inline-block">Interests</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-secondary border border-border glow">
              <span className="text-3xl mb-3 block">🎮</span>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Gaming</h3>
              <p className="text-muted-foreground text-sm">Love unwinding with PS4 sessions — from open‑world adventures to competitive multiplayer.</p>
            </div>
            <div className="p-6 rounded-xl bg-secondary border border-border glow">
              <span className="text-3xl mb-3 block">🎬</span>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Thriller &amp; Horror</h3>
              <p className="text-muted-foreground text-sm">A huge fan of thriller and horror series &amp; movies — always hunting for the next edge‑of‑seat watch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <a href="mailto:adityaingle39@gmail.com" className="text-primary hover:underline text-sm font-medium">
            adityaingle39@gmail.com
          </a>
          <p className="text-muted-foreground text-sm mt-2">
            © {new Date().getFullYear()} Aditya Ingle · Built with React &amp; Tailwind
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
