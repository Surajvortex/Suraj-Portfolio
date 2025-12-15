
import React from 'react';
import { EXPERIENCES } from '../constants';
import { Briefcase, Calendar } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-cream relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-serif text-green-dark mb-16 text-center">
          Professional <span className="italic text-accent">Journey</span>
        </h2>

        <div className="space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <div key={exp.id} className="relative pl-8 md:pl-0">

              {/* Timeline Line */}
              <div className="md:hidden absolute left-2 top-2 bottom-[-48px] w-0.5 bg-green-dark/10" />

              <div className={`md:flex items-start justify-between ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} gap-8 group`}>

                {/* Date for Desktop */}
                <div className={`hidden md:block w-1/2 ${index % 2 === 1 ? 'text-left' : 'text-right'}`}>
                  <span className="text-xl font-serif text-green-dark block mb-1">{exp.period}</span>
                  <span className="text-accent font-medium uppercase tracking-wider text-sm">{exp.company}</span>
                </div>

                {/* Center Node */}
                <div className="absolute left-0 md:static flex items-center justify-center">
                  <div className="w-4 h-4 bg-cream border-2 border-green-dark rounded-full z-10 group-hover:scale-125 group-hover:bg-accent group-hover:border-accent transition-all duration-300" />
                  <div className="hidden md:block absolute w-0.5 h-full bg-green-dark/10 -z-10" />
                </div>

                {/* Content Card */}
                <div className="w-full md:w-1/2">
                  <div className="bg-white border border-green-dark/5 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-green-dark/5 transition-all duration-300 hover:-translate-y-1">
                    <div className="md:hidden mb-4 flex items-center gap-2 text-sm">
                      <span className="text-green-dark font-bold bg-green-dark/5 px-3 py-1 rounded-full">{exp.period}</span>
                      <span className="text-green-dark/60 font-medium">{exp.company}</span>
                    </div>
                    <h3 className="text-xl font-bold text-green-dark mb-4 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-accent" />
                      {exp.role}
                    </h3>
                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-green-dark/70 text-sm leading-relaxed flex items-start">
                          <span className="mr-3 text-accent mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
