import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

type PortfolioItem = {
  title: string;
  folder: string;
  cover: string;
  total: number;
  files: string[];
};

type Props = {
  open: boolean;
  category: PortfolioItem | null;
  onClose: () => void;
};

const PortfolioModal = ({ open, category, onClose }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [category]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!category) return;

      if (e.key === "Escape") onClose();

      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % category.files.length);
      }

      if (e.key === "ArrowLeft") {
        setCurrentIndex(
          (prev) => (prev - 1 + category.files.length) % category.files.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [category, onClose]);

  if (!open || !category) return null;

  const file = category.files[currentIndex];
  const isPDF = file.toLowerCase().endsWith(".pdf");

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Close */}

        <button
          onClick={onClose}
          className="absolute top-6 right-8 text-white text-5xl"
        >
          ×
        </button>

        {/* Previous */}

        <button
          onClick={() =>
            setCurrentIndex(
              (currentIndex - 1 + category.files.length) %
                category.files.length
            )
          }
          className="absolute left-6 text-white text-6xl"
        >
          ‹
        </button>

        {/* Viewer */}

        <div className="max-w-[90vw] max-h-[90vh]">

          {isPDF ? (
            <iframe
              src={file}
              title="PDF Preview"
              className="w-[85vw] h-[85vh] rounded-xl bg-white"
            />
          ) : (
            <img
              src={file}
              alt=""
              className="max-h-[85vh] max-w-[85vw] object-contain rounded-xl shadow-2xl"
            />
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">

            {category.files.map((thumb, index) => {

              const pdf = thumb.toLowerCase().endsWith(".pdf");

              return (
                <div
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`cursor-pointer rounded-lg overflow-hidden border-2 ${
                    currentIndex === index
                      ? "border-violet-500"
                      : "border-transparent"
                  }`}
                >
                  {pdf ? (
                    <div className="w-20 h-20 bg-slate-700 flex items-center justify-center text-white text-xs">
                      PDF
                    </div>
                  ) : (
                    <img
                      src={thumb}
                      className="w-20 h-20 object-cover"
                    />
                  )}
                </div>
              );
            })}

          </div>

          <div className="mt-5 text-center text-white">
            {currentIndex + 1} / {category.files.length}
          </div>
        </div>

        {/* Next */}

        <button
          onClick={() =>
            setCurrentIndex(
              (currentIndex + 1) % category.files.length
            )
          }
          className="absolute right-6 text-white text-6xl"
        >
          ›
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default PortfolioModal;