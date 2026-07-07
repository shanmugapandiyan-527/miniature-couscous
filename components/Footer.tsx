import Image from "next/image";
import { LegacyLink } from "./LegacyLink";
import { courseRoutes, siteRoutes } from "./routes";

export function Footer() {
  return (
    <>
      <footer className="bg-light-gray position-relative">
        <div className="position-absolute left-minus-100px top-25px">
          <Image
            src="/images/demo-elearning-bg-05.png"
            alt=""
            className="w-80"
            width={254}
            height={276}
          />
        </div>
        <div
          className="background-position-center-top h-100 w-100 position-absolute left-0px top-0"
          style={{ backgroundImage: "url('/images/vertical-line-bg-small.svg')" }}
        />
        <div className="container overlap-section">
          <div
            className="row g-0 justify-content-center align-items-center text-center bg-base-color border-radius-6px ps-5 pe-5 pt-3 pb-3 mb-8 sm-p-25px background-position-left-bottom background-no-repeat contain-background position-relative"
            style={{ backgroundImage: "url('/images/demo-elearning-bg-06.png')" }}
          >
            <div className="col-lg-auto lg-mb-20px">
              <h6 className="alt-font fw-600 text-dark-gray m-0 ls-minus-1px d-inline-block me-30px lg-me-0">
                Empowering your education and career goals
              </h6>
            </div>
            <div className="col-auto">
              <LegacyLink
                href="/contact"
                className="btn btn-extra-large btn-dark-gray btn-rounded btn-box-shadow btn-switch-text d-inline-block me-20px align-middle xs-m-0"
              >
                <span>
                  <span className="btn-double-text" data-text="Get started now">
                    Get started now
                  </span>
                  <span>
                    <i className="feather icon-feather-thumbs-up" />
                  </span>
                </span>
              </LegacyLink>
              <span className="d-block d-sm-inline-block text-dark-gray fs-19 fw-600 left-icon d-inline-block align-middle xs-mt-10px ls-minus-05px">
                <a href="tel:917305974759">
                  <i className="feather icon-feather-phone-call" />
                  +91 7305974759
                </a>
              </span>
            </div>
          </div>
        </div>
        <div className="container footer-dark text-center text-sm-start position-relative">
          <div className="row mb-5 sm-mb-7 xs-mb-30px">
            <div className="col-lg-3 col-md-4 col-sm-6 d-flex flex-column last-paragraph-no-margin md-mb-40px xs-mb-30px">
              <LegacyLink href="/" className="footer-logo mb-15px d-inline-block">
                <Image
                  src="/images/img/zilaun-logotrans.jpg"
                  alt="footer-logo"
                  width={196}
                  height={65}
                />
              </LegacyLink>
              <p className="lh-28">We are providing high-quality courses for about ten years.</p>
              <div className="elements-social social-text-style-01 mt-9 xs-mt-15px">
                <ul className="small-icon light fw-500">
                  <li>
                    <a className="facebook" href="https://www.facebook.com/" target="_blank">
                      <i className="bi bi-facebook" />
                    </a>
                  </li>
                  <li>
                    <a className="instagram" href="http://www.instagram.com" target="_blank">
                      <i className="bi bi-instagram" />
                    </a>
                  </li>
                  <li>
                    <a className="twitter" href="http://www.twitter.com" target="_blank">
                      <i className="bi bi-twitter-x" />
                    </a>
                  </li>
                  <li>
                    <a className="youtube" href="https://www.youtube.com/" target="_blank">
                      <i className="bi bi-youtube" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 ps-4 last-paragraph-no-margin md-mb-40px xs-mb-30px">
              <span className="fw-500 fs-18 d-block text-white mb-10px">Courses</span>
              <ul>
                {courseRoutes.slice(0, 4).map((route) => (
                  <li key={route.href}>
                    <LegacyLink href={route.href}>{route.label.replace(" Courses", " Course")}</LegacyLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 last-paragraph-no-margin xs-mb-30px">
              <span className="fw-500 fs-18 d-block text-white mb-10px">Courses</span>
              <ul>
                {courseRoutes.slice(4).map((route) => (
                  <li key={route.href}>
                    <LegacyLink href={route.href}>{route.label.replace(" Courses", " Course")}</LegacyLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-3 col-md-12 col-sm-6 text-md-center text-lg-start">
              <span className="fs-18 fw-500 d-block text-white mb-20px">Contact Us</span>
              <div className="d-flex align-items-start justify-content-center justify-content-lg-start">
                <i className="bi bi-geo-alt text-base-color me-10px mt-5px" />
                <p className="text-white mb-0" style={{ maxWidth: 250 }}>
                  325, Opposite to Ulavar Santhai, Anna Nagar, Madurai 625020.
                </p>
              </div>
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start">
                <i className="bi bi-telephone text-base-color me-10px" />
                <a href="tel:917305974759" className="text-white">
                  +91 7305974759
                </a>
              </div>
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start">
                <i className="bi bi-envelope text-base-color me-10px" />
                <a
                  href="mailto:zilauntraininginstitute@gmail.com"
                  className="text-white text-decoration-line-bottom fs-15"
                >
                  zilauntraininginstitute@gmail.com
                </a>
              </div>
            </div>
          </div>
          <div className="row align-items-center footer-bottom border-top border-color-transparent-white-light pt-30px g-0">
            <div className="col-xl-7 ps-0 text-center text-xl-start lg-mb-10px">
              <ul className="footer-navbar fs-16 lh-normal">
                {siteRoutes.map((route) => (
                  <li className="nav-item" key={route.href}>
                    <LegacyLink href={route.href} className="nav-link">
                      {route.label}
                    </LegacyLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-xl-5 last-paragraph-no-margin text-center text-xl-end">
              <p className="fs-16">
                &copy; 2026 Zilaun Tranining Institute designed by{" "}
                <a href="#" target="_blank" className="text-white text-decoration-line-bottom">
                  V7Lancers
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
      <div className="scroll-progress d-none d-xxl-block">
        <a href="#" className="scroll-top" aria-label="scroll">
          <span className="scroll-text">Scroll</span>
          <span className="scroll-line">
            <span className="scroll-point" />
          </span>
        </a>
      </div>
      <a
        href="https://wa.me/917305974759?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20the%20course%20offered%20by%20zilaun%20.Course%20Duration%3A%20Total%20Fee%20Structure%3AMode%20of%20Learning%3A%20(Online%2FClassroom).%20Please%20let%20me%20know%20how%20I%20can%20proceed%20with%20the%20admission%20process."
        target="_blank"
        className="whatsapp-btn"
      >
        <Image
          src="/images/img/whatsapp.png"
          alt="Chat with Zilaun Training Institute"
          width={60}
          height={60}
        />
      </a>
    </>
  );
}
