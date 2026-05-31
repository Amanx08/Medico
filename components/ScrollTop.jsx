const ScrollTop = ({ visible }) => {
  const handleClick = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <a href="#" id="scroll-top" className={`scroll-top d-flex align-items-center justify-content-center ${visible ? 'active' : ''}`} onClick={handleClick}>
      <i className="bi bi-arrow-up-short" />
    </a>
  );
};

export default ScrollTop;
