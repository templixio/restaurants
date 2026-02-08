import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import productBurger from "@/assets/product-burger.jpg";
import productPizza from "@/assets/product-pizza.jpg";
import productSushi from "@/assets/product-sushi.jpg";
import productDessert from "@/assets/product-dessert.jpg";

const categories = ["All", "Burgers", "Pizza", "Sushi", "Desserts"];

const menuItems = [
  {
    name: "Wagyu Truffle Burger",
    category: "Burgers",
    price: 34,
    image: productBurger,
    tag: "Chef's Pick",
  },
  {
    name: "Margherita Classica",
    category: "Pizza",
    price: 28,
    image: productPizza,
    tag: "Popular",
  },
  {
    name: "Omakase Selection",
    category: "Sushi",
    price: 52,
    image: productSushi,
    tag: "Premium",
  },
  {
    name: "Chocolate Fondant",
    category: "Desserts",
    price: 18,
    image: productDessert,
    tag: "New",
  },
];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { addItem } = useCart();

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent/5 blur-[80px]" />
      <div className="absolute top-20 right-0 w-64 h-64 rounded-full bg-primary/5 blur-[60px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-primary mb-4">
            Our Collection
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-depth">
            The <span className="text-gradient-gold">Menu</span>
          </h2>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-body text-sm tracking-wider px-5 py-2 rounded-full transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-[var(--shadow-gold)]"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filtered.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              layout
              className="group"
            >
              <div className="card-3d glass rounded-2xl overflow-hidden h-full flex flex-col">
                {/* Image */}
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />

                  {/* Tag */}
                  <span className="absolute top-4 left-4 font-body text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-primary/90 text-primary-foreground">
                    {item.tag}
                  </span>

                  {/* Floating price */}
                  <motion.div
                    className="absolute bottom-4 right-4 glass rounded-xl px-3 py-1.5"
                  >
                    <span className="font-display text-lg font-bold text-gradient-gold">
                      ${item.price}
                    </span>
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {item.name}
                    </h3>
                    <p className="font-body text-xs text-muted-foreground tracking-wider uppercase">
                      {item.category}
                    </p>
                  </div>

                  <button
                    onClick={() => addItem({ name: item.name, category: item.category, price: item.price, image: item.image })}
                    className="mt-4 group/btn flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-primary/30 text-primary font-body text-sm font-medium tracking-wider uppercase transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[var(--shadow-gold)]"
                  >
                    <Plus size={16} />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 font-body text-sm tracking-wider uppercase text-primary hover:text-gold-light transition-colors"
          >
            <ShoppingBag size={16} />
            View Full Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
