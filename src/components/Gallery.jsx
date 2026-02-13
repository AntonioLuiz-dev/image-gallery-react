export default function Gallery({ images, onOpen }) {
  return (
    <main className="gallery-container">
      <div className="gallery" role="list">
        {images.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.title}
            tabIndex={0}
            role="button"
            onClick={() => onOpen(index)}
            onKeyDown={(e) => e.key === "Enter" && onOpen(index)}
          />
        ))}
      </div>
    </main>
  );
}
