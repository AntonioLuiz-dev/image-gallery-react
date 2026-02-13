import { useEffect, useRef, useState } from "react";

export default function Modal({
  isOpen,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const modalRef = useRef(null);
  const [isVisible, setIsVisible] = useState(isOpen);
  const [animationClass, setAnimationClass] = useState("");

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      if (modalRef.current) modalRef.current.focus();
    } else {
      setTimeout(() => {
        setIsVisible(false);
      }, 300);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  const currentImage = images[currentIndex];

  const handlePrev = () => {
    setAnimationClass("slide-right");
    setTimeout(() => {
      onPrev();
      setAnimationClass("");
    }, 200);
  };

  const handleNext = () => {
    setAnimationClass("slide-left");
    setTimeout(() => {
      onNext();
      setAnimationClass("");
    }, 200);
  };

  return (
    <div
      className={`modal ${isOpen ? "show" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      tabIndex={-1}
      ref={modalRef}
    >
      <button
        className="close"
        onClick={onClose}
        aria-label="Fechar modal"
      >
        &times;
      </button>

      <div className="modal-controls">
        <button onClick={handlePrev} aria-label="Imagem anterior">
          ❮
        </button>
        <button onClick={handleNext} aria-label="Próxima imagem">
          ❯
        </button>
      </div>

      <img
        className={`modal-image ${animationClass}`}
        src={currentImage.src}
        alt={currentImage.title}
      />

      <p className="modal-title" id="modal-title">
        {currentImage.title}
      </p>
    </div>
  );
}
