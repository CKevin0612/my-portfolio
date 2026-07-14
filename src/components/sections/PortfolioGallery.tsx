import { useState, type ComponentType } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import { portfolio } from "../../constants/portfolio";
import { fadeIn } from "../../utils/motion";
import PortfolioModal from "../PortfolioModal";

type PortfolioItem = {
  title: string;
  folder: string;
  cover: string;
  total: number;
  files: string[];
};

type PortfolioModalProps = {
  open: boolean;
  category: PortfolioItem | null;
  onClose: () => void;
};

const PortfolioModalComponent = PortfolioModal as unknown as ComponentType<PortfolioModalProps>;

const PortfolioGallery = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioItem | null>(null);

  return (
    <>
      <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {portfolio.map((item, index) => (
          <motion.div
            key={item.title}
            variants={fadeIn("up", "spring", index * 0.15, 0.6)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <Tilt
              glareEnable
              tiltEnable
              glareColor="#ffffff"
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
            >
              <div className="overflow-hidden rounded-2xl bg-tertiary shadow-xl">
                <img
                  src={item.cover}
                  alt={item.title}
                  className="h-60 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-secondary">
                    {item.total} Projects
                  </p>

                  <button
                    onClick={() => setSelectedCategory(item)}
                    className="mt-5 w-full rounded-xl bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700"
                  >
                    View Gallery
                  </button>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      <PortfolioModalComponent
        open={selectedCategory !== null}
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </>
  );
};

export default PortfolioGallery;