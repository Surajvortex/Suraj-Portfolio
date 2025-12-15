import React from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-green-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          <div className="space-y-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-cream mb-6">Let's Work Together</h2>
              <p className="text-cream/70 text-lg leading-relaxed font-light">
                Have a project in mind or want to discuss the latest tech trends? I'm always open to new opportunities and interesting conversations.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-cream/5 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-lg shadow-black/5">
                  <Mail className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-cream font-serif text-xl mb-1">Email</h3>
                  <a href="mailto:surajgiri2002x@gmail.com" className="text-cream/60 font-light hover:text-white transition-colors">surajgiri2002x@gmail.com</a>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-cream/5 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-lg shadow-black/5">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-cream font-serif text-xl mb-1">Location</h3>
                    <p className="text-cream/60 font-light">
                      10, Ashoka Road, Plot 7, Jantar Mantar,<br />
                      New Delhi, 110001
                    </p>
                  </div>
                </div>

                {/* Google Map Embed */}
                <div className="rounded-3xl overflow-hidden border border-white/10 shadow-lg h-60 w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.164836696773!2d77.2144214761492!3d28.624816984428747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd343c654303%3A0x6d8b9835821033b0!2sJantar%20Mantar%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1709664000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Location Map"
                  />
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-6 bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-black/20" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold text-green-dark uppercase tracking-wider ml-2">Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-cream border-2 border-green-dark/5 rounded-2xl px-6 py-4 text-green-dark focus:outline-none focus:border-accent/50 focus:bg-white transition-all placeholder-green-dark/30"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-bold text-green-dark uppercase tracking-wider ml-2">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-cream border-2 border-green-dark/5 rounded-2xl px-6 py-4 text-green-dark focus:outline-none focus:border-accent/50 focus:bg-white transition-all placeholder-green-dark/30"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-bold text-green-dark uppercase tracking-wider ml-2">Message</label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-cream border-2 border-green-dark/5 rounded-2xl px-6 py-4 text-green-dark focus:outline-none focus:border-accent/50 focus:bg-white transition-all resize-none placeholder-green-dark/30"
                placeholder="Tell me about your project..."
              />
            </div>

            <button type="submit" className="w-full bg-green-dark text-white font-bold py-5 rounded-2xl hover:bg-accent transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 duration-300 flex items-center justify-center gap-3 group">
              Send Message
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;