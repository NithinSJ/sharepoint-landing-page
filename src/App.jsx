import "./App.css";

const formAction = import.meta.env.VITE_FORMSPREE_ENDPOINT || "/";

function LeadForm({ variant = "default", title, description, formName }) {
  return (
    <div className={`formCard ${variant === "light" ? "white" : ""}`}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}

      <form
        name={formName}
        method="POST"
        action={formAction}
      >
        <input type="hidden" name="form-name" value={formName} />
        <input type="hidden" name="_subject" value="New Microsoft 365 review request" />
        <p className="hiddenField">
          <label>
            Do not fill this out: <input name="bot-field" tabIndex="-1" autoComplete="off" />
          </label>
        </p>

        <div className="twoCols">
          <label>
            <span>Your name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            <span>Company name</span>
            <input name="company" autoComplete="organization" required />
          </label>
        </div>

        <label>
          <span>Work email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>

        <label>
          <span>Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>

        <label>
          <span>Number of staff</span>
          <select name="staff" defaultValue="">
            <option value="" disabled>
              Select staff size
            </option>
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="51-200">51-200</option>
            <option value="201+">201+</option>
          </select>
        </label>

        <label>
          <span>What do you need help with?</span>
          <textarea
            name="help"
            placeholder="SharePoint migration, files everywhere, Excel tracker, approvals..."
            rows="4"
          />
        </label>

        <button type="submit">Request Free Review</button>
      </form>

      <small>
        No obligation. We will contact you about your Microsoft 365 enquiry.
        See our <a href="/privacy.html">privacy notice</a>.
      </small>
    </div>
  );
}

function App() {
  return (
    <main>
      <section className="hero">
        <nav className="nav" aria-label="Main navigation">
          <a href="#top" className="brand" aria-label="Saitpoint Microsoft Solutions home">
            <div className="logo">S</div>
            <div>
              <h3>Saitpoint Microsoft Solutions</h3>
              <p>SharePoint | Power Apps | Automation</p>
            </div>
          </a>
          <a href="#contact" className="navBtn">
            Free Review
          </a>
        </nav>

        <div id="top" className="heroGrid">
          <div className="heroText">
            <div className="badge">For UK small businesses using Microsoft 365</div>

            <h1>Messy business files? Move to SharePoint properly.</h1>

            <p className="subtext">
              We help small businesses organise files, fix SharePoint and Teams structure,
              set the right permissions, and automate manual admin using Power Automate
              and Power Apps.
            </p>

            <div className="heroButtons">
              <a href="#contact" className="primaryBtn">
                Book Free Microsoft 365 Review
              </a>
              <a href="tel:+440000000000" className="secondaryBtn">
                Call Us
              </a>
            </div>

            <div className="stats" aria-label="Service highlights">
              <div>
                <strong>Free</strong>
                <span>Initial review</span>
              </div>
              <div>
                <strong>10-250</strong>
                <span>Ideal staff size</span>
              </div>
              <div>
                <strong>UK</strong>
                <span>Remote support</span>
              </div>
            </div>
          </div>

          <LeadForm
            formName="m365-review-hero"
            title="Get a free health check"
            description="Find out what can be improved in your Microsoft 365 setup."
          />
        </div>
      </section>

      <section className="serviceStrip" aria-label="Core services">
        <div className="serviceBox">
          <div className="icon">01</div>
          <h3>Move files into SharePoint</h3>
          <p>From shared drives, Dropbox, Google Drive, OneDrive or old folders.</p>
        </div>

        <div className="serviceBox">
          <div className="icon">02</div>
          <h3>Replace Excel trackers</h3>
          <p>Turn manual spreadsheets into simple Power Apps and structured lists.</p>
        </div>

        <div className="serviceBox">
          <div className="icon">03</div>
          <h3>Automate manual admin</h3>
          <p>Create approval flows, reminders, notifications and document reviews.</p>
        </div>
      </section>

      <section className="problems">
        <div>
          <p className="label">Common problems</p>
          <h2>If this sounds familiar, we can help.</h2>
          <p>
            Most businesses already have Microsoft 365, but the setup becomes messy
            over time. We help you clean it up and make it work properly.
          </p>

          <div className="checkGrid">
            <span>Files are saved in too many places</span>
            <span>Staff cannot find the latest version</span>
            <span>Teams and SharePoint folders are confusing</span>
            <span>Permissions are unclear or risky</span>
            <span>Approvals are still handled by email</span>
            <span>Important work is tracked in Excel</span>
          </div>
        </div>

        <div className="mockup" aria-label="Microsoft 365 improvement areas">
          <div className="mockHeader"></div>
          <div className="mockGrid">
            <div>
              <span>SP</span>
              <strong>SharePoint</strong>
              <p>Organised libraries</p>
            </div>
            <div>
              <span>TM</span>
              <strong>Teams</strong>
              <p>Clear workspaces</p>
            </div>
            <div>
              <span>PR</span>
              <strong>Permissions</strong>
              <p>Right access</p>
            </div>
            <div>
              <span>AU</span>
              <strong>Automation</strong>
              <p>Approvals</p>
            </div>
          </div>
        </div>
      </section>

      <section className="darkSection">
        <p className="label blue">What we can do</p>
        <h2>Microsoft 365 services for growing businesses</h2>
        <p className="centerText">
          Start with a small clean-up or migration, then improve your business
          with apps and automation.
        </p>

        <div className="cards">
          <div className="card">
            <span>01</span>
            <h3>SharePoint Migration</h3>
            <p>Move files from shared drives, Dropbox, Google Drive or old folders into SharePoint.</p>
          </div>

          <div className="card">
            <span>02</span>
            <h3>Permissions & Structure</h3>
            <p>Create clean sites, libraries, folders and access permissions for your team.</p>
          </div>

          <div className="card">
            <span>03</span>
            <h3>Workflow Automation</h3>
            <p>Automate approvals, reminders, document reviews and repetitive admin tasks.</p>
          </div>

          <div className="card">
            <span>04</span>
            <h3>Power Apps</h3>
            <p>Replace Excel trackers and paper forms with simple Microsoft business apps.</p>
          </div>
        </div>
      </section>

      <section className="review">
        <div>
          <p className="label">Free review includes</p>
          <h2>What you get from the health check</h2>

          <div className="checkGrid">
            <span>Review of your current file storage</span>
            <span>SharePoint and Teams structure advice</span>
            <span>Permission and access recommendations</span>
            <span>Ideas for automating manual admin</span>
            <span>Excel trackers that could become Power Apps</span>
            <span>Simple next-step improvement plan</span>
          </div>
        </div>

        <div className="blueCard">
          <h3>No obligation</h3>
          <p>
            We review your setup first. Then you decide whether you want help
            with migration, cleanup, automation or apps.
          </p>
          <a href="#contact">Request Free Review</a>
        </div>
      </section>

      <section className="industries">
        <p className="label">Who this is for</p>
        <h2>Ideal for document-heavy businesses</h2>
        <p>
          Accountants, care providers, estate agents, recruitment agencies,
          training providers, charities, construction firms and small legal practices.
        </p>

        <div className="tags">
          <span>Accountants</span>
          <span>Care providers</span>
          <span>Estate agents</span>
          <span>Recruitment</span>
          <span>Training providers</span>
          <span>Charities</span>
          <span>Construction</span>
          <span>Legal firms</span>
          <span>Property management</span>
        </div>
      </section>

      <section className="faq" aria-labelledby="faq-heading">
        <p className="label">Questions before you book</p>
        <h2 id="faq-heading">Clear answers for business owners</h2>

        <div className="faqGrid">
          <article>
            <h3>Who is this review for?</h3>
            <p>
              UK small businesses using Microsoft 365 that need cleaner files,
              better SharePoint and Teams structure, safer permissions, or less
              manual admin.
            </p>
          </article>

          <article>
            <h3>What happens after I submit the form?</h3>
            <p>
              We contact you to understand your setup, then suggest practical
              next steps for migration, cleanup, automation or apps.
            </p>
          </article>

          <article>
            <h3>Is the review really free?</h3>
            <p>
              Yes. The initial Microsoft 365 review is free and no obligation.
              Paid work is only discussed after you understand the options.
            </p>
          </article>
        </div>
      </section>

      <section id="contact" className="contact">
        <div>
          <p className="label">Get started</p>
          <h2>Book your free Microsoft 365 review</h2>
          <p>
            Tell us what is messy or manual in your business. We will contact
            you to understand your current setup and suggest practical next steps.
          </p>

          <div className="contactInfo">
            <p>Phone: Replace with your UK phone number</p>
            <p>Email: hello@saitpoint.com</p>
          </div>
        </div>

        <LeadForm formName="m365-review-contact" variant="light" title="Request a callback" />
      </section>

      <footer>
        (c) 2026 Saitpoint Microsoft Solutions. Replace with registered company details.
      </footer>
    </main>
  );
}

export default App;
