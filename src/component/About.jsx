import React from 'react';
import '../css/style2.css'
const About = () => {
    return (
        <div>
             
    <section className="container py-5">
      
      {/* Heading */}
      <div className="text-center mb-5">
        <p className="text-warning fw-semibold">Why Choose Us</p>
        <h2 className="fw-bold display-6" data-aos="fade-up" data-aos-duration="1200">What Makes Us Special</h2>
        <p className="text-muted mt-3">
          We bring you the finest culinary experience with attention to every detail.
        </p>
      </div>

      {/* Cards */}
      <div className="row g-4" data-aos="fade-down" data-aos-duration="1200">

        {/* Card 1 */}
        <div className="col-md-4" >
          <div className="card h-100 border-0 shadow-sm text-center p-4"
               style={{ backgroundColor: "#fff3e6" }}>
            
            <div
              className="mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "#ff7a00",
                color: "#fff",
                fontSize: "26px"
              }}
            >
              <i className="bi bi-basket-fill"></i>
            </div>

            <h5 className="fw-bold">Fresh Ingredients</h5>
            <p className="text-muted">
              We use only the freshest ingredients to deliver exceptional taste.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm text-center p-4"
               style={{ backgroundColor: "#fff3e6" }}>

            <div
              className="mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "#ff7a00",
                color: "#fff",
                fontSize: "26px"
              }}
            >
              <i className="bi bi-person-workspace"></i>
            </div>

            <h5 className="fw-bold">Expert Chefs</h5>
            <p className="text-muted">
              Our experienced chefs craft every dish with passion and skill.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm text-center p-4"
               style={{ backgroundColor: "#fff3e6" }}>

            <div
              className="mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "#ff7a00",
                color: "#fff",
                fontSize: "26px"
              }}
            >
              <i className="bi bi-truck"></i>
            </div>

            <h5 className="fw-bold">Fast Delivery</h5>
            <p className="text-muted">
              Quick and reliable delivery to enjoy fresh food anytime.
            </p>
          </div>
        </div>

      </div>
    </section>
        </div>
    );
}

export default About;
