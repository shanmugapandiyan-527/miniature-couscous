import Image from "next/image";

export function EnrollmentModal() {
  return (
    <>
      <div
        className="modal fade"
        id="quoteModal"
        tabIndex={-1}
        aria-labelledby="quoteModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered" style={{ maxWidth: 800 }}>
          <div className="modal-content overflow-hidden" style={{ border: "none", borderRadius: 8 }}>
            <div className="modal-body p-0">
              <div className="row g-0 align-items-stretch">
                <div className="col-md-6 d-none d-md-block bg-dark">
                  <Image
                    src="/images/img/modal.png"
                    alt="Zilaun Training Institute"
                    className="w-100 h-100"
                    width={590}
                    height={440}
                    style={{ objectFit: "cover", minHeight: "100%", maxHeight: 440 }}
                  />
                </div>
                <div className="col-md-6 p-4 position-relative d-flex flex-column justify-content-center">
                  <button
                    type="button"
                    className="btn-close position-absolute top-0 end-0 m-3"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  />
                  <div className="mb-3">
                    <h6 className="fw-700 text-dark mb-1 alt-font lh-sm">
                      Zilaun Training Institute
                    </h6>
                    <p className="text-muted small mb-0">All fields are mandatory.</p>
                  </div>
                  <form
                    id="quoteForm"
                    action="/email-templates/modal-form.php"
                    method="POST"
                    className="m-0"
                  >
                    <div className="mb-2">
                      <label htmlFor="quoteName" className="form-label small fw-600 alt-font mb-1">
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        id="quoteName"
                        name="name"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div className="mb-2">
                      <label htmlFor="quoteEmail" className="form-label small fw-600 alt-font mb-1">
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        className="form-control form-control-sm"
                        id="quoteEmail"
                        name="email"
                        placeholder="name@example.com"
                        required
                      />
                    </div>
                    <div className="mb-2">
                      <label htmlFor="quotePhone" className="form-label small fw-600 alt-font mb-1">
                        Phone Number <span className="text-danger">*</span>
                      </label>
                      <input
                        type="tel"
                        className="form-control form-control-sm"
                        id="quotePhone"
                        name="phone"
                        placeholder="Enter phone number"
                        maxLength={10}
                        pattern="[6-9][0-9]{9}"
                        title="Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9."
                        required
                      />
                    </div>
                    <div className="mb-2">
                      <label htmlFor="quoteCourse" className="form-label small fw-600 alt-font mb-1">
                        Select Course <span className="text-danger">*</span>
                      </label>
                      <select
                        className="form-select form-select-sm"
                        id="quoteCourse"
                        name="course"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>
                          Choose a course
                        </option>
                        <option value="Technical Courses">Technical Courses</option>
                        <option value="Entrance Exams Courses">Entrance Exams Courses</option>
                        <option value="Competitive Exams Courses">Competitive Exams Courses</option>
                        <option value="Career Development Courses">Career Development Courses</option>
                        <option value="Young Innovators Courses">Young Innovators Courses</option>
                        <option value="Professional Training Courses">Professional Training Courses</option>
                        <option value="Digital and Creative Courses">Digital and Creative Courses</option>
                        <option value="Tutions">Tutions</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label
                        htmlFor="quoteMessage"
                        className="form-label small fw-600 alt-font mb-1"
                      >
                        Your Message <span className="text-danger">*</span>
                      </label>
                      <textarea
                        className="form-control form-control-sm"
                        id="quoteMessage"
                        name="message"
                        rows={2}
                        placeholder="Tell us about your requirements..."
                        style={{ resize: "none" }}
                        required
                      />
                    </div>
                    <button
                      id="quoteSubmitBtn"
                      type="button"
                      className="btn btn-dark w-100 alt-font py-2 btn-sm fw-600"
                    >
                      Submit Request
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="successModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center py-5">
              <h4 className="mb-3">Message Submitted Successfully!</h4>
              <button type="button" className="btn btn-dark-gray" data-bs-dismiss="modal">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
