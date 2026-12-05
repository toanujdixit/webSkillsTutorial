import Link from "next/link";
import { Button } from "@/components/ui/button";

const navigation = [
  {
    id: "home",
    label: "Home",
    icon: "home",
    items: [
      { id: "overview", label: "Overview", icon: "grid" },
      { id: "activity", label: "Activity", icon: "activity" },
      { id: "calendar", label: "Calendar", icon: "calendar" },
    ],
  },
  {
    id: "learning",
    label: "Learning",
    icon: "book",
    items: [
      { id: "courses", label: "All courses", icon: "book" },
      { id: "lessons", label: "Lessons", icon: "layers" },
      { id: "assignments", label: "Assignments", icon: "check" },
    ],
  },
  {
    id: "people",
    label: "People",
    icon: "users",
    items: [
      { id: "students", label: "Students", icon: "users" },
      { id: "instructors", label: "Instructors", icon: "user" },
      { id: "groups", label: "Groups", icon: "folder" },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    icon: "chart",
    items: [
      { id: "analytics", label: "Analytics", icon: "chart" },
      { id: "progress", label: "Progress", icon: "activity" },
      { id: "certificates", label: "Certificates", icon: "award" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: "settings",
    items: [
      { id: "workspace", label: "Workspace", icon: "settings" },
      { id: "integrations", label: "Integrations", icon: "link" },
      { id: "billing", label: "Billing", icon: "credit" },
    ],
  },
] as const;

type SectionId = (typeof navigation)[number]["id"];
type PageId = (typeof navigation)[number]["items"][number]["id"];

function dashboardHref(section: SectionId, page: PageId) {
  const params = new URLSearchParams({ section, page });
  return `/?${params.toString()}`;
}

type IconName =
  | "home"
  | "grid"
  | "activity"
  | "calendar"
  | "book"
  | "layers"
  | "check"
  | "users"
  | "user"
  | "folder"
  | "chart"
  | "award"
  | "settings"
  | "link"
  | "credit"
  | "search"
  | "bell"
  | "chevron"
  | "plus"
  | "arrow"
  | "clock"
  | "more"
  | "sparkle"
  | "external";

function Icon({
  name,
  size = 18,
}: {
  name: IconName;
  size?: number;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h7" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    check: <><path d="m5 12 4 4L19 6" /><path d="M20 12v7H4V5h11" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    folder: <><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>,
    chart: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /></>,
    award: <><circle cx="12" cy="8" r="6" /><path d="m8.2 13-1.1 8 4.9-3 4.9 3-1.1-8" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.2 1.4-2.4 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.4 2.4-1.4 1.2a7 7 0 0 1 0 1.9Z" /></>,
    link: <><path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7" /></>,
    credit: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h3" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z" /></>,
    external: <><path d="M14 3h7v7M10 14 21 3" /><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const pageDescriptions: Record<PageId, string> = {
  overview: "Here’s what’s happening across your learning space today.",
  activity: "A live pulse of the latest updates from your learning space.",
  calendar: "Keep track of classes, deadlines, and important moments.",
  courses: "Create, organize, and share learning experiences.",
  lessons: "Build engaging lessons your learners will remember.",
  assignments: "Review submissions and keep learners moving forward.",
  students: "Get to know your learners and follow their progress.",
  instructors: "Manage the people who make great learning happen.",
  groups: "Bring learners together by cohort, team, or shared goals.",
  analytics: "Understand what’s working and where learners need support.",
  progress: "See how learners are moving through their learning paths.",
  certificates: "Celebrate the milestones your learners have achieved.",
  workspace: "Make this learning space feel like your own.",
  integrations: "Connect the tools your team already uses.",
  billing: "Manage your plan, invoices, and payment details.",
};

const tableRows = [
  { title: "Designing for the real world", type: "Course", detail: "Updated 12 min ago", status: "In progress", tone: "purple" },
  { title: "The art of giving feedback", type: "Lesson", detail: "Updated 1 hour ago", status: "Published", tone: "green" },
  { title: "Foundations of product thinking", type: "Course", detail: "Updated yesterday", status: "Draft", tone: "amber" },
  { title: "Creative confidence workshop", type: "Assignment", detail: "Updated yesterday", status: "Published", tone: "blue" },
];

function DashboardOverview() {
  return (
    <>
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow"><Icon name="sparkle" size={14} /> SAMPLE DATA · DASHBOARD PREVIEW</span>
          <h1>Good morning, Alex <span className="wave">✦</span></h1>
          <p>Ready to make today a great day for learning?</p>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="art-book"><Icon name="book" size={34} /></div>
          <div className="art-star star-one">✦</div>
          <div className="art-star star-two">✳</div>
        </div>
      </section>

      <section className="metric-grid" aria-label="Learning space summary">
        <article className="metric-card">
          <div className="metric-top"><span className="metric-icon lavender"><Icon name="users" /></span><span className="trend">↗ 12.8%</span></div>
          <p className="metric-label">Active learners</p><div className="metric-value">2,846</div><p className="metric-note">vs. last month</p>
          <div className="mini-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="metric-card">
          <div className="metric-top"><span className="metric-icon peach"><Icon name="book" /></span><span className="trend">↗ 4.3%</span></div>
          <p className="metric-label">Courses completed</p><div className="metric-value">1,209</div><p className="metric-note">vs. last month</p>
          <div className="mini-bars peach-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="metric-card">
          <div className="metric-top"><span className="metric-icon mint"><Icon name="activity" /></span><span className="trend">↗ 8.2%</span></div>
          <p className="metric-label">Learning hours</p><div className="metric-value">8,420<span className="metric-unit">h</span></div><p className="metric-note">vs. last month</p>
          <div className="mini-bars mint-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="metric-card">
          <div className="metric-top"><span className="metric-icon yellow"><Icon name="award" /></span><span className="trend">↗ 2.1%</span></div>
          <p className="metric-label">Completion rate</p><div className="metric-value">76.4<span className="metric-unit">%</span></div><p className="metric-note">vs. last month</p>
          <div className="mini-bars yellow-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel activity-panel">
          <div className="panel-heading">
            <div><h3>Learning activity</h3><p>Learner engagement over time</p></div>
            <button className="select-button" type="button" disabled title="Date filtering is not available yet">This week <span className="down-caret">⌄</span></button>
          </div>
          <div className="chart-summary"><strong>1,284</strong><span>activities this week</span><span className="chart-change">↗ 18.6%</span></div>
          <div className="chart" role="img" aria-label="Weekly learning activity chart. Activity rises through the week and peaks on Friday.">
            <div className="chart-y-labels"><span>400</span><span>300</span><span>200</span><span>100</span><span>0</span></div>
            <div className="chart-area">
              <div className="chart-grid-lines"><i /><i /><i /><i /><i /></div>
              <svg className="chart-svg" viewBox="0 0 700 190" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8b78ed" stopOpacity=".2" /><stop offset="100%" stopColor="#8b78ed" stopOpacity="0" /></linearGradient></defs>
                <path d="M0 142 C38 132 48 110 86 118 S135 140 175 105 S225 89 260 111 S310 125 348 79 S402 72 435 90 S480 110 520 54 S565 48 610 64 S655 42 700 25 L700 190 L0 190 Z" fill="url(#chartFill)" />
                <path d="M0 142 C38 132 48 110 86 118 S135 140 175 105 S225 89 260 111 S310 125 348 79 S402 72 435 90 S480 110 520 54 S565 48 610 64 S655 42 700 25" fill="none" stroke="#8471e8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                <circle cx="520" cy="54" r="5" fill="#fff" stroke="#8471e8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="chart-x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          </div>
        </article>

        <article className="panel tasks-panel">
          <div className="panel-heading"><div><h3>Your focus</h3><p>A little progress goes a long way</p></div><button className="icon-button" aria-label="More focus options" title="More options are not available yet" type="button" disabled><Icon name="more" /></button></div>
          <div className="focus-progress"><div className="progress-ring"><span>2<span>/4</span></span></div><div><strong>You’re halfway there</strong><p>Two things left on your list today.</p></div></div>
          <ul className="focus-list">
            <li><span className="task-check done" aria-hidden="true"><Icon name="check" size={13} /></span><span className="task-done"><span className="sr-only">Completed: </span>Review new enrollments</span><span className="task-time">9:00</span></li>
            <li><span className="task-check done" aria-hidden="true"><Icon name="check" size={13} /></span><span className="task-done"><span className="sr-only">Completed: </span>Publish course update</span><span className="task-time">10:30</span></li>
            <li><span className="task-check" /><span>Check in with Maya</span><span className="task-time">2:00</span></li>
            <li><span className="task-check" /><span>Plan next week’s cohort</span><span className="task-time">4:30</span></li>
          </ul>
          <button type="button" className="text-button" disabled title="Task management is not available yet">View all tasks <Icon name="arrow" size={15} /></button>
        </article>
      </section>

      <section className="panel courses-panel">
        <div className="panel-heading courses-heading">
          <div><h3>Recently updated</h3><p>Pick up right where you left off</p></div>
          <button type="button" className="text-button" disabled title="Course management is not available yet">View all <Icon name="arrow" size={15} /></button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>NAME</th><th>TYPE</th><th>LAST UPDATED</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
            <tbody>{tableRows.map((row) => (
              <tr key={row.title}>
                <td><span className={`course-thumbnail ${row.tone}`}><Icon name={row.type === "Course" ? "book" : row.type === "Lesson" ? "layers" : "check"} size={17} /></span><strong>{row.title}</strong></td>
                <td>{row.type}</td><td>{row.detail}</td><td><span className={`status-pill ${row.status.toLowerCase().replace(" ", "-")}`}>{row.status}</span></td>
                <td><button className="icon-button row-more" type="button" aria-label={`More options for ${row.title}`} title="More options are not available yet" disabled><Icon name="more" size={17} /></button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function SectionContent({ section, page }: { section: SectionId; page: PageId }) {
  const selected = navigation.find((item) => item.id === section);
  const pageItem = selected?.items.find((item) => item.id === page);
  const title = pageItem?.label ?? "Overview";
  const [first, second, third] = section === "people"
    ? ["2,846", "18", "12"]
    : section === "insights"
      ? ["76.4%", "1,209", "8,420h"]
      : section === "settings"
        ? ["4", "Connected", "Active"]
        : ["24", "1,209", "86%"];
  const stats = section === "settings"
    ? [["Team members", first], ["Integrations", second], ["Workspace", third]]
    : [["Total " + (section === "people" ? "members" : "items"), first], ["Active this month", second], ["Engagement", third]];

  if (page === "overview") return <DashboardOverview />;

  return (
    <>
      <section className="section-intro">
        <div>
          <span className="eyebrow section-eyebrow">SAMPLE DATA / {selected?.label.toUpperCase()} / {title.toUpperCase()}</span>
          <h1>{title}</h1>
          <p>{pageDescriptions[page]}</p>
        </div>
        <Button className="primary-button" type="button" disabled title="Creating items is not available yet"><Icon name="plus" size={17} /> {section === "people" ? "Invite people" : section === "settings" ? "Save changes" : "Create new"}</Button>
      </section>
      <section className="metric-grid secondary-metrics">
        {stats.map(([label, value], index) => (
          <article className="metric-card simple-metric" key={label}>
            <div className="metric-top"><span className={`metric-icon ${["lavender", "peach", "mint"][index]}`}><Icon name={index === 0 ? "grid" : index === 1 ? "activity" : "award"} /></span><span className="trend">↗ 8.2%</span></div>
            <p className="metric-label">{label}</p><div className="metric-value">{value}</div><p className="metric-note">Compared to last month</p>
          </article>
        ))}
      </section>
      <section className="panel courses-panel section-table">
        <div className="panel-heading courses-heading">
          <div><h3>{section === "people" ? "Recently active" : section === "insights" ? "Learner highlights" : section === "settings" ? "Workspace details" : "Your " + title.toLowerCase()}</h3><p>A quick look at what needs your attention</p></div>
          <button type="button" className="select-button" disabled title="Date filtering is not available yet">Last 30 days <span className="down-caret">⌄</span></button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>NAME</th><th>TYPE</th><th>LAST UPDATED</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
            <tbody>{tableRows.map((row, index) => (
              <tr key={row.title}>
                <td><span className={`course-thumbnail ${row.tone}`}><Icon name={section === "people" ? "user" : section === "insights" ? "chart" : "book"} size={17} /></span><strong>{section === "people" ? ["Maya Chen", "Jordan Lee", "Sam Rivera", "Taylor Kim"][index] : section === "insights" ? ["Designing for the real world", "The art of giving feedback", "Foundations of product thinking", "Creative confidence workshop"][index] : row.title}</strong></td>
                <td>{section === "people" ? ["Learner", "Instructor", "Learner", "Learner"][index] : row.type}</td><td>{row.detail}</td><td><span className={`status-pill ${row.status.toLowerCase().replace(" ", "-")}`}>{row.status}</span></td>
                <td><button className="icon-button row-more" type="button" aria-label={`More options for ${row.title}`} title="More options are not available yet" disabled><Icon name="more" size={17} /></button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}

type DashboardProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Dashboard({ searchParams }: DashboardProps) {
  const params = await searchParams;
  const requestedSection = params.section;
  const selectedSection = navigation.find((item) => item.id === requestedSection) ?? navigation[0];
  const requestedPage = params.page;
  const currentPage = selectedSection.items.find((item) => item.id === requestedPage) ?? selectedSection.items[0];
  const activeSection = selectedSection.id;
  const activePage = currentPage.id;

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="adschool home">
          <span className="brand-mark"><span /><span /><span /><span /></span>
          <span>adschool</span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              href={dashboardHref(item.id, item.items[0].id)}
              key={item.id}
              className={`primary-nav-item ${activeSection === item.id ? "is-active" : ""}`}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              <Icon name={item.icon} size={17} /><span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="topbar-actions">
          <button className="top-icon-button search-button" aria-label="Search" title="Search is not available yet" type="button" disabled><Icon name="search" /></button>
          <button className="top-icon-button notification-button" aria-label="Notifications" title="Notifications are not available yet" type="button" disabled><Icon name="bell" /></button>
          <div className="topbar-divider" />
          <button type="button" className="profile-button" aria-label="Open Alex Morgan profile" title="Profile settings are not available yet" disabled>
            <span className="avatar">AM</span><span className="profile-name">Alex Morgan</span><Icon name="chevron" size={14} />
          </button>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="workspace-switcher" aria-label="Northstar Academy workspace">
            <span className="workspace-logo">N</span>
            <span className="workspace-name"><strong>Northstar Academy</strong><small>Learning space</small></span>
          </div>
          <div className="sidebar-label">{selectedSection.label}</div>
          <nav className="secondary-nav" aria-label={`${selectedSection.label} navigation`}>
            {selectedSection.items.map((item) => (
              <Link
                href={dashboardHref(selectedSection.id, item.id)}
                key={item.id}
                className={`secondary-nav-item ${activePage === item.id ? "is-active" : ""}`}
                aria-current={activePage === item.id ? "page" : undefined}
              >
                <Icon name={item.icon} size={17} /><span>{item.label}</span>
                {item.id === "assignments" && <span className="nav-count">4</span>}
                {item.id === "activity" && <span className="nav-dot" />}
              </Link>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="help-card">
              <span className="help-icon"><Icon name="sparkle" size={16} /></span>
              <strong>Need a hand?</strong>
              <p>Our team is always happy to help.</p>
              <Link href="/tutorials">Visit learning guide <Icon name="arrow" size={13} /></Link>
            </div>
            <button type="button" className="sidebar-profile" title="Profile settings are not available yet" disabled>
              <span className="avatar">AM</span><span><strong>Alex Morgan</strong><small>Workspace admin</small></span><Icon name="more" size={17} />
            </button>
          </div>
        </aside>

        <main className="main-content">
          <div className="breadcrumb"><span>{selectedSection.label}</span><Icon name="chevron" size={13} /><strong>{currentPage.label}</strong></div>
          <SectionContent section={activeSection} page={activePage} />
          <footer className="page-footer"><span>Made for curious minds.</span><span>Sample content for preview</span></footer>
        </main>
      </div>
    </div>
  );
}
