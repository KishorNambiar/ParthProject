import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Linkedin, Mail } from 'lucide-react';

const teamMembers = [
  {
    name: "Parth Patil",
    role: "Founder & Master Detailer",
    image: "https://i.ibb.co/mrBsw5D3/Parth-Patil-jpg.jpg",
    bio: "With over 10 years of experience in luxury car care, Parth leads the team with clinical precision and a passion for perfection.",
    social: {
      instagram: "#",
      linkedin: "#",
      email: "parth@detailingmafia.com"
    }
  },
  {
    name: "Aslam Khan",
    role: "Lead Paint Correction Specialist",
    image: "https://i.ibb.co/sJwNdkmN/Aslam-Khan-jpg.jpg",
    bio: "Aslam is our resident wizard when it comes to paint restoration. He can bring back the mirror finish to even the most neglected surfaces.",
    social: {
      instagram: "#",
      linkedin: "#",
      email: "aslam@detailingmafia.com"
    }
  },
  {
    name: "Ritesh Gupta",
    role: "Interior Restoration Expert",
    image: "https://i.ibb.co/Sw2nqRBL/Ritest-Gupta-jpg.jpg",
    bio: "Ritesh handles our deep interior detailing. His attention to detail ensures that every inch of your car's cabin feels brand new.",
    social: {
      instagram: "#",
      linkedin: "#",
      email: "ritesh@detailingmafia.com"
    }
  }
];

export default function Team() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="w-full bg-slate-900 py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-600 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">Meet The <span className="text-primary">Mafia</span></h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            The skilled hands behind every transformation. Our team of certified specialists is dedicated to the art of automotive perfection.
          </p>
        </div>
      </div>

      {/* Team Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex gap-4">
                    <a href={member.social.instagram} className="text-white hover:text-primary transition-colors">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href={member.social.linkedin} className="text-white hover:text-primary transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={`mailto:${member.social.email}`} className="text-white hover:text-primary transition-colors">
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-primary font-bold text-sm uppercase tracking-wider mb-4">{member.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Values Section */}
      <section className="bg-white py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4">Our Core Values</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                <span className="text-2xl font-black">01</span>
              </div>
              <h4 className="text-xl font-bold mb-3">Precision</h4>
              <p className="text-slate-500 text-sm">We believe perfection is in the details. No corner is left untouched.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                <span className="text-2xl font-black">02</span>
              </div>
              <h4 className="text-xl font-bold mb-3">Integrity</h4>
              <p className="text-slate-500 text-sm">Honest advice and transparent pricing. We treat your car like our own.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                <span className="text-2xl font-black">03</span>
              </div>
              <h4 className="text-xl font-bold mb-3">Innovation</h4>
              <p className="text-slate-500 text-sm">Using the latest tech and chemicals to provide the best possible results.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
