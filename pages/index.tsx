import type { GetStaticProps } from 'next';
import Head from 'next/head';
import React, { useState } from 'react';
import styles from '../styles/Home.module.css';

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <Head>
        <title>Ad&apos;z Catering Limited - Construction Site Catering Services</title>
        <meta name="description" content="Professional catering services for construction sites. On-site cafeterias, mobile food trucks, food cabins, and more." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>
            <span className={styles.logoText}>Ad&apos;z Catering</span>
          </div>
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`${styles.navLinks} ${mobileMenuOpen ? styles.navLinksOpen : ''}`}>
            <li><a onClick={() => scrollToSection('home')}>Home</a></li>
            <li><a onClick={() => scrollToSection('services')}>Services</a></li>
            <li><a onClick={() => scrollToSection('projects')}>Projects</a></li>
            <li><a onClick={() => scrollToSection('why-us')}>Why Us</a></li>
            <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className={styles.hero}>
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroContent}>
            <h1>Ad&apos;z Catering Limited</h1>
            <p className={styles.heroTagline}>
              Boosting Energy, Well-being &amp; Efficiency of Construction Workers
            </p>
            <p className={styles.heroDescription}>
              Providing access to healthy, nutritious, and high-quality meals at construction sites
            </p>
            <button className={styles.ctaButton} onClick={() => scrollToSection('contact')}>
              Get In Touch
            </button>
          </div>
        </section>

        {/* Vision Section */}
        <section className={styles.vision}>
          <div className={styles.container}>
            <h2>Our Vision</h2>
            <p>
              At Ad&apos;z Catering Limited, our vision is to boost energy levels, the well-being,
              and efficiency of construction workers by providing access to healthy, nutritious,
              and high-quality meals. Our goal is to offer catering services that set a new
              standard in the construction sector by delivering tailored solutions that have
              quality, hygiene, and satisfaction in mind.
            </p>
            <p>
              We aim to transform mealtimes into an enjoyable and reliable experience through
              well-balanced, delicious menus designed to meet the daily energy needs of workers.
              By continuously improving our services and maintaining our dedication to the industry,
              we see ourselves as the leading brand shaping not only the catering services of today
              but also those of the future.
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className={styles.services}>
          <div className={styles.container}>
            <h2>Our Services</h2>
            <div className={styles.servicesGrid}>
              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>🏪</div>
                <h3>On-Site Cafeteria Installation</h3>
                <p>
                  We design, install, and operate modern, practical, and fully equipped
                  cafeterias at construction sites.
                </p>
              </div>

              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>🚚</div>
                <h3>Mobile Food Trucks</h3>
                <p>
                  Ad&apos;z Catering Limited provides mobile food trucks that bring
                  flexibility to construction sites.
                </p>
              </div>

              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>🥤</div>
                <h3>Vending Machines</h3>
                <p>
                  We provide beverage and snack vending machines for convenient
                  access to refreshments.
                </p>
              </div>

              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>🏠</div>
                <h3>Food Cabins</h3>
                <p>
                  Our cabins are equipped to meet high hygiene standards. Their fast
                  installation and durability make them invaluable for construction sites.
                </p>
              </div>

              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>📋</div>
                <h3>Meeting Preparations</h3>
                <p>
                  We provide food, drinks and snacks for office meetings,
                  ensuring your team is well-catered.
                </p>
              </div>

              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>🍎</div>
                <h3>Office Staff Provisions</h3>
                <p>
                  On request, we provide weekly fresh milk and fruits for
                  office staff on our projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Health & Safety Section */}
        <section className={styles.healthSafety}>
          <div className={styles.container}>
            <h2>Health &amp; Safety</h2>
            <div className={styles.healthContent}>
              <div className={styles.healthIcon}>🛡️</div>
              <p>
                We value the quality of our products and the safety of our customers.
                For this reason, we&apos;ve got all the necessary documents and certifications.
                Ensuring health and safety in food preparation is crucial to prevent
                contamination and maintain high standards of Food Safety.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className={styles.projects}>
          <div className={styles.container}>
            <h2>Our Projects</h2>
            <p className={styles.projectsIntro}>
              At Ad&apos;z Catering Limited, we have successfully completed and continue to work
              on many significant projects in the construction sector, providing catering services,
              kitchen solutions, and mobile food infrastructure.
            </p>

            <div className={styles.projectsGrid}>
              <div className={styles.projectCard}>
                <h3>New Market Countryside</h3>
                <p>
                  As part of the New Market Sites project, we worked alongside Countryside
                  and provided services using a 20ft food container. The container was
                  specifically designed and installed to meet the meal requirements of
                  the workers and adapted to the needs of the project.
                </p>
                <span className={styles.projectPartner}>Partner: Countryside</span>
              </div>

              <div className={styles.projectCard}>
                <h3>Elsenham Bovis Home</h3>
                <p>
                  In collaboration with Bovis Homes, we operated with our 16ft food
                  container on the Elsenham project. Despite the limited space on the
                  construction site, the container was efficiently used to provide
                  high-quality meal services to the workers.
                </p>
                <span className={styles.projectPartner}>Partner: Bovis Homes</span>
              </div>

              <div className={styles.projectCard}>
                <h3>Tatenhoe Park Phase 7</h3>
                <p>
                  As part of the Tatenhoe Phase 7 Sites project, we worked alongside
                  Countryside and provided services using a 20ft food container.
                  The container was specifically designed and installed to meet the
                  meal requirements of the workers.
                </p>
                <span className={styles.projectPartner}>Partner: Countryside</span>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-us" className={styles.whyUs}>
          <div className={styles.container}>
            <h2>Why Choose Us?</h2>
            <div className={styles.reasonsGrid}>
              <div className={styles.reasonCard}>
                <span className={styles.reasonNumber}>1</span>
                <h3>Industry Experience</h3>
                <p>
                  With years of experience in the construction sector, Ad&apos;z Catering Limited
                  understands the specific needs of construction sites and provides solutions
                  that add value to your operations.
                </p>
              </div>

              <div className={styles.reasonCard}>
                <span className={styles.reasonNumber}>2</span>
                <h3>Quality &amp; Hygiene Assurance</h3>
                <p>
                  Food safety and hygiene are one of our top priorities. All our meals are
                  prepared in compliance with hygiene standards, ensuring safe, fresh, and
                  healthy dining experiences.
                </p>
              </div>

              <div className={styles.reasonCard}>
                <span className={styles.reasonNumber}>3</span>
                <h3>Solution-Oriented Approach</h3>
                <p>
                  Whether it&apos;s a cafeteria, kitchen, food truck, or container, we provide
                  services tailored to your specific requirements. Our flexible and innovative
                  solutions enhance efficiency and convenience.
                </p>
              </div>

              <div className={styles.reasonCard}>
                <span className={styles.reasonNumber}>4</span>
                <h3>Efficiency &amp; Time Management</h3>
                <p>
                  We offer fast and reliable services, minimizing disruptions to your workflow.
                  Your employees can make the most of their meal breaks with our streamlined solutions.
                </p>
              </div>

              <div className={styles.reasonCard}>
                <span className={styles.reasonNumber}>5</span>
                <h3>Employee Satisfaction</h3>
                <p>
                  Delicious and well-balanced meals improve your employees&apos; morale and motivation,
                  directly contributing to the success of your project.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className={styles.contact}>
          <div className={styles.container}>
            <h2>Get In Touch</h2>
            <p className={styles.contactIntro}>
              Ready to transform mealtimes at your construction site? Contact us today
              to discuss your catering needs.
            </p>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📧</span>
                <span>info@adzcatering.co.uk</span>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <span>Contact us for inquiries</span>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📍</span>
                <span>United Kingdom</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerLogo}>
              <span>Ad&apos;z Catering Limited</span>
              <p>Quality Catering for Construction Sites</p>
            </div>
            <div className={styles.footerLinks}>
              <a onClick={() => scrollToSection('services')}>Services</a>
              <a onClick={() => scrollToSection('projects')}>Projects</a>
              <a onClick={() => scrollToSection('why-us')}>Why Us</a>
              <a onClick={() => scrollToSection('contact')}>Contact</a>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} Ad&apos;z Catering Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  return { props: {} };
};

export default Home;
