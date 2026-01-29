import React from 'react';
import '../css/style3.css'
const Menu = () => {
    return (
        <div>
         <section className="container py-5" data-aos="fade-up">

  {/* Section Heading */}
  <div className="text-center mb-5">
    <p
      className="text-warning fw-semibold"
      data-aos="fade-down"
    >
      Our Menu
    </p>

    <h2
      className="fw-bold display-6"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      Popular Dishes
    </h2>
  </div>

  {/* Menu Cards */}
  <div className="row g-4">

    {/* Card 1 */}
    <div className="col-md-3" data-aos="zoom-in" data-aos-delay="100">
      <div className="card h-100 shadow-sm border-0 menu-card">
        <img
          src="https://images.unsplash.com/photo-1550547660-d9450f859349"
          className="card-img-top menu-img"
          alt="Burger"
        />
        <div className="card-body text-center d-flex flex-column">
          <h5 className="fw-bold">Classic Burger</h5>
          <p className="text-muted flex-grow-1">
            Juicy beef patty with fresh veggies and special sauce.
          </p>
          <p className="fw-bold text-warning fs-5">$12.99</p>
          <button className="btn btn-warning text-white w-100">
            Order Now
          </button>
        </div>
      </div>
    </div>

    {/* Card 2 */}
    <div className="col-md-3" data-aos="zoom-in" data-aos-delay="200">
      <div className="card h-100 shadow-sm border-0 menu-card">
        <img
          src="https://imgs.search.brave.com/ki64M7fXUna3bLO5o_P1pT5xkzzbwiNgmjs-CLIFVPw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjgv/Njk4Lzc0MC9zbWFs/bC9ob3QtcGl6emEt/Y2hlZXNlLWdlbmVy/YXRlLWFpLXBob3Rv/LmpwZw"
          className="card-img-top menu-img"
          alt="Pizza"
        />
        <div className="card-body text-center d-flex flex-column">
          <h5 className="fw-bold">Cheese Pizza</h5>
          <p className="text-muted flex-grow-1">
            Loaded with mozzarella cheese and rich tomato sauce.
          </p>
          <p className="fw-bold text-warning fs-5">$14.99</p>
          <button className="btn btn-warning text-white w-100">
            Order Now
          </button>
        </div>
      </div>
    </div>

    {/* Card 3 */}
    <div className="col-md-3" data-aos="zoom-in" data-aos-delay="300">
      <div className="card h-100 shadow-sm border-0 menu-card">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          className="card-img-top menu-img"
          alt="Pasta"
        />
        <div className="card-body text-center d-flex flex-column">
          <h5 className="fw-bold">Creamy Pasta</h5>
          <p className="text-muted flex-grow-1">
            Creamy sauce tossed with perfectly cooked pasta.
          </p>
          <p className="fw-bold text-warning fs-5">$11.49</p>
          <button className="btn btn-warning text-white w-100">
            Order Now
          </button>
        </div>
      </div>
    </div>

    {/* Card 4 */}
    <div className="col-md-3" data-aos="zoom-in" data-aos-delay="400">
      <div className="card h-100 shadow-sm border-0 menu-card">
        <img
          src="https://images.unsplash.com/photo-1553621042-f6e147245754"
          className="card-img-top menu-img"
          alt="Dessert"
        />
        <div className="card-body text-center d-flex flex-column">
          <h5 className="fw-bold">Chocolate Dessert</h5>
          <p className="text-muted flex-grow-1">
            Rich and delicious dessert to satisfy your sweet cravings.
          </p>
          <p className="fw-bold text-warning fs-5">$8.99</p>
          <button className="btn btn-warning text-white w-100">
            Order Now
          </button>
        </div>
      </div>
    </div>

  </div>
</section>

        </div>
    );
}

export default Menu;
