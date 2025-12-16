import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { SKILLS, HERO_DATA } from '../constants';

const About: React.FC = () => {
  // Filter for top skills to show in chart
  const chartData = SKILLS.slice(0, 5);

  return (
    <section id="about" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text Content */}
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-green-dark p-1 shadow-xl rotate-3">
                <img
                  src={HERO_DATA.profileImage}
                  alt={HERO_DATA.name}
                  className="w-full h-full rounded-xl object-cover object-top -rotate-3 transition-transform hover:rotate-0"
                />
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-green-dark">
                About Me
              </h2>
            </div>

            <div className="space-y-6 text-lg text-green-dark/80 leading-relaxed font-light">
              <p>
                I'm a passionate developer with a knack for building robust, scalable web applications.
                My journey began 5 years ago, and I've since had the privilege of working with startups
                and digital agencies to bring creative ideas to life.
              </p>
              <p>
                I specialize in the JavaScript ecosystem, particularly <strong className="font-semibold text-green-dark">React, TypeScript, and Node.js</strong>.
                Recently, I've been diving deep into Generative AI, integrating tools like the Gemini API
                to create smarter, more intuitive user interfaces.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-6 bg-white rounded-3xl shadow-sm border border-green-dark/5 hover:shadow-md transition-shadow">
                <h3 className="text-4xl font-serif text-accent mb-1">5+</h3>
                <p className="text-green-dark/60 font-medium tracking-wide text-sm">Years Experience</p>
              </div>
              <div className="p-6 bg-white rounded-3xl shadow-sm border border-green-dark/5 hover:shadow-md transition-shadow">
                <h3 className="text-4xl font-serif text-accent mb-1">50+</h3>
                <p className="text-green-dark/60 font-medium tracking-wide text-sm">Projects Completed</p>
              </div>
            </div>
          </div>

          {/* Chart Content */}
          <div className="h-[450px] w-full bg-white rounded-[2rem] p-8 border border-green-dark/5 shadow-xl shadow-green-dark/5 flex flex-col">
            <h3 className="text-2xl font-serif text-green-dark mb-8 flex-shrink-0">Top Technical Skills</h3>
            <div className="flex-1 min-h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                  <XAxis type="number" hide domain={[0, 100]} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="#1a4731"
                    width={100}
                    tick={{ fill: '#1a4731', fontSize: 13, fontWeight: 500 }}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid rgba(26, 71, 49, 0.1)', borderRadius: '12px', color: '#1a4731', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    itemStyle={{ color: '#1a4731', fontWeight: 600 }}
                    cursor={{ fill: 'rgba(26, 71, 49, 0.05)' }}
                  />
                  <Bar dataKey="level" radius={[0, 6, 6, 0]} barSize={24}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#1a4731' : '#eda751'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;