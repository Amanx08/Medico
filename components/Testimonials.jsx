import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from './SectionTitle';

const testimonials = [
  {
    name: 'Saul Goodman',
    role: 'Ceo & Founder',
    image: '/assets/img/testimonials/testimonials-1.jpg',
    quote: 'Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus. Accusantium quam, ultricies eget id, aliquam eget nibh et. Maecen aliquam, risus at semper.'
  },
  {
    name: 'Sara Wilsson',
    role: 'Designer',
    image: '/assets/img/testimonials/testimonials-2.jpg',
    quote: 'Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid cillum eram malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.'
  },
  {
    name: 'Jena Karlis',
    role: 'Store Owner',
    image: '/assets/img/testimonials/testimonials-3.jpg',
    quote: 'Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minim tempor labore quem eram duis noster aute amet eram fore quis sint minim.'
  },
  {
    name: 'Matt Brandon',
    role: 'Freelancer',
    image: '/assets/img/testimonials/testimonials-4.jpg',
    quote: 'Fugiat enim eram quae cillum dolore dolor amet nulla culpa multos export minim fugiat minim velit minim dolor enim duis veniam ipsum anim magna sunt elit fore quem dolore labore illum veniam.'
  },
  {
    name: 'John Larson',
    role: 'Entrepreneur',
    image: '/assets/img/testimonials/testimonials-5.jpg',
    quote: 'Quis quorum aliqua sint quem legam fore sunt eram irure aliqua veniam tempor noster veniam enim culpa labore duis sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.'
  }
];

const Testimonials = () => (
  <section id="testimonials" className="testimonials section">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-5 info" data-aos="fade-up" data-aos-delay="100">
          <h3>Testimonials</h3>
          <p>
            Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
            velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>

        <div className="col-lg-7" data-aos="fade-up" data-aos-delay="200">
          <div className="swiper init-swiper">
            <Swiper
              modules={[Autoplay, Pagination]}
              loop
              speed={600}
              autoplay={{ delay: 5000 }}
              slidesPerView="auto"
              pagination={{ clickable: true }}
              className="swiper-wrapper"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.name} className="swiper-slide">
                  <div className="testimonial-item">
                    <div className="d-flex">
                      <img src={item.image} className="testimonial-img flex-shrink-0" alt={item.name} />
                      <div>
                        <h3>{item.name}</h3>
                        <h4>{item.role}</h4>
                        <div className="stars">
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                        </div>
                      </div>
                    </div>
                    <p>
                      <i className="bi bi-quote quote-icon-left" />
                      <span>{item.quote}</span>
                      <i className="bi bi-quote quote-icon-right" />
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="swiper-pagination" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Testimonials;
