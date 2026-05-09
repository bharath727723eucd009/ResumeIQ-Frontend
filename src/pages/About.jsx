import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Sparkles, Trophy, Layers, Rocket, ShieldCheck } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const teamMembers = [
  {
    name: 'Bharath Kumar P',
    role: 'Team Lead',
    bio: 'Drives product direction and architecture decisions, coordinating frontend-backend integration and final delivery quality.',
    image: '/team/bharath-kumar-p.jpg',
    accent: 'from-blue-600 to-cyan-500',
    ribbon: 'Leadership & System Design',
  },
  {
    name: 'Nathikeshika',
    role: 'Team Member',
    bio: 'Focused on UX refinement, interaction flow, and interface consistency to keep the product intuitive and polished.',
    image: '/team/nathikeshika.jpg',
    accent: 'from-cyan-600 to-sky-500',
    ribbon: 'UX & Experience Flow',
  },
  {
    name: 'Karthickvelan',
    role: 'Team Member',
    bio: 'Strengthened backend reliability through stable API behavior, validation logic, and scalable feature implementation.',
    image: '/team/karthickvelan.jpg',
    accent: 'from-indigo-600 to-blue-500',
    ribbon: 'Backend Reliability',
  },
];

const cardVariants = {
  hidden: (index) => ({
    opacity: 0,
    x: index % 2 === 0 ? -90 : 90,
    y: 30,
    rotate: index % 2 === 0 ? -2 : 2,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

const About = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.18),transparent_35%),radial-gradient(circle_at_85%_8%,rgba(56,189,248,0.2),transparent_30%),linear-gradient(to_bottom,#f8fbff_0%,#f3f8ff_42%,#eef5ff_100%)]">
      <Header />

      <section className="relative pt-28 pb-16 px-6">
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blue-500 blur-[120px]" />
          <div className="absolute top-12 right-4 w-80 h-80 rounded-full bg-cyan-300 blur-[130px]" />
          <div className="absolute bottom-8 left-1/2 w-[28rem] h-[28rem] -translate-x-1/2 rounded-full bg-sky-200 blur-[135px]" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            className="glass rounded-[2rem] border border-blue-200/60 p-8 md:p-12 mb-10 shadow-[0_20px_60px_rgba(30,64,175,0.12)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-sm text-slate-700 border border-white/70">
                <Sparkles className="w-4 h-4 text-blue-600" />
                Meet The Team
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-sm text-slate-700 border border-white/70">
                <Users className="w-4 h-4 text-blue-600" />
                3 Members
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-4 tracking-tight">
              We Built This Together.
              <span className="block bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">About Our Team</span>
            </h1>

            <p className="text-slate-600 max-w-3xl text-base md:text-lg leading-relaxed">
              We are a focused 3-member team behind the AI Powered Resume Analyzer. Our mission is simple:
              convert resume data into actionable insights and make interview preparation smarter, faster, and more confident.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              <StatTile icon={Layers} value="Full-Stack" label="Build Approach" />
              <StatTile icon={ShieldCheck} value="Reliable" label="API + Data Flow" />
              <StatTile icon={Rocket} value="Review-Ready" label="Presentation Quality" />
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {teamMembers.map((member, index) => (
              <MemberCard key={member.name} member={member} index={index} />
            ))}
          </div>

          <motion.div
            className="glass rounded-[2rem] border border-blue-200/50 p-8 md:p-10 mt-12"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
          >
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-6 tracking-tight">How We Worked</h3>
            <div className="grid md:grid-cols-3 gap-5 text-slate-700">
              <div className="rounded-2xl bg-white/65 p-5 border border-white/80 hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center mb-4">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">Full-Stack Delivery</h3>
                <p className="text-sm leading-relaxed">Coordinated frontend and backend development to deliver one seamless end-to-end product flow.</p>
              </div>

              <div className="rounded-2xl bg-white/65 p-5 border border-white/80 hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-500 flex items-center justify-center mb-4">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">Review-Ready Focus</h3>
                <p className="text-sm leading-relaxed">Built with measurable outputs and structured modules to present clearly in academic project reviews.</p>
              </div>

              <div className="rounded-2xl bg-white/65 p-5 border border-white/80 hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-700 to-cyan-500 flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">Modern Experience</h3>
                <p className="text-sm leading-relaxed">Used glassmorphism and layered motion to keep the interface elegant, immersive, and memorable.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const StatTile = ({ icon: Icon, value, label }) => {
  return (
    <motion.div
      className="rounded-2xl border border-white/80 bg-white/65 px-4 py-4"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-3">
        <Icon className="w-4 h-4 text-white" />
      </div>
      <p className="text-slate-900 font-extrabold text-lg leading-none">{value}</p>
      <p className="text-slate-500 text-xs uppercase tracking-wide mt-1">{label}</p>
    </motion.div>
  );
};

const MemberCard = ({ member, index }) => {
  const [imgLoaded, setImgLoaded] = useState(true);

  return (
    <motion.article
      className="glass rounded-[1.8rem] border border-blue-200/60 p-6 md:p-7 group relative overflow-hidden shadow-[0_18px_36px_rgba(15,23,42,0.08)]"
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -10, scale: 1.015 }}
    >
      <div className={`absolute -right-14 -top-14 w-40 h-40 rounded-full bg-gradient-to-br ${member.accent} opacity-30 blur-2xl transition-transform duration-500 group-hover:scale-125`} />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.03))] pointer-events-none" />

      <div className="relative z-10">
        <div className="mb-5 flex items-start justify-between gap-3">
          {imgLoaded ? (
            <img
              src={member.image}
              alt={member.name}
              className="w-28 h-28 rounded-2xl object-cover border border-blue-100 shadow-lg"
              onError={() => setImgLoaded(false)}
            />
          ) : (
            <div className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${member.accent} shadow-lg flex items-center justify-center text-white text-2xl font-black`}>
              {member.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
            </div>
          )}

          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full bg-white/70 border border-white/80 text-slate-600">
            {member.ribbon}
          </span>
        </div>

        <h2 className="text-[1.65rem] font-black text-slate-900 mb-1 tracking-tight">{member.name}</h2>
        <p className="inline-flex items-center text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 mb-4">
          {member.role}
        </p>

        <p className="text-slate-600 leading-relaxed text-[15px]">{member.bio}</p>
      </div>
    </motion.article>
  );
};

export default About;
