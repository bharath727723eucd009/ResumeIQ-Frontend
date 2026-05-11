import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import ParallaxSection from './ParallaxSection';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer @ Google',
      content: 'The AI interview coach helped me prepare for FAANG interviews. Got my dream job in 3 weeks!',
      rating: 5,
    },
    {
      name: 'Marcus Johnson',
      role: 'Full Stack Developer @ Meta',
      content: 'Resume scanner identified gaps I never noticed. Increased my interview callbacks by 300%.',
      rating: 5,
    },
    {
      name: 'Priya Patel',
      role: 'Data Scientist @ Amazon',
      content: 'Skill gap analysis was spot-on. The personalized learning path landed me at Amazon.',
      rating: 5,
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Success Stories</span>
          </h2>
          <p className="text-base sm:text-xl text-slate-600">Join thousands who landed their dream jobs</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <ParallaxSection key={index} speed={index % 2 === 0 ? 0.3 : -0.3}>
              <motion.div
                className="glass rounded-2xl p-6 h-full"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">{testimonial.content}</p>
                <div className="border-t border-blue-200 pt-4">
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </motion.div>
            </ParallaxSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
