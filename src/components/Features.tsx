import { motion } from "framer-motion";
import { Truck, Leaf, ShieldCheck, Clock } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Swift Delivery",
    description: "Fresh to your doorstep within 30 minutes, guaranteed.",
  },
  {
    icon: Leaf,
    title: "Farm Fresh",
    description: "Locally sourced, organic ingredients from trusted farms.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "End-to-end encrypted transactions for your peace of mind.",
  },
  {
    icon: Clock,
    title: "24/7 Available",
    description: "Order anytime. Our kitchen never sleeps.",
  },
];

const Features = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-primary mb-4">
            Why Choose Us
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-depth">
            Crafted with <span className="text-gradient-gold">Excellence</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="card-3d glass rounded-2xl p-8 h-full relative overflow-hidden">
                {/* Hover glow */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500 rounded-2xl" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:shadow-[var(--shadow-gold)] transition-shadow duration-500">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
