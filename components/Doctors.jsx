import SectionTitle from './SectionTitle';

const doctors = [
  {
    name: 'Walter White',
    role: 'Chief Medical Officer',
    description: 'Explicabo voluptatem mollitia et repellat qui dolorum quasi',
    image: '/assets/img/doctors/doctors-1.jpg'
  },
  {
    name: 'Sarah Jhonson',
    role: 'Anesthesiologist',
    description: 'Aut maiores voluptates amet et quis praesentium qui senda para',
    image: '/assets/img/doctors/doctors-2.jpg'
  },
  {
    name: 'William Anderson',
    role: 'Cardiology',
    description: 'Quisquam facilis cum velit laborum corrupti fuga rerum quia',
    image: '/assets/img/doctors/doctors-3.jpg'
  },
  {
    name: 'Amanda Jepson',
    role: 'Neurosurgeon',
    description: 'Dolorum tempora officiis odit laborum officiis et et accusamus',
    image: '/assets/img/doctors/doctors-4.jpg'
  }
];

const Doctors = () => (
  <section id="doctors" className="doctors section">
    <SectionTitle
      title="Doctors"
      description="Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit"
    />
    <div className="container">
      <div className="row gy-4">
        {doctors.map((doctor, index) => (
          <div key={doctor.name} className="col-lg-6" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
            <div className="team-member d-flex align-items-start">
              <div className="pic">
                <img src={doctor.image} className="img-fluid" alt={doctor.name} />
              </div>
              <div className="member-info">
                <h4>{doctor.name}</h4>
                <span>{doctor.role}</span>
                <p>{doctor.description}</p>
                <div className="social">
                  <a href="#"><i className="bi bi-twitter-x" /></a>
                  <a href="#"><i className="bi bi-facebook" /></a>
                  <a href="#"><i className="bi bi-instagram" /></a>
                  <a href="#"><i className="bi bi-linkedin" /></a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Doctors;
