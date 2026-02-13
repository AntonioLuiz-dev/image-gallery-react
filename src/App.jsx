import { useState, useEffect } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import Gallery from "./components/Gallery";
import Modal from "./components/Modal";

export default function App() {
  const images = [
    { src: "https://picsum.photos/id/1015/800/600", title: "Canyon", category: "nature" },
    { src: "https://picsum.photos/id/1035/800/600", title: "Cascata", category: "nature" },
    { src: "https://picsum.photos/id/1045/800/600", title: "Montanhas", category: "nature" },
    { src: "https://picsum.photos/id/1011/800/600", title: "Canoagem", category: "nature" },
    { src: "https://picsum.photos/id/1025/800/600", title: "Cachorro", category: "animals" },
    { src: "https://picsum.photos/id/1074/800/600", title: "Leopardo", category: "animals" },
    {
      src: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80",
      title: "Big Ben, Londres",
      category: "city",
    },
    {
      src: "https://images.unsplash.com/photo-1509475826633-fed577a2c71b?auto=format&fit=crop&w=1200&q=80",
      title: "Escritórios Modernos",
      category: "city",
    },
    {
      src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
      title: "Rua no Subúrbio",
      category: "city",
    },
  ];

  const [filteredImages, setFilteredImages] = useState(images);
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
  if (isModalOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
}, [isModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isModalOpen) return;

      if (e.key === "Escape") setIsModalOpen(false);
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, filteredImages]);

  const handleFilter = (filter) => {
    setActiveFilter(filter);
    if (filter === "all") {
      setFilteredImages(images);
    } else {
      setFilteredImages(images.filter((img) => img.category === filter));
    }
  };

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <Filters activeFilter={activeFilter} onFilter={handleFilter} />

      <Gallery images={filteredImages} onOpen={openModal} />

      <Modal
        isOpen={isModalOpen}
        images={filteredImages}
        currentIndex={currentIndex}
        onClose={() => setIsModalOpen(false)}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </>
  );
}
