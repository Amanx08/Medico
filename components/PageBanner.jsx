import Link from 'next/link';

export default function PageBanner({ title, breadcrumbs }) {
  return (
    <section className="page-banner">
      <div className="banner-overlay">
        <div className="container">
          <h1>{title}</h1>
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span>&gt;&gt;</span>
            {breadcrumbs.map((crumb, index) => (
              <span key={index}>{crumb}</span>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
