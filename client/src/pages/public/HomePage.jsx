import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCpu,
  FiMonitor,
  FiPhone,
  FiSettings,
  FiSun,
  FiWifi,
  FiZap,
} from "react-icons/fi";
import api from "../../api/client";
import { getFallbackFeaturedProducts } from "../../data/catalog";
import PageTransition from "../../components/ui/PageTransition";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import ProductCard from "../../components/public/ProductCard";
import SkeletonCard from "../../components/ui/SkeletonCard";

const serviceCards = [
  {
    icon: FiMonitor,
    title: "Laptop Sales",
    text: "Premium new and clean UK-used laptops for creators, students and business teams.",
    to: "/products?category=laptops",
    image: "/assets/products/hp-elitebook-840-g5.jpg",
  },
  {
    icon: FiSettings,
    title: "Laptop Repairs",
    text: "Board-level diagnostics and high-accuracy component replacement.",
    to: "/repairs",
    image: "/assets/products/dell-latitude-7490.jpg",
  },
  {
    icon: FiPhone,
    title: "Phone Repairs",
    text: "Screen, charging, battery and software restore for daily drivers.",
    to: "/repairs",
    image: "/assets/products/samsung-galaxy-a25-5g.jpg",
  },
  {
    icon: FiSun,
    title: "Solar Solutions",
    text: "Reliable inverters, batteries and complete solar power installations.",
    to: "/products?category=solar",
    image: "/assets/products/300w-folding-solar-panel.jpg",
  },
  {
    icon: FiWifi,
    title: "Networking",
    text: "Routers, access points and office networking accessories.",
    to: "/products?category=networking",
    image: "/assets/products/tp-link-archer-c64.jpg",
  },
  {
    icon: FiCpu,
    title: "Accessories",
    text: "Chargers, SSD upgrades, RAM modules and productivity peripherals.",
    to: "/products?category=accessories",
    image: "/assets/products/samsung-1tb-nvme-ssd.jpg",
  },
];

const stats = [
  { label: "Devices Repaired", value: "5,000+" },
  { label: "Gadgets Sold", value: "12,000+" },
  { label: "Lagos Customers", value: "3,500+" },
  { label: "Avg Turnaround", value: "24-72hrs" },
];

const values = [
  "Precision diagnostics",
  "Fast turnaround",
  "Transparent pricing",
  "Trusted after-sales support",
];

const testimonials = [
  {
    name: "Abiola O.",
    review:
      "My HP laptop was fixed in 48 hours after two failed attempts elsewhere. Professional and honest.",
  },
  {
    name: "Sandra K.",
    review:
      "Bought a clean UK-used Dell with warranty. Performance is excellent and battery holds up all day.",
  },
  {
    name: "Chinedu M.",
    review: "Their tracking code update flow made repair progress clear from pickup to completion.",
  },
];

const tickerItems = [
  "Laptop Sales",
  "Laptop Repairs",
  "Phone Repairs",
  "Speakers",
  "Solar Solutions",
  "Networking Accessories",
  "PJ EVO Technologies",
];

const gallery = [
  {
    src: "/assets/gallery-premium-tech-bench.jpg",
    title: "Premium Tech Bench",
    text: "Clean diagnostics workflow from intake to quality checks.",
  },
  {
    src: "/assets/gallery-repair-desk.jpg",
    title: "Repair Desk",
    text: "Hands-on board repair, part replacement and system recovery.",
  },
  {
    src: "/assets/gallery-inventory-movement.jpg",
    title: "Inventory Movement",
    text: "Trending stock for laptops, phones, speakers and accessories in Lagos.",
  },
  {
    src: "/assets/gallery-sales-and-delivery.jpg",
    title: "Sales and Delivery",
    text: "Fast response and trusted support across Alaba and beyond.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const HomePage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      try {
        const response = await api.get("/products/featured");
        const items = response.data.items || [];
        return items.length ? items : getFallbackFeaturedProducts();
      } catch {
        return getFallbackFeaturedProducts();
      }
    },
  });

  const address =
    import.meta.env.VITE_COMPANY_ADDRESS ||
    "Shop 41 Corner Stone Plaza, Electronic Market, Alaba International Market, Ojo, Lagos";
  const phone1 = import.meta.env.VITE_COMPANY_PHONE_1 || "08144401149";
  const phone2 = import.meta.env.VITE_COMPANY_PHONE_2 || "08052520580";

  return (
    <PageTransition>
      <Helmet>
        <title>PJ EVO TECH | Excellence Engineered</title>
        <meta
          name="description"
          content="Premium gadget sales and repairs in Alaba International Market, Lagos. Laptops, phones, speakers, solar and networking accessories."
        />
      </Helmet>

      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(196,105,42,0.14),transparent_35%),radial-gradient(circle_at_90%_0%,rgba(212,168,75,0.12),transparent_40%)]" />
        <div className="grain-overlay absolute inset-0 opacity-20" />

        <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14 } } }}
            initial="hidden"
            animate="show"
            className="relative z-10"
          >
            <motion.p variants={fadeUp} className="mb-4 text-xs uppercase tracking-[0.3em] text-copper">
              PJ EVO Technologies
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl leading-tight text-cream sm:text-6xl lg:text-7xl"
            >
              <span className="text-gradient">Excellence Engineered.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-sm text-muted sm:text-base">
              PJ EVO TECH delivers premium gadget sales and expert repair operations for laptops,
              phones, speakers, solar systems and networking equipment.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Link to="/products">
                <Button>Explore Products</Button>
              </Link>
              <Link to="/repairs">
                <Button variant="secondary">Book a Repair</Button>
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="p-3">
                  <p className="text-base font-semibold text-copper">{stat.value}</p>
                  <p className="text-[11px] text-muted">{stat.label}</p>
                </Card>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-10 flex flex-col items-end gap-4"
          >
            <motion.img
              src="/assets/hero-hp-stack.jpg"
              alt="PJ EVO TECH laptop display"
              className="aspect-[4/3] w-full max-w-[560px] rounded-2xl border border-border object-cover shadow-copper"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="w-full max-w-[420px] rounded-xl border border-border bg-surface/95 p-4 shadow-lg"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <p className="text-xs uppercase tracking-wider text-copper">Live Workshop</p>
              <p className="mt-1 text-lg font-semibold text-cream">Diagnostics + Sales + Repairs</p>
            </motion.div>
          </motion.div>
        </div>

        <div className="relative overflow-hidden border-t border-border bg-surface py-3">
          <div className="animate-marquee whitespace-nowrap text-xs uppercase tracking-[0.25em] text-copper">
            {[...tickerItems, ...tickerItems].map((item, index) => (
              <span key={`${item}-${index}`} className="mx-8">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-display text-4xl text-cream">Workshop In Motion</h2>
            <p className="mt-2 text-sm text-muted">Real-world setup, real technical outcomes.</p>
          </div>
          <Link to="/repairs" className="inline-flex items-center gap-1 text-sm text-copper hover:underline">
            Request diagnostics <FiArrowRight />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-xl border border-border bg-surface"
            >
              <img src={item.src} alt={item.title} className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-4xl text-cream">Services</h2>
        <p className="mt-2 text-sm text-muted">Built for reliability from intake to delivery.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <Link to={service.to} className="block h-full">
                <Card topAccent className="h-full overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-copper">
                  <img src={service.image} alt={service.title} className="h-36 w-full object-cover" />
                  <div className="p-4">
                    <service.icon className="text-2xl text-copper" />
                    <h3 className="mt-3 text-xl font-semibold text-cream">{service.title}</h3>
                    <p className="mt-2 text-sm text-muted">{service.text}</p>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-display text-4xl text-cream">Featured Products</h2>
            <p className="mt-2 text-sm text-muted">Handpicked stock from our latest inventory.</p>
          </div>
          <Link to="/products" className="text-sm text-copper">
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => <SkeletonCard key={index} />)
            : (data || []).map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <img
            src="/assets/products/asus-vivobook-15-x1504.jpg"
            alt="PJ EVO TECH team at work"
            className="mb-4 h-64 w-full rounded-2xl border border-border object-cover"
          />
          <h2 className="font-display text-5xl leading-tight text-cream">PJ EVO Technologies.</h2>
          <p className="mt-4 text-sm text-muted">
            Premium sales and repair operations built around speed, transparency and technical depth.
          </p>
        </div>
        <div className="space-y-4">
          {values.map((value) => (
            <Card key={value} className="bg-surface-2 p-4">
              <p className="text-sm text-cream">{value}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-sienna/12 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-copper">Repair Desk</p>
            <h3 className="font-display text-3xl text-cream">Need urgent diagnostics?</h3>
          </div>
          <Link to="/repairs">
            <Button variant="secondary">Start Repair Booking</Button>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-4xl text-cream">What Clients Say</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Card>
                <img
                  src={
                    [
                      "/assets/products/hp-elitebook-840-g5.jpg",
                      "/assets/products/samsung-galaxy-a15.jpg",
                      "/assets/products/jbl-charge-5.jpg",
                    ][index % 3]
                  }
                  alt="PJ EVO TECH customer story"
                  className="mb-3 h-28 w-full rounded-md object-cover"
                />
                <p className="text-gold">*****</p>
                <p className="mt-3 text-sm text-muted">{item.review}</p>
                <p className="mt-4 text-sm font-semibold text-cream">{item.name}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-4xl text-cream">Visit Us</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <img
              src="/assets/workshop-1.jpg"
              alt="PJ EVO TECH Alaba workshop"
              className="mb-4 h-44 w-full rounded-lg object-cover"
            />
            <p className="text-sm text-muted">{address}</p>
            <p className="mt-2 text-sm text-muted">Phone: {phone1}, {phone2}</p>
            <a
              href={`https://wa.me/${import.meta.env.VITE_WHATSAPP || "2348144401149"}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-copper"
            >
              Chat on WhatsApp
            </a>
          </Card>
          <div className="overflow-hidden rounded-xl border border-border">
            <iframe
              title="PJ EVO TECH Location"
              src="https://maps.google.com/maps?q=Alaba%20International%20Market%20Lagos&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default HomePage;
