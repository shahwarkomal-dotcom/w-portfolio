"use client";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Exel Foods E-commerce Store",
    description: [
      "Complete WooCommerce store setup",
      "Product & category structure",
      "Stripe payment gateway",
      "Warehouse-based shipping rules",
      "Speed optimization & responsive UI",
    ],
    link: "https://exelfoods.com/",
  },
  {
    title: "Treentech — Corporate Website",
    description: [
      "Corporate service website",
      "Custom sections & page layouts",
      "Contact form integration",
      "SEO-friendly structure"],
    link: "https://www.treentech.co/",
  },
  {
    title: "A&M Baraka Hub — Shopify Store",
    description: [
      "Customized Shopify theme to match brand identity",
      "Product catalog management",
      "Checkout process optimization",
      "Inventory tracking & reporting"
    ],
    link: "https://www.ambarakahub.com/",
  },
  {
  title: "Meds Connect - Healthcare Platform",
  description: [
    "Custom WordPress website for healthcare services",
    "Implemented appointment/contact forms for user interaction",
    "Responsive design optimized for all devices",
    "Performance optimization for fast loading speed",
    "Structured content for medical information clarity",
    "Integrated authentic medicines and pharmacies database from Kaggle in a searchable table format"
  ],
  link: "https://medsconnect.online/"
},
{
  title: "Fox Security Services Ltd Website",
  description: [
    "Custom professional site showcasing comprehensive security solutions",
    "Clean, responsive design for both desktop and mobile visitors",
    "Designed clear service sections for easy client exploration",
    "Contact form and quote request to drive client inquiries",
    "Built with performance and security best practices in mind"
  ],
  link: "https://foxsecurityservices.co.uk/"
}
];

export default function Projects() {
  return (
    <section className="py-20 px-6 md:px-20 text-center mt-2.5" id="projects" style={{ backgroundColor: 'rgba(77, 38, 102, 0.5)' }}>
      <h2 className="text-3xl font-bold mb-8">Projects</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 text-center mx-auto">
        {projects.map((proj, i) => (
          <motion.div
            key={i}
            className="p-6 border rounded-lg bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            whileHover={{ scale: 1.03 }}
          >
            <div>
              <h3 className="text-xl font-semibold mb-2">
                {proj.title}
              </h3>
              {Array.isArray(proj.description) ? (
                <ul className="text-gray-600 mb-4 text-center">
                  {proj.description.map((item, idx) => (
                    <li key={idx} className="mb-2">• {item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-600 mb-4">
                  {proj.description}
                </p>
              )}
            </div>

            {/* View Button */}
            <div className="mt-auto flex justify-center">
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-center bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors duration-300 w-max"
              >
                View Project
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}