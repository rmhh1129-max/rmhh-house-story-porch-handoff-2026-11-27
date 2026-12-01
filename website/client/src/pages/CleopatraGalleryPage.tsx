const photographs = [
  "/cleo-collage/01-flower-bed.jpg",
  "/cleo-collage/02-flower-bed-close.jpg",
  "/cleo-collage/05-couch.jpg",
  "/cleo-collage/06-christmas.jpg",
  "/cleo-collage/03-kitten-rescue.jpg",
  "/cleo-collage/04-summer-2024.jpg",
  "/cleo-collage/07-beanie-wagon.jpg",
  "/cleo-collage/08-wagon.jpg",
];

export default function CleopatraGalleryPage() {
  return (
    <main className="rmhh-cleopatra-gallery" aria-label="Cleopatra">
      <div className="rmhh-cleopatra-grid">
        {photographs.map((src, index) => (
          <img key={src} className={`rmhh-cleopatra-image image-${index + 1}`} src={src} alt="" />
        ))}
      </div>
    </main>
  );
}
