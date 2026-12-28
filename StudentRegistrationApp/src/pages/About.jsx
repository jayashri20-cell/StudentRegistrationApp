
function About() {
  return (
    <div className="page-container">
      <section className="about-section">
        <p className="welcome-tag">ABOUT OUR PROJECT</p>

        <h1>About StudentHub</h1>

        <p>
          StudentHub is a student management application designed
          to make student record management simple and efficient.
        </p>

        <div className="about-card">
          <h2>Our Purpose</h2>
          <p>
            To provide an easy platform for registering,
            viewing, searching, updating and managing student details.
          </p>
        </div>

        <div className="about-card">
          <h2>Technologies Used</h2>
          <p>React.js, JavaScript, HTML and CSS.</p>
        </div>
      </section>
    </div>
  );
}

export default About;
