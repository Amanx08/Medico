import SectionTitle from './SectionTitle';

const images = [
  'gallery-1.jpg',
  'gallery-2.jpg',
  'gallery-3.jpg',
  'gallery-4.jpg',
  'gallery-5.jpg',
  'gallery-6.jpg',
  'gallery-7.jpg',
  'gallery-8.jpg'
];

const Gallery = () => (
  <section id="gallery" className="gallery section">
    <SectionTitle
      title="Gallery"
      description="Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit"
    />
    <div className="container-fluid" data-aos="fade-up" data-aos-delay="100">
      <div className="row g-0">
        {images.map((image) => (
          <div key={image} className="col-lg-3 col-md-4">
            <div className="gallery-item">
              <a href={`/assets/img/gallery/${image}`} className="glightbox" data-gallery="images-gallery">
                <img src={`/assets/img/gallery/${image}`} alt={image} className="img-fluid" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
