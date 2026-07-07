import Image from "next/image";
import { LegacyLink } from "./LegacyLink";
import { courseRoutes, siteRoutes } from "./routes";

const courseIcons = [
  "bi-gear-wide-connected",
  "bi-journal-check",
  "bi-award",
  "bi-briefcase",
  "bi-lightbulb",
  "bi-shield-check",
  "bi-palette",
  "bi-grid",
];

export function Navbar() {
  return (
    <header>
      <nav
        className="navbar navbar-expand-lg header-transparent bg-transparent header-reverse"
        data-header-hover="light"
      >
        <div className="container-fluid">
          <div className="col-auto col-lg-2 me-lg-0 me-auto">
            <LegacyLink className="navbar-brand" href="/">
              <Image
                src="/images/img/zilaun-logotrans.jpg"
                alt=""
                className="default-logo"
                width={196}
                height={65}
                priority
              />
              <Image
                src="/images/img/zilaun-logosm.jpg"
                alt=""
                className="alt-logo"
                width={152}
                height={60}
              />
              <Image
                src="/images/img/zilaun-logosm.jpg"
                alt=""
                className="mobile-logo"
                width={152}
                height={60}
              />
            </LegacyLink>
          </div>
          <div className="col-auto menu-order position-static">
            <button
              className="navbar-toggler float-start"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-line" />
              <span className="navbar-toggler-line" />
              <span className="navbar-toggler-line" />
              <span className="navbar-toggler-line" />
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav alt-font">
                {siteRoutes.slice(0, 2).map((route) => (
                  <li className="nav-item" key={route.href}>
                    <LegacyLink href={route.href} className="nav-link">
                      {route.label}
                    </LegacyLink>
                  </li>
                ))}
                <li className="nav-item dropdown dropdown-with-icon">
                  <LegacyLink href="/courses" className="nav-link">
                    Courses
                  </LegacyLink>
                  <ul
                    className="dropdown-menu py-1"
                    aria-labelledby="navbarDropdownMenuLink"
                    style={{ minWidth: 400 }}
                  >
                    {courseRoutes.map((route, index) => (
                      <li key={route.href}>
                        <LegacyLink
                          href={route.href}
                          className="py-3 d-flex align-items-center"
                        >
                          <i
                            className={`bi ${courseIcons[index]} fs-5 me-3 text-base-color`}
                          />
                          <div className="submenu-icon-content">
                            <span className="fw-600">{route.label}</span>
                          </div>
                        </LegacyLink>
                      </li>
                    ))}
                  </ul>
                </li>
                {siteRoutes.slice(3).map((route) => (
                  <li className="nav-item" key={route.href}>
                    <LegacyLink href={route.href} className="nav-link">
                      {route.label}
                    </LegacyLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-auto col-lg-3 text-end d-none d-sm-flex align-items-center justify-content-end gap-3">
            <div className="header-icon">
              <div className="alt-font fw-500 lg-fs-15">
                <a href="tel:917305974759" className="widget-text text-white-hover">
                  <i className="feather icon-feather-phone-call me-10px lg-me-5px" />
                  +91 7305974759
                </a>
              </div>
            </div>
            <div>
              <button
                type="button"
                className="btn btn-base-color alt-font sm-btn"
                data-bs-toggle="modal"
                data-bs-target="#quoteModal"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
