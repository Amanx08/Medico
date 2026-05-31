import { useState } from 'react';
import SectionTitle from './SectionTitle';

const tabs = [
  {
    id: 'departments-tab-1',
    title: 'Cardiology',
    image: '/assets/img/departments-1.jpg',
    heading: 'Cardiology',
    italic: 'Qui laudantium consequatur laborum sit qui ad sapiente dila parde sonata raqer a videna mareta paulona marka',
    body: 'Et nobis maiores eius. Voluptatibus ut enim blanditiis atque harum sint. Laborum eos ipsum ipsa odit magni. Incidunt hic ut molestiae aut qui. Est repellat minima eveniet eius et quis magni nihil. Consequatur dolorem quaerat quos qui similique accusamus nostrum rem vero'
  },
  {
    id: 'departments-tab-2',
    title: 'Neurology',
    image: '/assets/img/departments-2.jpg',
    heading: 'Et blanditiis nemo veritatis excepturi',
    italic: 'Qui laudantium consequatur laborum sit qui ad sapiente dila parde sonata raqer a videna mareta paulona marka',
    body: 'Ea ipsum voluptatem consequatur quis est. Illum error ullam omnis quia et reiciendis sunt sunt est. Non aliquid repellendus itaque accusamus eius et velit ipsa voluptates. Optio nesciunt eaque beatae accusamus lerode pakto madirna desera vafle de nideran pal'
  },
  {
    id: 'departments-tab-3',
    title: 'Hepatology',
    image: '/assets/img/departments-3.jpg',
    heading: 'Impedit facilis occaecati odio neque aperiam sit',
    italic: 'Eos voluptatibus quo. Odio similique illum id quidem non enim fuga. Qui natus non sunt dicta dolor et. In asperiores velit quaerat perferendis aut',
    body: 'Iure officiis odit rerum. Harum sequi eum illum corrupti culpa veritatis quisquam. Neque necessitatibus illo rerum eum ut. Commodi ipsam minima molestiae sed laboriosam a iste odio. Earum odit nesciunt fugiat sit ullam. Soluta et harum voluptatem optio quae'
  },
  {
    id: 'departments-tab-4',
    title: 'Pediatrics',
    image: '/assets/img/departments-4.jpg',
    heading: 'Fuga dolores inventore laboriosam ut est accusamus laboriosam dolore',
    italic: 'Totam aperiam accusamus. Repellat consequuntur iure voluptas iure porro quis delectus',
    body: 'Eaque consequuntur consequuntur libero expedita in voluptas. Nostrum ipsam necessitatibus aliquam fugiat debitis quis velit. Eum ex maxime error in consequatur corporis atque. Eligendi asperiores sed qui veritatis aperiam quia a laborum inventore'
  },
  {
    id: 'departments-tab-5',
    title: 'Eye Care',
    image: '/assets/img/departments-5.jpg',
    heading: 'Est eveniet ipsam sindera pad rone matrelat sando reda',
    italic: 'Omnis blanditiis saepe eos autem qui sunt debitis porro quia.',
    body: 'Exercitationem nostrum omnis. Ut reiciendis repudiandae minus. Omnis recusandae ut non quam ut quod eius qui. Ipsum quia odit vero atque qui quibusdam amet. Occaecati sed est sint aut vitae molestiae voluptate vel'
  }
];

const Departments = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section id="departments" className="departments section">
      <SectionTitle
        title="Departments"
        description="Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit"
      />
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row">
          <div className="col-lg-3">
            <ul className="nav nav-tabs flex-column">
              {tabs.map((tab) => (
                <li className="nav-item" key={tab.id}>
                  <a
                    className={`nav-link ${activeTab === tab.id ? 'active show' : ''}`}
                    href={`#${tab.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      setActiveTab(tab.id);
                    }}
                  >
                    {tab.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-9 mt-4 mt-lg-0">
            <div className="tab-content">
              {tabs.map((tab) => (
                <div key={tab.id} className={`tab-pane ${activeTab === tab.id ? 'active show' : ''}`} id={tab.id}>
                  <div className="row">
                    <div className="col-lg-8 details order-2 order-lg-1">
                      <h3>{tab.heading}</h3>
                      <p className="fst-italic">{tab.italic}</p>
                      <p>{tab.body}</p>
                    </div>
                    <div className="col-lg-4 text-center order-1 order-lg-2">
                      <img src={tab.image} alt={tab.title} className="img-fluid" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Departments;
