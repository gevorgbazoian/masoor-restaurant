"use client";

import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface MenuItem {
  name: string;
  price: string;
  description: string;
  badge?: string;
}

const menuData: Record<string, MenuItem[]> = {
  breakfast: [
    {
      name: "Armenian Breakfast Tray",
      price: "$12.00",
      description: "Lavash, string cheese, goat cheese, honey, walnuts, fresh tomatoes, cucumbers, black olives, and sunny-side-up eggs.",
      badge: "Traditional",
    },
    {
      name: "Cozy Croissant Benedict",
      price: "$14.00",
      description: "Freshly baked butter croissant, poached eggs, smoked salmon, capers, and walnut-infused hollandaise sauce.",
      badge: "Chef's Special",
    },
    {
      name: "Masoor Shakshuka",
      price: "$11.00",
      description: "Eggs poached in a savory sauce of tomatoes, olive oil, bell peppers, onions, and fresh Armenian mountain herbs.",
    },
    {
      name: "Honey & Nut Porridge",
      price: "$8.50",
      description: "Oats cooked in almond milk, drizzled with wild organic honey, toasted almonds, walnuts, and fresh berries.",
      badge: "Healthy",
    },
  ],
  soups: [
    {
      name: "Spas (Armenian Yogurt Soup)",
      price: "$8.00",
      description: "Creamy traditional hot or cold yogurt soup cooked with hulled wheat berries, butter, and fresh mountain mint.",
      badge: "Vegetarian",
    },
    {
      name: "Wild Mushroom Cream Soup",
      price: "$10.00",
      description: "Rich forest mushroom purée, white truffle oil drizzle, fresh cream, and crispy sage, served with garlic crostini.",
    },
    {
      name: "Traditional Harissa",
      price: "$12.00",
      description: "Authentic, slow-cooked cracked wheat and shredded chicken porridge, served hot with melted butter.",
      badge: "Hearty",
    },
  ],
  salads: [
    {
      name: "Yerevan Garden Salad",
      price: "$9.00",
      description: "Fresh heritage tomatoes, crisp cucumbers, red onion, hot pepper, basil, tarragon, and coriander with olive oil dressing.",
      badge: "Vegetarian",
    },
    {
      name: "Fig & Goat Cheese Salad",
      price: "$13.00",
      description: "Caramelized baby figs, warm local goat cheese, baby arugula, wild walnuts, and sweet balsamic pomegranate glaze.",
      badge: "Chef's Special",
    },
    {
      name: "European Salmon Caesar",
      price: "$15.00",
      description: "Grilled Sevan trout fillet, romaine lettuce, parmesan cheese, crispy garlic sourdough croutons, house Caesar dressing.",
    },
  ],
  "main courses": [
    {
      name: "Khorovats Pork Chop",
      price: "$22.00",
      description: "Charcoal-grilled premium pork chop marinated in signature Armenian dry herbs, served with roasted tomatoes and onions.",
      badge: "Best Seller",
    },
    {
      name: "Grape Leaves Beef Dolma",
      price: "$18.00",
      description: "Tender grape leaves stuffed with spiced minced beef, rice, and herbs, served with warm garlic-matzoon yogurt sauce.",
      badge: "Traditional",
    },
    {
      name: "Trout in Lavash",
      price: "$24.00",
      description: "Fresh Sevan trout fillet baked inside lavash bread with wild tarragon, fresh butter, lemon slices, and sweet red pepper.",
    },
    {
      name: "Aged Ribeye Steak",
      price: "$32.00",
      description: "300g premium aged beef ribeye, grilled with herb butter, served with roasted baby potatoes and rich red wine reduction.",
    },
  ],
  pizza: [
    {
      name: "Masoor Special Pizza",
      price: "$16.00",
      description: "Cured Armenian beef basturma, sujuk, mozzarella, cherry tomatoes, fresh baby arugula, and extra virgin olive oil.",
      badge: "Spicy",
    },
    {
      name: "Truffle Mushroom Pizza",
      price: "$17.00",
      description: "Sautéed wild forest mushrooms, white truffle oil, mozzarella cheese, parmesan flakes, and fresh mountain thyme.",
    },
    {
      name: "Classic Margherita",
      price: "$14.00",
      description: "Authentic San Marzano tomato sauce, fresh buffalo mozzarella, fresh basil leaves, and a drizzle of olive oil.",
      badge: "Vegetarian",
    },
  ],
  desserts: [
    {
      name: "Traditional Masoor Gata",
      price: "$7.00",
      description: "Warm, flaky Armenian sweet bread pastry stuffed with sweet butter and toasted flour filling, served with honey syrup.",
      badge: "Must Try",
    },
    {
      name: "Pomegranate Panna Cotta",
      price: "$9.00",
      description: "Silky, vanilla-bean infused panna cotta, topped with a fresh, tart Armenian pomegranate reduction gel and mint.",
    },
    {
      name: "Molten Chocolate Lava Cake",
      price: "$10.00",
      description: "Decadent dark chocolate cake with a rich liquid hot center, served with vanilla ice cream and caramelized walnuts.",
    },
  ],
  drinks: [
    {
      name: "Signature Pomegranate Mojito",
      price: "$10.00",
      description: "White rum, fresh pomegranate seeds, fresh lime juice, mint leaves, simple syrup, topped with sparkling club soda.",
      badge: "Popular",
    },
    {
      name: "Karas Vintage Red Wine",
      price: "$9.00",
      description: "Glass of premium Armenian dry red wine from the Armavir region, characterized by rich red berry and oak aromas.",
    },
    {
      name: "Sand-Brewed Armenian Coffee",
      price: "$4.00",
      description: "Traditional strong black coffee slowly brewed in a copper jazzve on hot sand, served with a sweet dried fruit piece.",
      badge: "Traditional",
    },
    {
      name: "House Tarragon Lemonade",
      price: "$5.00",
      description: "Refreshing cold homemade lemonade made with fresh tarragon leaves, lemon juice, and pure cane sugar syrup.",
    },
  ],
};

const categories = ["breakfast", "soups", "salads", "main courses", "pizza", "desserts", "drinks"];

export default function FeaturedMenu() {
  const [activeCategory, setActiveCategory] = useState("main courses");
  const gridRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // GSAP: Animate items on category change
  useGSAP(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.children;
    
    // Animate current cards out, then anim active cards in
    gsap.fromTo(
      cards,
      { opacity: 0, scale: 0.9, y: 15 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
      }
    );
  }, [activeCategory]);

  // GSAP: Initial load reveal for the whole section
  useGSAP(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(".section-reveal");
    gsap.fromTo(
      elements,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="menu"
      className="py-24 md:py-32 bg-warm-white border-b border-cream/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 section-reveal">
          <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Exquisite Menu
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            Featured Delicacies
          </h2>
          <p className="font-sans text-charcoal/70 font-light leading-relaxed">
            Carefully curated dishes blending the authenticity of Armenian cuisine with the fine dining traditions of Europe.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16 section-reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-serif text-sm tracking-wider uppercase transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-walnut text-warm-white border-walnut shadow-md"
                  : "bg-transparent text-charcoal/80 border-cream/60 hover:border-walnut/40 hover:text-walnut"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 min-h-[400px]"
        >
          {menuData[activeCategory].map((item) => (
            <div
              key={item.name}
              className="group p-6 rounded-xl border border-cream/20 hover:border-cream/80 hover:bg-cream/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Name & Price */}
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-serif text-xl md:text-2xl text-charcoal font-semibold tracking-wide group-hover:text-walnut transition-colors duration-300">
                    {item.name}
                  </h3>
                  <span className="font-serif text-lg font-bold text-walnut whitespace-nowrap ml-4">
                    {item.price}
                  </span>
                </div>

                {/* Thin Dotted Border Divider */}
                <div className="w-full h-[1px] border-b border-dashed border-cream/80 my-3" />

                {/* Description */}
                <p className="font-sans text-sm text-charcoal/70 font-light leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Badge/Tags */}
              {item.badge && (
                <div className="self-start text-[10px] font-sans font-semibold tracking-widest text-olive uppercase bg-olive/10 px-3 py-1 rounded-full">
                  {item.badge}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
