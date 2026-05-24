import "./App.css";

const businessName = "SaitPoint Microsoft Solutions";

const coreCapabilities = [
  {
    title: "SharePoint & Microsoft 365",
    icon: "sharepoint",
    items: [
      "Teams and SharePoint setup",
      "SharePoint site and document library structure",
      "Microsoft 365 document management",
      "Permissions and access support",
    ],
  },
  {
    title: "Power Platform",
    icon: "power",
    items: [
      "Power Apps development",
      "Power Automate workflow automation",
      "Excel-to-Power-App process digitisation",
      "Simple CRM and case management apps",
    ],
  },
  {
    title: "Migration & Document Management",
    icon: "migration",
    items: [
      "SharePoint migration",
      "Legacy file and folder migration",
      "Google Drive and Dropbox to SharePoint",
      "Document library cleanup and governance",
    ],
  },
  {
    title: "Subcontract Delivery Support",
    icon: "partner",
    items: [
      "Overflow delivery work",
      "Fixed-scope project delivery",
      "Testing, documentation, training and handover",
      "Post-go-live support",
    ],
  },
];

const projectTypes = [
  "SharePoint migration project delivery",
  "File server to SharePoint migration",
  "Google Drive / Dropbox to SharePoint migration",
  "Microsoft Teams and SharePoint setup",
  "SharePoint document management implementation",
  "Document library cleanup and governance",
  "Power Automate approval workflows",
  "Excel-to-Power-App process digitisation",
  "Power Apps business application builds",
  "Dataverse tables, forms and views",
  "CRM or case-management applications",
  "UAT testing and issue tracking",
  "User guides and admin handover",
];

const reasons = [
  "Senior consultants with 20+ years' experience",
  "UK-based Microsoft delivery support",
  "Practical SharePoint, Microsoft 365 and Power Platform expertise",
  "Suitable for subcontract, fixed-scope and day-rate delivery",
  "Clear communication and documentation",
  "Reliable partner support without competing for the client relationship",
  "Secure, usable and maintainable solutions",
  "Strong delivery mindset",
  "Suitable for SMEs, consultancies and public-sector suppliers",
];

const deliverySteps = [
  ["Discover", "search", "Clarify the business need, technical context, risks and delivery objectives."],
  ["Plan", "plan", "Define scope, responsibilities, milestones and the practical route to delivery."],
  ["Build", "build", "Configure, migrate or develop the agreed Microsoft 365 or Power Platform solution."],
  ["Test", "test", "Validate permissions, data, workflows, usability and acceptance criteria."],
  ["Handover", "handover", "Provide documentation, training and support for a controlled transition."],
];

const engagements = [
  ["Microsoft 365 / SharePoint Strategic Review", "from £750"],
  ["SharePoint Migration Assessment & Roadmap", "from £1,500"],
  ["SharePoint Document Management Implementation", "from £3,500"],
  ["SharePoint Migration Project Delivery", "from £5,000"],
  ["Power Automate Workflow Implementation", "from £2,500"],
  ["Power Apps Business Application Build", "from £5,000"],
  ["Excel-to-Power-App Process Digitisation", "from £4,500"],
  ["CRM / Case Management App using Power Platform", "from £7,500"],
  ["Senior Consultant Day Rate", "from £650-£850/day"],
  ["Ongoing Delivery & Support Retainer", "from £1,500/month"],
];

function Icon({ name }) {
  const icons = {
    sharepoint: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="1.4" />
        <rect x="13" y="4" width="7" height="7" rx="1.4" />
        <rect x="4" y="13" width="7" height="7" rx="1.4" />
        <path d="M13 16.5h7" />
      </>
    ),
    power: (
      <>
        <path d="M12 3v7" />
        <path d="M7.5 5.5a7 7 0 1 0 9 0" />
      </>
    ),
    migration: (
      <>
        <path d="M4 7h10" />
        <path d="m11 4 3 3-3 3" />
        <path d="M20 17H10" />
        <path d="m13 14-3 3 3 3" />
      </>
    ),
    partner: (
      <>
        <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <path d="M3.5 19a4.5 4.5 0 0 1 9 0" />
        <path d="M11.5 19a4.5 4.5 0 0 1 9 0" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="5.5" />
        <path d="m15 15 4 4" />
      </>
    ),
    plan: (
      <>
        <path d="M7 4h10" />
        <path d="M7 12h10" />
        <path d="M7 20h10" />
        <path d="M4 4h.01" />
        <path d="M4 12h.01" />
        <path d="M4 20h.01" />
      </>
    ),
    build: (
      <>
        <path d="M5 19V5" />
        <path d="M5 5h10l4 4v10H5" />
        <path d="M15 5v4h4" />
        <path d="M9 14h6" />
      </>
    ),
    test: (
      <>
        <path d="m5 13 4 4L19 7" />
        <path d="M4 5h16" />
        <path d="M4 21h16" />
      </>
    ),
    handover: (
      <>
        <path d="M4 12h9" />
        <path d="m10 9 3 3-3 3" />
        <path d="M16 5h4v14h-4" />
      </>
    ),
    mail: (
      <>
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="m4 8 8 6 8-6" />
      </>
    ),
    phone: (
      <path d="M7 4h3l1 5-2 1a12 12 0 0 0 5 5l1-2 5 1v3a2 2 0 0 1-2 2A14 14 0 0 1 5 6a2 2 0 0 1 2-2Z" />
    ),
    web: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16" />
        <path d="M12 4a12 12 0 0 1 0 16" />
        <path d="M12 4a12 12 0 0 0 0 16" />
      </>
    ),
    linkedin: (
      <>
        <path d="M6 10v8" />
        <path d="M10 18v-5a3 3 0 0 1 6 0v5" />
        <path d="M6 6h.01" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 5 6v5c0 5 3.5 8 7 10 3.5-2 7-5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
  };

  return (
    <svg className="iconSvg" viewBox="0 0 24 24" aria-hidden="true">
      {icons[name] || icons.shield}
    </svg>
  );
}

function App() {
  return (
    <main className="capabilityPage">
      <section className="documentShell">
        <header className="statementHeader">
          <div className="headerMain">
            <div className="brandMark" aria-hidden="true">SP</div>
            <div>
              <p className="eyebrow">Capability Statement</p>
              <h1>{businessName}</h1>
              <p className="strapline">Microsoft 365 | SharePoint | Power Platform Delivery Support</p>
              <p className="introLine">
                UK-based senior delivery support for Microsoft Partners, IT providers and growing organisations
              </p>
            </div>
          </div>

          <address className="contactBlock" aria-label="Business contact details">
            <span><Icon name="web" />Website: [add website]</span>
            <span><Icon name="mail" />Email: [add email]</span>
            <span><Icon name="phone" />Phone: [add phone]</span>
            <span><Icon name="linkedin" />LinkedIn: [add LinkedIn]</span>
          </address>
        </header>

        <section className="summaryPanel" aria-label="Short summary">
          <h2>Senior Microsoft Delivery Support for Organisations That Need Reliable Project Capacity</h2>
          <p>
            SaitPoint Microsoft Solutions is a UK-based Microsoft 365, SharePoint and Power
            Platform delivery support team. We help Microsoft Partners, IT providers,
            consultancies, public-sector suppliers and growing organisations deliver practical
            Microsoft projects with confidence. Our delivery team includes senior consultants
            with 20+ years' experience, providing reliable project capacity without the overhead
            of permanent resource.
          </p>

          <div className="credibilityStrip" aria-label="Delivery credentials">
            <div>
              <Icon name="shield" />
              <span>
                <strong>20+ years</strong>
                <span>Senior consultant experience</span>
              </span>
            </div>
            <div>
              <Icon name="partner" />
              <span>
                <strong>Partner-ready</strong>
                <span>White-label and subcontract support</span>
              </span>
            </div>
            <div>
              <Icon name="build" />
              <span>
                <strong>Delivery-led</strong>
                <span>Build, test, document and hand over</span>
              </span>
            </div>
          </div>
        </section>

        <section className="sectionBlock" aria-labelledby="capabilities-heading">
          <div className="sectionHeading">
            <p className="eyebrow">Core Capabilities</p>
            <h2 id="capabilities-heading">Microsoft 365 and Power Platform Delivery Support</h2>
          </div>

          <div className="capabilityGrid">
            {coreCapabilities.map((capability) => (
              <article className="capabilityCard" key={capability.title}>
                <div className="cardTitle">
                  <span className="iconBadge"><Icon name={capability.icon} /></span>
                  <h3>{capability.title}</h3>
                </div>
                <ul>
                  {capability.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="twoColumn">
          <article className="sectionBlock compact" aria-labelledby="subcontract-heading">
            <p className="eyebrow">Subcontracting Support</p>
            <h2 id="subcontract-heading">White-Label and Subcontract Delivery Support</h2>
            <p>
              We work as a white-label or subcontract delivery partner for organisations that
              need additional Microsoft delivery capacity. This includes overflow delivery,
              fixed-scope delivery, project support, testing, documentation, training, handover
              and post-go-live support.
            </p>
            <p>
              We understand the importance of protecting the partner's client relationship. Our
              role is to support quietly in the background, communicate clearly and help deliver
              secure, usable and maintainable Microsoft solutions.
            </p>
          </article>

          <article className="sectionBlock compact" aria-labelledby="why-heading">
            <p className="eyebrow">Why Work With Us</p>
            <h2 id="why-heading">Experienced, Practical and Flexible</h2>
            <ul className="tickList">
              {reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="sectionBlock" aria-labelledby="projects-heading">
          <div className="sectionHeading">
            <p className="eyebrow">Ideal Project Types</p>
            <h2 id="projects-heading">Where We Can Add Delivery Capacity</h2>
          </div>
          <ul className="projectGrid">
            {projectTypes.map((project) => (
              <li key={project}>{project}</li>
            ))}
          </ul>
        </section>

        <section className="sectionBlock" aria-labelledby="approach-heading">
          <div className="sectionHeading">
            <p className="eyebrow">Delivery Approach</p>
            <h2 id="approach-heading">Discover &rarr; Plan &rarr; Build &rarr; Test &rarr; Handover</h2>
          </div>

          <div className="stepGrid">
            {deliverySteps.map(([step, icon, description], index) => (
              <article className="stepCard" key={step}>
                <div className="stepTop">
                  <span className="stepNumber">{String(index + 1).padStart(2, "0")}</span>
                  <span className="iconBadge"><Icon name={icon} /></span>
                </div>
                <h3>{step}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="sectionBlock rateSection" aria-labelledby="engagements-heading">
          <div className="sectionHeading">
            <p className="eyebrow">Commercial Engagements</p>
            <h2 id="engagements-heading">Indicative Engagement Examples</h2>
          </div>

          <p className="commercialIntro">
            SaitPoint Microsoft Solutions is positioned as a senior Microsoft delivery partner,
            not a low-cost freelance resource. Our work is priced to reflect the experience,
            reliability and delivery quality required for Microsoft 365, SharePoint and Power
            Platform projects.
          </p>

          <div className="rateGrid">
            {engagements.map(([service, price]) => (
              <div className="rateItem" key={service}>
                <span>{service}</span>
                <strong>{price}</strong>
              </div>
            ))}
          </div>
          <p className="note">
            All engagements are scoped before pricing is confirmed. Final costs depend on
            requirements, technical complexity, data volume, integrations, delivery timelines
            and the level of post-go-live support required.
          </p>
        </section>

        <section className="finalCta" aria-label="Final call to action">
          <h2>Need senior Microsoft 365 or Power Platform delivery capacity?</h2>
          <p>Let's discuss how SaitPoint Microsoft Solutions can support your next project.</p>
        </section>
      </section>
    </main>
  );
}

export default App;
