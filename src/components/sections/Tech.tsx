import { SectionWrapper } from "../../hoc";
import coreldraw from "../../assets/tech/coreldraw.png";
import indesign from "../../assets/tech/indesign.png";
import photoediting from "../../assets/tech/photoediting.png";
import photoshop from "../../assets/tech/photoshop.png";
import printdesign from "../../assets/tech/printdesign.png";
import publication from "../../assets/tech/publication.png";
import typography from "../../assets/tech/typography.png";
import branding from "../../assets/tech/branding.png";

interface TTechnology {
  name: string;
  icon: string;
}

const technologies: TTechnology[] = [
  { name: "branding", icon: branding },
  { name: "coreldraw", icon: coreldraw },
  { name: "indesign", icon: indesign },
  { name: "photoediting", icon: photoediting },
  { name: "photoshop", icon: photoshop },
  { name: "printdesign", icon: printdesign },
  { name: "publication", icon: publication },
  { name: "typography", icon: typography },
];
const Tech = () => {
  return (
  <>
    
    {/* 🔥 TITLE SECTION */}
    <div className="text-center mb-10">
      <p className="text-secondary text-[16px] uppercase tracking-wider">
        Tools & Expertise
      </p>
      <h2 className="text-white font-black text-[32px] sm:text-[40px]">
        My Skills & Software
      </h2>
    </div>

    {/* 🔥 GRID */}
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 mt-10">
      {technologies.map((technology) => (
        <div
          key={technology.name}
          className="flex flex-col items-center justify-center p-4 bg-tertiary rounded-lg shadow-md"
        >
          <img
            src={technology.icon}
            alt={technology.name}
            className="w-16 h-16 object-contain mb-4"
          />
          <p className="text-white text-sm">{technology.name}</p>
        </div>
      ))}
    </div>
  </>
  );
}; 

export default SectionWrapper(Tech, "tech");
