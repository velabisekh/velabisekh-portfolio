function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="section-heading">
          <p className="section-subtitle">GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>

        <div className="row align-items-center">
          <div className="col-lg-8">
            <p className="about-text">
              I'm a Data Engineering professional with experience in
              building and supporting ETL workflows, data pipelines,
              database operations, and Python backend applications.
            </p>

            <p className="about-text">
              I have worked with technologies such as Python, SQL,
              PostgreSQL, PySpark, Apache Spark, Apache Airflow,
              Apache NiFi, Databricks, and FastAPI.
            </p>

            <p className="about-text">
              My professional interests include Data Science,
              PostgreSQL development, Data Analytics, and building
              reliable backend systems. I enjoy learning new
              technologies and solving practical problems through code.
            </p>
          </div>

          <div className="col-lg-4 mt-4 mt-lg-0">
            <div className="about-card">
              <h5>Quick Details</h5>
              <p><strong>Location:</strong> Chennai, India</p>
              <p><strong>Primary Focus:</strong> Data Science</p>
              <p><strong>Database:</strong> PostgreSQL</p>
              <p><strong>Backend:</strong> Python & FastAPI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
