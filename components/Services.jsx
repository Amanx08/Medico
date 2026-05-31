import SectionTitle from './SectionTitle';

const services = [
  {
    icon: 'fas fa-heartbeat',
    title: 'Nesciunt Mete',
    description: 'Provident nihil minus qui consequatur non omnis maiores. Eos accusantium minus dolores iure perferendis tempore et consequatur.'
  },
  {
    icon: 'fas fa-pills',
    title: 'Eosle Commodi',
    description: 'Ut autem aut autem non a. Sint sint sit facilis nam iusto sint. Libero corrupti neque eum hic non ut nesciunt dolorem.'
  },
  {
    icon: 'fas fa-hospital-user',
    title: 'Ledo Markt',
    description: 'Ut excepturi voluptatem nisi sed. Quidem fuga consequatur. Minus ea aut. Vel qui id voluptas adipisci eos earum corrupti.'
  },
  {
    icon: 'fas fa-dna',
    title: 'Asperiores Commodit',
    description: 'Non et temporibus minus omnis sed dolor esse consequatur. Cupiditate sed error ea fuga sit provident adipisci neque.'
  },
  {
    icon: 'fas fa-wheelchair',
    title: 'Velit Doloremque',
    description: 'Cumque et suscipit saepe. Est maiores autem enim facilis ut aut ipsam corporis aut. Sed animi at autem alias eius labore.'
  },
  {
    icon: 'fas fa-notes-medical',
    title: 'Dolori Architecto',
    description: 'Hic molestias ea quibusdam eos. Fugiat enim doloremque aut neque non et debitis iure. Corrupti recusandae ducimus enim.'
  }
];

const Services = () => (
  <section id="services" className="services section">
    <SectionTitle
      title="Services"
      description="Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit"
    />
    <div className="container">
      <div className="row gy-4">
        {services.map((service, index) => (
          <div key={service.title} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
            <div className="service-item position-relative">
              <div className="icon">
                <i className={service.icon} />
              </div>
              <a href="#" className="stretched-link" onClick={(event) => event.preventDefault()}>
                <h3>{service.title}</h3>
              </a>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
