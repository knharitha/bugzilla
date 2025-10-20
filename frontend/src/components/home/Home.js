import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CountUp from "react-countup";
import VisibilitySensor from "react-visibility-sensor";
import axios from 'axios';

const Home = () => {
  const [stats, setStats] = useState({
        client: 0,
        project: 0,
        bug: 0,
    });

    useEffect(() => {
        axios.get('http://localhost:4000/api/clients/count')
            .then(response => setStats(response.data))
            .catch(error => console.error("Error fetching dashboard stats:", error));
    }, []);

  return (
    
    <div>
      <style>
{`
  .stats-section {
    padding: 80px 0;
    background: #fff;
  }

  .icon-circle {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    font-size: 30px;
    color: #fff;
  }

  .icon-circle.blue {
    background: #007bff;
  }

  .icon-circle.green {
    background: #28a745;
  }

  .icon-circle.red {
    background: #dc3545;
  }

  .icon-circle.cyan {
    background: #17a2b8;
  }

  h3 {
    font-weight: bold;
    margin-bottom: 10px;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #555;
  }
    .about-paragraph {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #333;
    text-align: justify;
    max-width: 900px;
    margin: 20px auto;
    padding: 15px 20px;
    background-color: #f9f9f9;
    border-left: 5px solid #28a1a7ff;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(33, 42, 77, 0.1);
}
`}
</style>

        <header className="header-area header-sticky">
      <div className="container">
          <div className="row">
              <div className="col-12">
                  <nav className="main-nav">
                      {/* <!-- ***** Logo Start ***** --> */}
                      <a href="index.html" className="logo">
                          <img src="/home/assets/images/bugzilla.png" alt="bugIlla logo" />
                      </a>
                      {/* <!-- ***** Logo End ***** -->
                      <!-- ***** Menu Start ***** --> */}
                      <ul className="nav">
                          <li className="scroll-to-section"><a href="#top" className="active">Home</a></li>
                          <li className="scroll-to-section"><Link to={'/login'}><a href="#services">Login</a></Link></li>
                          <li className="scroll-to-section"><a href="#about">About</a></li>
                          <li className="has-sub">
                              <a href="javascript:void(0)">Pages</a>
                              <ul className="sub-menu">
                                  <li><a href="about-us.html">About Us</a></li>
                                  <li><a href="#services">Our Services</a></li>
                                  <li><a href="contact-us.html">Contact Us</a></li>
                              </ul>
                          </li>
                          <li><a href="contact-us.html">Contact Support</a></li> 
                      </ul>        
                      <a className='menu-trigger'>
                          <span>Menu</span>
                      </a>
                      {/* <!-- ***** Menu End ***** --> */}
                  </nav>
              </div>
          </div>
      </div>
  </header>

 <div className="swiper-container" id="top">
    <div className="swiper-wrapper">
      <div className="swiper-slide">
        <div className="slide-inner" style={{backgroundImage:'url(/home/assets/images/banner.png)'}}>
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="header-text">
                  <h2>Optmizie your <em>workflow</em> & elevate evry aspect of  bug tracking and <em>project management </em>with <em>bugzilla</em></h2>
                  <div className="div-dec"></div>
                  <p>"Bugzilla is an open-source issue tracking and bug management system designed to help teams log, monitor, and resolve software defects efficiently. It provides robust reporting, workflow automation, and collaborative tools to ensure seamless project tracking and high-quality software delivery."</p>
                  <div className="buttons">
                    <div className="green-button">
                      <a href="#">Discover More</a>
                    </div>
                    <div className="orange-button">
                      <a href="#">Contact Us</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="swiper-slide">
        <div className="slide-inner" style={{backgroundImage:'url(/home/assets/images/slide-02.jpg)'}}>
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="header-text">
                  <h2><em>Digital</em> Currency for you <br/>&amp; Best <em>Crypto</em> Tips</h2>
                  <div className="div-dec"></div>
                  <p>You will see a bunch of free CSS templates when you search on Google. TemplateMo website is probably the best one because it is 100% free. It does not ask you anything in return. You have a total freedom to use any template for any purpose.</p>
                  <div className="buttons">
                    <div className="green-button">
                      <a href="#">Discover More</a>
                    </div>
                    <div className="orange-button">
                      <a href="#">Contact Us</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="swiper-slide">
        <div className="slide-inner" style={{backgroundImage:'url(/home/assets/images/slide-03.jpg)'}}>
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="header-text">
                  <h2>Best One in Town<br/>&amp; Crypto <em>Services</em></h2>
                  <div className="div-dec"></div>
                  <p>When you browse through different tags on TemplateMo website, you can see a variety of CSS templates which are responsive website designs for different individual needs. Please tell your friends about our website. Thank you.</p>
                  <div className="buttons">
                    <div className="green-button">
                      <a href="#">Discover More</a>
                    </div>
                    <div className="orange-button">
                      <a href="#">Contact Us</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="swiper-button-next swiper-button-white"></div>
    <div className="swiper-button-prev swiper-button-white"></div>
  </div>
<section className="services" id="services">
    <div className="container">
      <div className="row">
        <div className="col-lg-6">
          <div className="service-item">
            <i className="fas fa-bug"></i>
            <h4>Streamlined bug reporting</h4>
            <p> Easily log issues with detailed descriptions and attachments for faster resolutions</p>
          </div>

        </div>
        <div className="col-lg-6">
          <div className="service-item">
            <i className="fas fa-flag"></i>
            <h4>  Transparent Issue Tracking </h4>
          
            <p>Monitor the progress of your reported bugs in real time..</p>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="service-item">
            <i className="fas fa-tachometer"></i>
            <h4>Customizable Dashboard</h4>
            <p>View project health, pending issues, and resolution metrics in one place.</p>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="service-item">
            <i className="fas fa-radiation"></i>
            <h4>Priority-Based Resolutions</h4>
            <p>Ensure critical issues are handled with top priority for minimal downtime.</p>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="service-item">
            <i className="fas fa-clipboard"></i>
            <h4>Comprehensive Reporting Tools</h4>
            <p>Receive detailed reports on issue trends, fixes, and system performance.</p>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="service-item">
            <i className="fas fa-headset"></i>
            <h4>Dedicated Client Support</h4>
            <p>Get quick assistance and updates on your queries anytime.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
 <section className="stats-section">
      <div className="container">
        <div className="row text-center">

          {/* Happy Clients */}
          <div className="col-md-3 col-6 mb-3">
            <div className="icon-circle blue">
              <i className="fas fa-smile"></i>
            </div>
            <h3>{stats.client}</h3>
            <p>Happy Clients</p>
          </div>

          {/* Projects Completed */}
          <div className="col-md-3 col-6 mb-1">
            <div className="icon-circle green">
              <i className="fas fa-tasks"></i>
            </div>
            <h3>{stats.project}</h3>
            <p>Projects Completed</p>
          </div>

          {/* Bugs Fixed */}
          <div className="col-md-3 col-6 mb-1">
            <div className="icon-circle red">
              <i className="fas fa-bug"></i>
            </div>
            <h3>{stats.bug}</h3>
            <p>Bugs Fixed</p>
          </div>

          {/* Hours of Support */}
          <div className="col-md-3 col-6 mb-1">
            <div className="icon-circle cyan">
              <i className="fas fa-headset"></i>
            </div>
            <h3>20</h3>
            <p>Hours of Support</p>
          </div>

        </div>
      </div>
    </section>

  {/* <section className="simple-cta">
    <div className="container">
      <div className="row">
        <div className="col-lg-5">
          <h4>Business <em>Solutions</em> and <strong>Crypto</strong> Investments</h4>
        </div>
        <div className="col-lg-7">
          <div className="buttons">
            <div className="green-button">
              <a href="#">Discover More</a>
            </div>
            <div className="orange-button">
              <a href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> */}

  <section className="about-us mb-5" id="about">
    <div className="container">
      <div className="row">
        <div className="col-lg-6 offset-lg-3">
          <div className="section-heading">
            <h6>About Us</h6>
            <h4>Know Us Better</h4>
          </div>
        </div>
        <div className="col-lg-12">
          <div className="right-content">
            <p className='about-paragraph'>Bugzilla is a robust, open-source bug tracking and issue management system trusted by development teams worldwide. It allows you to efficiently log, track, and resolve software defects while providing detailed reports, workflow automation, and priority-based notifications. Designed for both small projects and large-scale enterprise environments, Bugzilla ensures transparency, accountability, and collaboration across teams—helping you deliver high-quality software on time, every time.</p>
            <div className="green-button " style={{ display: 'flex', justifyContent: 'center' }}>
              <a href="about-us.html">Discover More</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* <section className="calculator">
    <div className="container">
      <div className="row">
        <div className="col-lg-7">
          <div className="left-image">
            <img src="/home/assets/images/calculator-image.png" alt=""/>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="section-heading">
            <h6>Your Freedom</h6>
            <h4>Get a Financial Plan</h4>
          </div>
          <form id="calculate" action="" method="get">
            <div className="row">
              <div className="col-lg-6">
                <fieldset>
                  <label for="name">Your Name</label>
                  <input type="name" name="name" id="name" placeholder="" autocomplete="on" required/>
                </fieldset>
              </div>
              <div className="col-lg-6">
                <fieldset>
                  <label for="email">Your Email</label>
                  <input type="text" name="email" id="email" pattern="[^ @]*@[^ @]*" placeholder="" required=""/>
                </fieldset>
              </div>
              <div className="col-lg-12">
                <fieldset>
                  <label for="subject">Subject</label>
                  <input type="subject" name="subject" id="subject" placeholder="" autocomplete="on" />
                </fieldset>
              </div>
              <div className="col-lg-12">
                <fieldset>
                  <label for="chooseOption" className="form-label">Your Reason</label>
                  <select name="Category" className="form-select" aria-label="Default select example" id="chooseOption" onchange="this.form.click()">
                      <option selected>Choose an Option</option>
                      <option type="checkbox" name="option1" value="Online Banking">Online Banking</option>
                      <option value="Financial Control">Financial Control</option>
                      <option value="Yearly Profit">Yearly Profit</option>
                      <option value="Crypto Investment">Crypto Investment</option>
                  </select>
              </fieldset>
              </div>
              <div className="col-lg-12">
                <fieldset>
                  <button type="submit" id="form-submit" className="orange-button">Submit Now</button>
                </fieldset>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section> */}

  {/* <section className="testimonials" id="testimonials">
    <div className="container">
      <div className="row">
        <div className="col-lg-6 offset-lg-3">
          <div className="section-heading">
            <h6>Testimonials</h6>
            <h4>What They Say</h4>
          </div>
        </div>
        <div className="col-lg-10 offset-lg-1">
          <div className="owl-testimonials owl-carousel" style={{position:"relative", zIndex: 5}}>
            <div className="item">
              <i className="fa fa-quote-left"></i>
              <p>“Donec et nunc massa. Nullam non felis dignissim, dapibus turpis semper, vulputate lorem. Nam volutpat posuere tellus, in porttitor justo interdum nec. Aenean in dapibus risus, in euismod ligula. Aliquam vel scelerisque elit.”</p>
              <h4>David Eigenberg</h4>
              <span>CEO of Mexant</span>
              <div className="right-image">
                <img src="home/assets/images/testimonials-01.jpg" alt=""/>
              </div>
            </div>
            <div className="item">
              <i className="fa fa-quote-left"></i>
              <p>“Etiam id ligula risus. Fusce fringilla nisl nunc, nec rutrum lectus cursus nec. In blandit nibh dolor, at rutrum leo accumsan porta. Nullam pulvinar eros porttitor risus condimentum tempus.”</p>
              <h4>Andrew Garfield</h4>
              <span>CTO of Mexant</span>
              <div className="right-image">
                <img src="home/assets/images/testimonials-01.jpg" alt=""/>
              </div>
            </div>
            <div className="item">
              <i className="fa fa-quote-left"></i>
              <p>“Ut dictum vehicula massa, ac pharetra leo tincidunt eu. Phasellus in tristique magna, ac gravida leo. Integer sed lorem sapien. Ut viverra mauris sed lobortis commodo.”</p>
              <h4>George Lopez</h4>
              <span>Crypto Manager</span>
              <div className="right-image">
                <img src="home/assets/images/testimonials-01.jpg" alt=""/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> */}

  {/* <section className="partners">
    <div className="container">
      <div className="row">
        <div className="col-lg-2 col-sm-4 col-6">
          <div className="item">
            <img src="home/assets/images/client-01.png" alt=""/>
          </div>
        </div>
        <div className="col-lg-2 col-sm-4 col-6">
          <div className="item">
            <img src="home/assets/images/client-01.png" alt=""/>
          </div>
        </div>
        <div className="col-lg-2 col-sm-4 col-6">
          <div className="item">
            <img src="home/assets/images/client-01.png" alt=""/>
          </div>
        </div>
        <div className="col-lg-2 col-sm-4 col-6">
          <div className="item">
            <img src="home/assets/images/client-01.png" alt=""/>
          </div>
        </div>
        <div className="col-lg-2 col-sm-4 col-6">
          <div className="item">
            <img src="home/assets/images/client-01.png" alt=""/>
          </div>
        </div>
        <div className="col-lg-2 col-sm-4 col-6">
          <div className="item">
            <img src="home/assets/images/client-01.png" alt=""/>
          </div>
        </div>
      </div>
    </div>
  </section> */}

  <footer>
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <p>Copyright © 2022 Mexant Co., Ltd. All Rights Reserved. 
          
          <br/>Designed by <a title="CSS Templates" rel="sponsored" href="https://templatemo.com" target="_blank">TemplateMo</a></p>
        </div>
      </div>
    </div>
  </footer>
  
    </div>
    
  )
}

export default Home