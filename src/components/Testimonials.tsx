import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alexandra Chen",
    role: "Food Critic, Gastronome Weekly",
    text: "Aureum redefines what fine dining means. Every bite was a revelation — a perfect harmony of flavor, texture, and artistry.",
    rating: 5,
    initials: "AC",
  },
  {
    name: "Marcus Delgado",
    role: "Michelin Guide Reviewer",
    text: "In a world of ordinary, Aureum stands extraordinary. The wagyu truffle burger alone is worth a cross-country trip.",
    rating: 5,
    initials: "MD",
  },
  {
    name: "Sophie Laurent",
    role: "Executive Chef & Author",
    text: "As a chef myself, I'm in awe. The attention to detail, the quality of ingredients — this is culinary perfection at its finest.",
    rating: 5,
    initials: "SL",
  },
  {
    name: "James Whitfield",
    role: "Lifestyle Blogger",
    text: "The ambiance, the service, the food — everything was impeccable. Aureum is not just a restaurant, it's an experience.",
    rating: 5,
    initials: "JW",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[100px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-primary mb-4">
            Testimonials
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-depth">
            What They <span className="text-gradient-gold">Say</span>
          </h2>
        </motion.div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="snap-center flex-shrink-0 w-[300px] md:w-auto"
            >
              <div className="card-3d glass rounded-2xl p-6 h-full flex flex-col relative overflow-hidden group">
                {/* Glass shine effect */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-primary text-primary"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-body text-sm text-foreground/80 leading-relaxed flex-1 mb-6">
                  "{t.text}"
                </p>

                {/* Avatar + Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shadow-[var(--shadow-gold)]">
                    <span className="font-display text-sm font-bold text-primary">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-foreground">
                      {t.name}
                    </p>
                    <p className="font-body text-xs text-muted-foreground">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
