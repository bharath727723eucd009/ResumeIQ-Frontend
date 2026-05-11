import { motion } from 'framer-motion';
import { Shield, Eye, Lock, Users, Server, AlertCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: Eye,
      title: 'Information We Collect',
      content: [
        'Personal identification information (name, email address, phone number)',
        'Resume and professional documents you upload',
        'Job descriptions and preferences you provide',
        'Usage data and interaction patterns',
        'Device information (browser type, IP address, OS)',
      ],
    },
    {
      icon: Lock,
      title: 'How We Use Your Information',
      content: [
        'To provide and improve our AI analysis services',
        'To personalize your experience and recommendations',
        'To send you service-related notifications',
        'To analyze trends and usage patterns',
        'To comply with legal obligations',
      ],
    },
    {
      icon: Server,
      title: 'Data Storage & Security',
      content: [
        'Your data is encrypted using industry-standard SSL/TLS protocols',
        'We use secure cloud infrastructure (PostgreSQL with encrypted passwords)',
        'Regular security audits and penetration testing',
        'Data is backed up automatically and securely',
        'We never store your data on unsecured servers',
      ],
    },
    {
      icon: Users,
      title: 'Sharing Your Information',
      content: [
        'We do not sell your personal data to third parties',
        'We do not share your resume with recruiters without explicit consent',
        'We may share anonymized data for service improvement',
        'We comply with GDPR and data privacy regulations',
        'Only authorized staff members have access to your data',
      ],
    },
    {
      icon: AlertCircle,
      title: 'Your Rights',
      content: [
        'Right to access: You can request a copy of your data',
        'Right to correction: You can update your information',
        'Right to deletion: You can request data deletion (with some exceptions)',
        'Right to portability: You can export your data',
        'Right to opt-out: You can disable notifications and tracking',
      ],
    },
    {
      icon: Shield,
      title: 'Children\'s Privacy',
      content: [
        'ResumeIQ is not intended for users under 13 years old',
        'We do not knowingly collect data from children',
        'If we discover we have collected data from a child, we delete it immediately',
        'Parents/guardians can contact us to report concerns',
      ],
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20 sm:pt-24 pb-16">
        <motion.div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-600 rounded-full filter blur-[100px] animate-glow-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full filter blur-[120px] animate-glow-pulse" />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-400 rounded-full filter blur-[100px] animate-glow-pulse" />
        </motion.div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-6">
              <Shield className="w-16 h-16 text-blue-600" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Privacy Policy</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              We respect your privacy and are committed to protecting your personal data. This policy explains how we collect, use, and safeguard your information.
            </p>
            <p className="text-sm text-slate-500 mt-6">Last updated: May 2026</p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="space-y-8">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-8 sm:p-10 border border-blue-200/30 hover:border-blue-300/60 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                    {section.title}
                  </h2>
                </div>

                <ul className="space-y-3 pl-4">
                  {section.content.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      className="flex gap-3 items-start"
                    >
                      <span className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                      <span className="text-slate-700 leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8 sm:p-10 border border-blue-200/30 bg-gradient-to-br from-blue-50/50 to-cyan-50/50"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact Us</h3>
              <p className="text-slate-700 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us at:
              </p>
              <ul className="space-y-2 text-slate-700">
                <li>
                  <strong>Email:</strong> bharathkumarpudumai@gmail.com
                </li>
                <li>
                  <strong>Address:</strong> Coimbatore, Tamilnadu, India
                </li>
                <li>
                  <strong>Response Time:</strong> We typically respond within 48 hours
                </li>
              </ul>
            </motion.div>

            {/* Policy Updates */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8 sm:p-10 border border-blue-200/30"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Policy Updates</h3>
              <p className="text-slate-700 leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any significant changes by posting the updated policy on our website with a new "Last Updated" date. Your continued use of ResumeIQ following the posting of a revised Privacy Policy means you accept and agree to the changes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
