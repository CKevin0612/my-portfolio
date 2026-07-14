type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Ketankumar Chavda - Graphic Designer",
    fullName: "Ketankumar Chavda",
    email: "chavdaketankumar0512@mail.com",
  },
  hero: {
    name: "Ketankumar Chavda",
    p: ["I create professional branding, print designs & book layouts with 9+ years of experience", "Helping brands stand out with clean, impactful design."],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "About Me.",
      content: `I am a passionate and experienced Graphic Designer with over 9+ years of expertise in branding, print design, and publication layout. Throughout my career, I have worked with a wide range of clients and businesses, helping them build strong visual identities and communicate their ideas effectively through design.
My core strength lies in creating clean, professional, and print-ready designs that not only look visually appealing but also serve a clear purpose. I specialize in logo design, brand identity, brochures, business cards, marketing materials, and book publication layouts.
I have strong hands-on experience with tools like CorelDRAW, Adobe Photoshop, and Adobe InDesign, which I use to deliver high-quality creative solutions. I also have expertise in multilingual design, working with Gujarati, Hindi, and English content using Shree Lipi DOE typing system, ensuring accuracy in typography and layout structure.
Over the years, I have developed a deep understanding of print production, color management, and layout consistency, which allows me to create designs that are ready for professional publishing and commercial use.
I am highly detail-oriented, committed to deadlines, and always focused on delivering designs that meet client expectations. I enjoy collaborating with clients, understanding their vision, and transforming ideas into impactful visual designs.
Currently, I am open to freelance projects, remote opportunities, and full-time roles where I can contribute my creativity and experience to meaningful and challenging design work.` ,
    },
    experience: {
      p: "My journey",
      h2: "Experience.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    works: {
      p: "My portfolio",
      h2: "Design Works.",
      content: `Here are some of my selected design works including branding, print materials, and publication layouts. Each project reflects my creativity, attention to detail, and ability to deliver professional results.`,
    },
  },
};
