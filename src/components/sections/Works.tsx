import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import PortfolioGallery from "./PortfolioGallery";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

const Works = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.works} />

      <div className="flex w-full">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px]"
        >
          {config.sections.works.content}
        </motion.p>
      </div>

      <PortfolioGallery />
    </>
  );
};

export default SectionWrapper(Works, "");