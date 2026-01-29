import React from 'react';
import '../css/style1.css'


const Home = () => {
    return (
        <div>
          <section className="container-fluid py-5 sec1">
  <div className="row align-items-center">

    {/* Left Content */}
    <div
      className="col-md-6 text-center text-md-start sec2"
      data-aos="fade-right"
      data-aos-duration="1000"
    >
      <p
        className="text-warning fw-semibold"
        data-aos="fade-down"
        data-aos-duration="1200"
      >
        Fresh and delicious
      </p>

      <h1
        className="fw-bold display-5 mb-4"
        data-aos="fade-up"
        data-aos-duration="1200"
      >
        Experience the <span className="text-warning">Art of Flavour</span>
        <br /> Discover
      </h1>

      <div
        className="d-flex gap-3 justify-content-center justify-content-md-start"
        data-aos="fade-up"
        data-aos-duration="1200"
        data-aos-delay="200"
      >
        <button className="btn btn-warning px-4 py-2 fw-semibold">
          Explore Menu
        </button>

        <button className="btn btn-outline-dark px-4 py-2 fw-semibold">
          Watch Video
        </button>
      </div>
    </div>

  
    
  </div>
</section>

        </div>
    );
}

export default Home;
