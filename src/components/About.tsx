import { motion } from "framer-motion";
import { Award, Users, ChefHat } from "lucide-react";
import aboutImage from "@/assets/about-restaurant.jpg";

const stats = [
  { icon: Award, value: "15+", label: "Awards" },
  { icon: Users, value: "50K+", label: "Happy Guests" },
  { icon: ChefHat, value: "30+", label: "Master Chefs" },
];

const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[100px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-float)]">
              <img
                src={aboutImage}
                alt="Luxury restaurant interior with warm amber lighting"
                className="w-full h-[400px] md:h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />
            </div>

            {/* Floating stat */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-4 md:right-[-2rem] glass rounded-2xl p-5 shadow-[var(--shadow-card)]"
            >
              <p className="font-display text-3xl font-bold text-gradient-gold">
                Since 2008
              </p>
              <p className="font-body text-xs text-muted-foreground mt-1">
                Redefining Fine Dining
              </p>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-primary mb-4">
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-depth mb-6">
              A Legacy of{" "}
              <span className="text-gradient-gold">Flavor</span>
            </h2>
            <div className="space-y-4 mb-10">
              <p className="font-body text-muted-foreground leading-relaxed">
                Born from a passion for culinary excellence, Aureum has been
                pushing the boundaries of gastronomy for over 15 years. Our
                kitchen is a stage where the finest ingredients perform an
                unforgettable symphony of taste.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                Every dish is a masterpiece — meticulously crafted by our
                world-class chefs, using time-honored techniques paired with
                modern innovation. From farm to table, we curate an experience
                that transcends dining.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.15 }}
                  className="text-center glass rounded-xl p-4"
                >
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
