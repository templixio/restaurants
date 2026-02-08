import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroBurger from "@/assets/hero-burger.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: "var(--gradient-radial-gold)" }}
      />

      {/* Floating abstract shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/5 blur-3xl float-delayed" />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-gold-light/5 blur-2xl float-slow" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-primary mb-4 md:mb-6"
            >
              Premium Dining Experience
            </motion.p>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] text-depth mb-6">
              <span className="block text-foreground">Taste</span>
              <span className="block text-gradient-gold mt-1">The Art</span>
              <span className="block text-foreground/80 text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-2">
                of Perfection
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="font-body text-muted-foreground text-base md:text-lg max-w-md mx-auto lg:mx-0 mb-8"
            >
              Where culinary mastery meets modern elegance. Every dish crafted
              with passion, served with perfection.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#menu"
                className="group relative inline-flex items-center justify-center px-8 py-4 font-body text-sm font-semibold tracking-wider uppercase rounded-full bg-primary text-primary-foreground overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_hsl(var(--gold)/0.4)]"
              >
                <span className="relative z-10">Explore Menu</span>
                <div className="absolute inset-0 bg-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center px-8 py-4 font-body text-sm font-medium tracking-wider uppercase rounded-full border border-foreground/20 text-foreground/80 hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                Our Story
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-lg">
              {/* Glow behind image */}
              <div className="absolute inset-0 rounded-3xl bg-primary/10 blur-3xl scale-110" />

              <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-float)] card-3d">
                <img
                  src={heroBurger}
                  alt="Premium gourmet burger with cinematic lighting"
                  className="w-full h-auto object-cover"
                  loading="eager"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>

              {/* Floating price badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 md:bottom-4 md:right-[-2rem] glass rounded-2xl px-5 py-3 shadow-[var(--shadow-card)]"
              >
                <p className="font-body text-xs text-muted-foreground">Starting from</p>
                <p className="font-display text-2xl font-bold text-gradient-gold">$29</p>
              </motion.div>

              {/* Floating rating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-4 -left-4 md:top-4 md:left-[-2rem] glass rounded-2xl px-4 py-2.5 shadow-[var(--shadow-card)]"
              >
                <p className="font-body text-xs text-muted-foreground">Rating</p>
                <p className="font-display text-xl font-bold text-foreground">
                  4.9 <span className="text-primary">★</span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
