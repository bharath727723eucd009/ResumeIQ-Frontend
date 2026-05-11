import { motion } from 'framer-motion';
import { FileText, AlertTriangle, Zap, DollarSign, Scale, UserCheck } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TermsOfService = () => {
  const sections = [
    {
      icon: UserCheck,
      title: 'User Eligibility',
      content: [
        'You must be at least 13 years old to use ResumeIQ',
        'You must have the legal capacity to enter into binding contracts',
        'If under 18, you should have parental consent',
        'You are responsible for all activities on your account',
        'You agree to provide accurate, current, and complete information',
      ],
    },
    {
      icon: Zap,
      title: 'Service Usage',
      content: [
        'ResumeIQ is provided on an "as-is" and "as-available" basis',
        'We grant you a limited, non-exclusive, non-transferable license to use our platform',
        'You agree to use the service only for lawful purposes',
        'You may not reverse engineer, decompile, or attempt to discover source code',
        'You may not use automated tools, bots, or scrapers without permission',
      ],
    },
    {
      icon: DollarSign,
      title: 'Payment & Billing',
      content: [
        'Free tier offers limited resume analyses and features',
        'Premium plans include unlimited analyses and advanced features',
        'Subscription charges are billed automatically on your chosen frequency',
        'All prices are in USD unless otherwise stated',
        'Refunds are available within 14 days of purchase for unused services',
        'Price changes are subject to 30 days advance notice',
      ],
    },
    {
      icon: AlertTriangle,
      title: 'Limitations of Liability',
      content: [
        'ResumeIQ is not responsible for any indirect, incidental, or consequential damages',
        'Our total liability is limited to the amount you paid for the service in the last 12 months',
        'We do not guarantee specific job offers or interview success',
        'AI analysis is provided as recommendations only, not guaranteed outcomes',
        'Users are responsible for verifying all information and recommendations',
      ],
    },
    {
      icon: Scale,
      title: 'Intellectual Property',
      content: [
        'All content, features, and functionality are owned by ResumeIQ or our licensors',
        'You retain ownership of your resume and uploaded documents',
        'You grant ResumeIQ a license to use your data to improve our services',
        'You may not copy, modify, or distribute our platform without permission',
        'Third-party trademarks and logos are the property of their respective owners',
      ],
    },
    {
      icon: FileText,
      title: 'Account & Conduct',
      content: [
        'You are responsible for maintaining the confidentiality of your password',
        'You agree to notify us immediately of any unauthorized account access',
        'You may not engage in harassment, hate speech, or illegal activities',
        'You may not upload malware, viruses, or harmful code',
        'Violation of these terms may result in account suspension or termination',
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
              <FileText className="w-16 h-16 text-blue-600" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Terms of Service</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Please read these terms carefully before using ResumeIQ. By accessing or using our platform, you agree to be bound by these terms and conditions.
            </p>
            <p className="text-sm text-slate-500 mt-6">Last updated: May 2026 • Effective: May 1, 2026</p>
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
                      <span className="w-2 h-2 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                      <span className="text-slate-700 leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Disclaimer */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8 sm:p-10 border border-yellow-200/40 bg-gradient-to-br from-yellow-50/50 to-amber-50/50"
            >
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Disclaimer</h3>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    ResumeIQ provides AI-powered analysis and recommendations for educational and professional purposes only. Our service does not guarantee job interviews, job offers, or employment outcomes. Results vary based on individual circumstances, market conditions, and user implementation of recommendations.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Users are responsible for verifying all information and recommendations before implementing them. We recommend consulting with professional career coaches or recruiters for personalized advice.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Modifications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8 sm:p-10 border border-blue-200/30"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Modifications to Terms</h3>
              <p className="text-slate-700 leading-relaxed mb-4">
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to our website. Your continued use of ResumeIQ following any modifications constitutes your acceptance of the revised terms.
              </p>
              <p className="text-slate-700 leading-relaxed">
                If you do not agree with any modifications, your sole remedy is to discontinue using ResumeIQ. We encourage you to review these terms periodically for updates.
              </p>
            </motion.div>

            {/* Governing Law */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8 sm:p-10 border border-blue-200/30"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Governing Law</h3>
              <p className="text-slate-700 leading-relaxed mb-4">
                These terms are governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.
              </p>
              <p className="text-slate-700 leading-relaxed mb-4">
                Any legal action or proceeding arising under these terms shall be brought exclusively in the federal or state courts located in California.
              </p>
              <p className="text-slate-700 leading-relaxed">
                <strong>Contact:</strong> For questions about these terms, contact bharathkumarpudumai@gmail.com
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsOfService;
