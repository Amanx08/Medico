import SectionTitle from './SectionTitle';

const items = [
  {
    icon: 'fa-solid fa-vial-circle-check',
    title: 'Ullamco laboris nisi ut aliquip consequat',
    description: 'Magni facilis facilis repellendus cum excepturi quaerat praesentium libre trade'
  },
  {
    icon: 'fa-solid fa-pump-medical',
    title: 'Magnam soluta odio exercitationem reprehenderi',
    description: 'Quo totam dolorum at pariatur aut distinctio dolorum laudantium illo direna pasata redi'
  },
  {
    icon: 'fa-solid fa-heart-circle-xmark',
    title: 'Voluptatem et qui exercitationem',
    description: 'Et velit et eos maiores est tempora et quos dolorem autem tempora incidunt maxime veniam'
  }
];

const About = () => (
  <section id="about" className="about section">
    <SectionTitle
      title="About Us"
      description="Dolor iure expedita id fuga asperiores qui sunt consequatur minima. Quidem voluptas deleniti. Sit quia molestiae quia quas qui magnam itaque veritatis dolores. Corrupti totam ut eius incidunt reiciendis veritatis asperiores placeat."
    />

    <div className="container">
      <div className="row gy-4 gx-5">
        <div className="col-lg-6 position-relative align-self-start" data-aos="fade-up" data-aos-delay="200">
          <img src="/assets/img/about.jpg" className="img-fluid" alt="About" />
          <a href="https://www.youtube.com/watch?v=Y7f98aduVJ8" className="glightbox pulsating-play-btn" />
        </div>

        <div className="col-lg-6 content" data-aos="fade-up" data-aos-delay="100">
          <h3>About Us</h3>
          <p>
            Dolor iure expedita id fuga asperiores qui sunt consequatur minima. Quidem voluptas deleniti. Sit quia
            molestiae quia quas qui magnam itaque veritatis dolores. Corrupti totam ut eius incidunt reiciendis
            veritatis asperiores placeat.
          </p>
          <ul>
            {items.map((item) => (
              <li key={item.title}>
                <i className={item.icon} />
                <div>
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default About;
