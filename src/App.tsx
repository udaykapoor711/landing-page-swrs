import { useState, type CSSProperties } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Agreement01Icon,
  ArrowRight01Icon,
  Attachment01Icon,
  Briefcase01Icon,
  Calendar03Icon,
  CheckListIcon,
  ContractsIcon,
  HardHatIcon,
  House01Icon,
  Invoice01Icon,
  Mic01Icon,
  Mortarboard01Icon,
  Search01Icon,
  ShieldUserIcon,
  SparklesIcon,
  Task01Icon,
  TaskDone01Icon,
  UserGroupIcon,
  UserMultiple02Icon,
  Wallet01Icon,
} from '@hugeicons/core-free-icons'
import SplitText from './component/SplitText'
import BlurText from './component/BlurText'
import ShinyText from './component/ShinyText'
import TextType from './component/TextType'
import RotatingText from './component/RotatingText'
import ScrollReveal from './component/ScrollReveal'
import ScrollVelocity from './component/ScrollVelocity'
import AnimatedContent from './component/AnimatedContent'
import AnimatedList, { type AnimatedListEntry } from './component/AnimatedList'
import SpotlightCard from './component/SpotlightCard'
import MagicBento, { type MagicBentoItem } from './component/MagicBento'
import Stepper, { Step } from './component/Stepper'
import CardSwap, { Card } from './component/CardSwap'
import DotGrid from './component/DotGrid'
import Magnet from './component/Magnet'
import ClickSpark from './component/ClickSpark'
import logo from './assets/logo.png'
import './App.css'

const APP_URL = import.meta.env.VITE_APP_URL ?? ''
const REGISTER_URL = `${APP_URL}/register`
const YEAR = new Date().getFullYear()

const icon = (glyph: typeof SparklesIcon, size = 20) => <HugeiconsIcon icon={glyph} size={size} strokeWidth={1.8} />

const navLinks = [
  { href: '#workflow', label: 'How it works' },
  { href: '#capabilities', label: 'Features' },
  { href: '#lms', label: 'Training' },
  { href: '#copilot', label: 'Roof Copilot' },
  { href: '#faq', label: 'FAQ' },
]

const lifecycle: AnimatedListEntry[] = [
  { icon: icon(UserGroupIcon, 18), title: 'Lead', description: 'Retail or insurance lead captured', meta: '01' },
  { icon: icon(Calendar03Icon, 18), title: 'Appointment & inspection', description: 'Visit booked on the team calendar', meta: '02' },
  { icon: icon(ContractsIcon, 18), title: 'Proposal', description: 'Sent for homeowner review and signature', meta: '03' },
  { icon: icon(HardHatIcon, 18), title: 'Scheduled job', description: 'Crew, tasks, checklists and work orders', meta: '04' },
  { icon: icon(Invoice01Icon, 18), title: 'Invoice & follow-through', description: 'Payment schedule and warranty', meta: '05' },
]

const marquee = ['Leads', 'Inspections', 'Proposals', 'Work orders', 'Checklists', 'Change orders', 'Invoices', 'Training']

const problems = [
  { title: 'Leads live in spreadsheets', body: 'Customer details, notes and follow-ups end up scattered across files and inboxes.' },
  { title: 'Estimates sit in another tool', body: 'Proposals are built away from the lead, so context gets retyped or lost.' },
  { title: 'Schedules drift from the office', body: 'Calendars, crews and checklists fall out of sync between the office and the field.' },
  { title: 'Customers chase you for updates', body: 'Homeowners and subcontractors can’t see what happens next.' },
]

const capabilities: MagicBentoItem[] = [
  {
    label: 'CRM',
    icon: icon(UserGroupIcon),
    title: 'Customer pipeline',
    description: 'Retail and insurance leads, customer records, lead tasks and project tracking in one place.',
    colSpan: 2,
  },
  {
    label: 'Estimates',
    icon: icon(ContractsIcon),
    title: 'Proposals & quotes',
    description: 'Proposals, insurance-scope quote details, purchase orders, work orders and digital-signature requests.',
  },
  {
    label: 'Field work',
    icon: icon(Calendar03Icon),
    title: 'Scheduling & jobs',
    description: 'Calendars for appointments, jobs, tasks and inspections, with checklists and change orders.',
  },
  {
    label: 'Portals',
    icon: icon(House01Icon),
    title: 'Customer views',
    description: 'Homeowners review proposals, change orders, schedules, invoices and warranties without a CRM login.',
  },
  {
    label: 'Workforce',
    icon: icon(UserMultiple02Icon),
    title: 'Team & subcontractors',
    description: 'Employee and subcontractor profiles, invitations and a dedicated subcontractor experience.',
  },
  {
    label: 'Finance',
    icon: icon(Wallet01Icon),
    title: 'Invoices & billing',
    description: 'Invoices, vendor bills, commissions and payment schedules alongside the job.',
    colSpan: 2,
  },
]

const lmsPoints = [
  { title: 'Build courses', body: 'Trainers create and manage course content under Resources.' },
  { title: 'Set assessments', body: 'Configure assessments so trainees can check what they’ve learned.' },
  { title: 'Practice with mock calls', body: 'Set up mock-call activities for customer and sales conversations.' },
  { title: 'Give trainees their own dashboard', body: 'Trainees open assigned courses and assessments from a dedicated learning dashboard.' },
]

const copilotDemos: { prompt: string; results: AnimatedListEntry[] }[] = [
  {
    prompt: 'Find the lead for 42 Maple Street',
    results: [
      { icon: icon(UserGroupIcon, 18), title: 'Lead · 42 Maple Street', description: 'Insurance lead · inspection not yet booked', meta: 'Lead' },
      { icon: icon(Task01Icon, 18), title: 'Follow-up call', description: 'Open lead task assigned to you', meta: 'Task' },
    ],
  },
  {
    prompt: 'Schedule an inspection visit for Thursday',
    results: [
      { icon: icon(Calendar03Icon, 18), title: 'Inspection · Thursday 10:00 AM', description: 'Prepared appointment for 42 Maple Street', meta: 'Needs confirmation' },
    ],
  },
  {
    prompt: 'Draft a proposal for this customer',
    results: [
      { icon: icon(ContractsIcon, 18), title: 'Draft proposal', description: 'Started from your roof replacement template', meta: 'Needs confirmation' },
    ],
  },
  {
    prompt: 'Which invoices are still unpaid?',
    results: [
      { icon: icon(Invoice01Icon, 18), title: 'Invoice · 18 Oak Avenue', description: 'Past due', meta: 'Invoice' },
      { icon: icon(Invoice01Icon, 18), title: 'Invoice · 7 Birch Lane', description: 'Due this week', meta: 'Invoice' },
      { icon: icon(Invoice01Icon, 18), title: 'Invoice · 42 Maple Street', description: 'Deposit due', meta: 'Invoice' },
    ],
  },
]

const copilotPoints = [
  { glyph: Search01Icon, title: 'Works from the page you’re on', body: 'Uses the current record as context. Turn page context off any time.' },
  { glyph: CheckListIcon, title: 'Answers as records', body: 'Results come back as cards for leads, jobs, appointments, proposals and invoices.' },
  { glyph: Agreement01Icon, title: 'You review prepared actions', body: 'Actions that need confirmation wait for you to approve, cancel or edit them.' },
  { glyph: Mic01Icon, title: 'Type or dictate', body: 'Dictated text lands in the composer so you can check it first.' },
  { glyph: Attachment01Icon, title: 'Attach files', body: 'Add up to five files to a request.' },
]

const roles = [
  { glyph: Briefcase01Icon, title: 'Owners & office', body: 'See the pipeline, active projects, staff and finances in one place. Manage roles, templates and your plan.' },
  { glyph: HardHatIcon, title: 'Field teams', body: 'Open assigned jobs, schedules, inspections, tasks and project details from the staff dashboard.' },
  { glyph: UserMultiple02Icon, title: 'Subcontractors', body: 'Use a separate login to see assigned jobs and work orders, update a profile and check notices.' },
  { glyph: House01Icon, title: 'Homeowners & clients', body: 'Review proposals and change orders, follow the job schedule, and find invoices and warranties.' },
  { glyph: Mortarboard01Icon, title: 'Trainers & trainees', body: 'Create courses and assessments, or work through assigned learning from the trainee dashboard.' },
]

const trustPoints = [
  { glyph: ShieldUserIcon, title: 'Role-based access', body: 'Roles and permissions decide which modules and pages each person sees.' },
  { glyph: Agreement01Icon, title: 'Human review for AI actions', body: 'Prepared actions that need confirmation wait for an explicit approve or cancel.' },
  { glyph: UserMultiple02Icon, title: 'Separate partner and client access', body: 'Subcontractors and homeowners get their own experiences, not your internal CRM.' },
]

const faqs = [
  {
    q: 'Is RoofX only for roofing contractors?',
    a: 'RoofX is built around roofing workflows: retail and insurance leads, inspections, proposals, jobs and homeowner follow-through. Related contractor trades may also fit.',
  },
  {
    q: 'Does RoofX replace our website, accounting platform or phone system?',
    a: 'RoofX is a CRM and field operations platform, not a website builder. It covers invoices, vendor bills, commissions and payment schedules for your jobs.',
  },
  {
    q: 'What can Roof Copilot actually do?',
    a: 'Roof Copilot helps you find records, look up CRM information and prepare common work such as scheduling a visit, drafting a proposal or checking invoices. Actions that need confirmation are shown to you to approve, cancel or edit first.',
  },
  {
    q: 'Can homeowners and subcontractors use RoofX without a full staff account?',
    a: 'Yes. Homeowners get customer-facing views for proposals, change orders, schedules, invoices and warranties. Subcontractors have their own login for jobs, work orders, notices and their profile.',
  },
  {
    q: 'What is the built-in LMS?',
    a: 'A separate learning workspace inside RoofX. Trainers manage courses, assessments and mock-call activities, and trainees work through them from their own dashboard. Availability depends on how your organization is set up.',
  },
  {
    q: 'How is pricing and seat billing handled?',
    a: 'You choose a plan during sign-up, with monthly or yearly billing and the number of seats you need. Current plans, and trials where available, are shown at checkout. You can change plans and add seats later from Plan & Billing.',
  },
  {
    q: 'What does onboarding look like?',
    a: 'Register your organization, verify your email, choose a plan, then complete the organization and team onboarding steps before you land on your dashboard.',
  },
]

function App() {
  const [demo, setDemo] = useState(0)

  return (
    <div className="page">
      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Statewide Roofing Specialist – RoofX home">
            <img src={logo} alt="Statewide Roofing Specialist" />
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              {navLinks.map(link => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </nav>
          <a className="btn btn-primary btn-sm" href={REGISTER_URL}>Get started</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <DotGrid className="hero-grid" dotSize={4} gap={22} baseColor="#1F3E71" activeColor="#F37021" proximity={130} opacity={0.35} />
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">
                <ShinyText text="RoofX · CRM & field operations for roofing contractors" color="#1F3E71" shineColor="#F37021" speed={3} />
              </p>
              <SplitText
                text="Run roofing jobs from first lead to final invoice."
                tag="h1"
                className="hero-title"
                trigger="load"
                splitType="words"
                delay={60}
                duration={0.8}
                textAlign="left"
              />
              <div className="hero-rotator">
                <span>One CRM for your</span>
                <RotatingText
                  texts={['leads', 'inspections', 'proposals', 'crews', 'invoices', 'training']}
                  mainClassName="rotator-pill"
                  rotationInterval={2200}
                  staggerDuration={0.02}
                />
              </div>
              <p className="hero-lead">
                Your team, your customers and your field work, connected. Stop switching between spreadsheets,
                calendars and estimating tools.
              </p>
              <div className="hero-actions">
                <ClickSpark sparkColor={['#F37021', '#FFFFFF']} className="spark-inline">
                  <Magnet magnetStrength={4} padding={40}>
                    <a className="btn btn-primary" href={REGISTER_URL}>
                      Create your account {icon(ArrowRight01Icon, 18)}
                    </a>
                  </Magnet>
                </ClickSpark>
                <a className="btn btn-ghost" href="#workflow">See how it works</a>
              </div>
            </div>

            <AnimatedContent className="hero-visual" trigger="mount" distance={60} delay={0.3} duration={0.9}>
              <SpotlightCard className="pipeline-card" theme="light" spotlightColor="#F37021" intensity={0.6}>
                <div className="pipeline-head">
                  <span className="pipeline-dot" />
                  <span>Job lifecycle</span>
                  <small>Hover a stage</small>
                </div>
                <AnimatedList
                  items={lifecycle}
                  theme="light"
                  accentColor="#F37021"
                  selectOnHover
                  showGradients={false}
                  frame={false}
                  animateOnce={false}
                  width="100%"
                  maxHeight={420}
                />
              </SpotlightCard>
            </AnimatedContent>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <ScrollVelocity
            texts={[marquee.join('  ·  ') + '  ·  ']}
            velocity={40}
            fontSize="clamp(28px, 4vw, 52px)"
            fontWeight={800}
            color="#00235A"
            outlineAlternate
          />
        </div>

        <section className="section" aria-label="The problem">
          <div className="container">
            <p className="kicker">The problem</p>
            <ScrollReveal containerClassName="problem-reveal" textClassName="problem-reveal-text" baseOpacity={0.12} enableBlur blurStrength={4}>
              Leads in spreadsheets. Estimates in another tool. Schedules on a whiteboard. Customers chasing you for
              updates. Every handoff is a chance to lose the job.
            </ScrollReveal>
            <AnimatedContent className="grid grid-4" stagger={0.1} distance={40} once={false}>
              {problems.map(item => (
                <article key={item.title} className="problem">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </section>

        <section id="workflow" className="section section-tint" aria-labelledby="workflow-title">
          <div className="container workflow-layout">
            <AnimatedContent className="section-head" once={false} distance={40}>
              <p className="kicker">How it works</p>
              <h2 id="workflow-title">One record, from first call to final invoice.</h2>
              <p>
                Click through a job the way your team runs it. Every stage stays attached to the same customer, so
                the office, the field and the homeowner work from the same information.
              </p>
              <p className="demo-note">Example data for illustration.</p>
            </AnimatedContent>
            <AnimatedContent once={false} distance={60} direction="horizontal">
              <Stepper
                theme="light"
                accentColor="#F37021"
                width="100%"
                radius={18}
                nextButtonText="Next stage"
                completeButtonText="Finish job"
                completedContent={
                  <div className="mock mock-done">
                    <span className="mock-icon">{icon(TaskDone01Icon, 26)}</span>
                    <h3>Job complete, all in one record.</h3>
                    <p>Lead, inspection, proposal, job and invoice, connected from start to finish.</p>
                    <a className="btn btn-primary btn-sm" href={REGISTER_URL}>Create your account</a>
                  </div>
                }
              >
                <Step title="Lead">
                  <div className="mock">
                    <div className="mock-row"><span className="mock-icon">{icon(UserGroupIcon)}</span><div><strong>Jordan Ellis</strong><small>42 Maple Street</small></div><span className="tag tag-orange">Insurance lead</span></div>
                    <ul className="mock-list">
                      <li><span>Source</span><b>Referral</b></li>
                      <li><span>Next task</span><b>Book inspection</b></li>
                      <li><span>Owner</span><b>Sales rep</b></li>
                    </ul>
                  </div>
                </Step>
                <Step title="Inspection">
                  <div className="mock">
                    <div className="mock-row"><span className="mock-icon">{icon(Calendar03Icon)}</span><div><strong>Roof inspection</strong><small>Thursday · 10:00 AM</small></div><span className="tag">Scheduled</span></div>
                    <div className="mock-calendar">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                        <span key={day} className={day === 'Thu' ? 'is-active' : ''}>{day}</span>
                      ))}
                    </div>
                    <ul className="mock-checks">
                      <li className="done">Photos of all slopes</li>
                      <li className="done">Measure roof</li>
                      <li>Note damage for the scope</li>
                    </ul>
                  </div>
                </Step>
                <Step title="Proposal">
                  <div className="mock">
                    <div className="mock-row"><span className="mock-icon">{icon(ContractsIcon)}</span><div><strong>Roof replacement proposal</strong><small>From your template</small></div><span className="tag tag-orange">Signature requested</span></div>
                    <ul className="mock-list">
                      <li><span>Tear-off & disposal</span><b>Included</b></li>
                      <li><span>Underlayment & shingles</span><b>Included</b></li>
                      <li><span>Customer preview</span><b>Shared</b></li>
                    </ul>
                  </div>
                </Step>
                <Step title="Job">
                  <div className="mock">
                    <div className="mock-row"><span className="mock-icon">{icon(HardHatIcon)}</span><div><strong>Install crew</strong><small>Job schedule · 2 days</small></div><span className="tag">In progress</span></div>
                    <ul className="mock-checks">
                      <li className="done">Work order issued</li>
                      <li className="done">Materials on site</li>
                      <li>Final walkthrough checklist</li>
                    </ul>
                  </div>
                </Step>
                <Step title="Invoice">
                  <div className="mock">
                    <div className="mock-row"><span className="mock-icon">{icon(Invoice01Icon)}</span><div><strong>Invoice</strong><small>Payment schedule attached</small></div><span className="tag tag-orange">Sent</span></div>
                    <ul className="mock-list">
                      <li><span>Deposit</span><b>Paid</b></li>
                      <li><span>Completion</span><b>Due</b></li>
                      <li><span>Warranty</span><b>Shared with homeowner</b></li>
                    </ul>
                  </div>
                </Step>
              </Stepper>
            </AnimatedContent>
          </div>
        </section>

        <section id="capabilities" className="section" aria-labelledby="capabilities-title">
          <div className="container">
            <AnimatedContent className="section-head" once={false} distance={40}>
              <p className="kicker">Core capabilities</p>
              <h2 id="capabilities-title">Everything a roofing job needs, in one workspace.</h2>
              <p>Move your cursor across the cards.</p>
            </AnimatedContent>
            <MagicBento
              className="bento"
              items={capabilities}
              columns={4}
              rowHeight={230}
              gap={16}
              radius={16}
              theme="dark"
              glowColor="#F37021"
              textAutoHide={false}
              enableStars={false}
              enableTilt={false}
              style={{ '--mb-surface': 'linear-gradient(180deg, #1F3E71 0%, #00235A 100%)' } as CSSProperties}
            />
          </div>
        </section>

        <section id="lms" className="section section-tint" aria-labelledby="lms-title">
          <div className="container lms">
            <AnimatedContent once={false} distance={40}>
              <p className="kicker">{icon(Mortarboard01Icon, 16)} Built-in LMS</p>
              <h2 id="lms-title">Train your team in the same place you run the work.</h2>
              <p className="lms-lead">
                RoofX includes a separate learning workspace next to the CRM, so onboarding and skills training live
                alongside the jobs your team runs every day.
              </p>
              <AnimatedContent className="lms-points" stagger={0.08} distance={24} once={false}>
                {lmsPoints.map((point, index) => (
                  <div key={point.title} className="lms-point">
                    <span className="lms-index">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.body}</p>
                    </div>
                  </div>
                ))}
              </AnimatedContent>
              <p className="demo-note">Learning access depends on how your organization is set up.</p>
            </AnimatedContent>
            <div className="lms-stage">
              <CardSwap width={440} height={300} cardDistance={50} verticalDistance={60} delay={3500} pauseOnHover draggable theme="light">
                <Card className="lms-card">
                  <span className="lms-card-label">Course builder</span>
                  <h3>Roof inspection basics</h3>
                  <ol className="lms-modules">
                    <li className="done">Working safely on the roof</li>
                    <li className="done">Documenting damage</li>
                    <li>Writing the inspection report</li>
                  </ol>
                </Card>
                <Card className="lms-card">
                  <span className="lms-card-label">Assessment</span>
                  <h3>Which items belong on an inspection checklist?</h3>
                  <ul className="lms-options">
                    <li className="is-picked">Photos of every slope</li>
                    <li>Crew lunch order</li>
                    <li className="is-picked">Flashing and vents</li>
                  </ul>
                </Card>
                <Card className="lms-card">
                  <span className="lms-card-label">Mock call</span>
                  <h3>Insurance claim follow-up</h3>
                  <p>Practice the conversation with a homeowner who’s waiting on their adjuster, then review it with your trainer.</p>
                  <span className="tag tag-orange">Practice activity</span>
                </Card>
                <Card className="lms-card">
                  <span className="lms-card-label">Trainee dashboard</span>
                  <h3>Your assigned learning</h3>
                  <ul className="lms-progress">
                    <li><span>Roof inspection basics</span><i style={{ '--p': '66%' } as CSSProperties} /></li>
                    <li><span>Proposal walkthroughs</span><i style={{ '--p': '30%' } as CSSProperties} /></li>
                    <li><span>Customer calls</span><i style={{ '--p': '10%' } as CSSProperties} /></li>
                  </ul>
                </Card>
              </CardSwap>
            </div>
          </div>
        </section>

        <section id="copilot" className="section section-dark" aria-labelledby="copilot-title">
          <div className="container copilot">
            <AnimatedContent once={false} distance={40}>
              <p className="kicker">{icon(SparklesIcon, 16)} Roof Copilot</p>
              <h2 id="copilot-title">Ask Roof Copilot to find records and move CRM work forward.</h2>
              <p className="copilot-lead">
                A built-in assistant that sits right inside your CRM. It helps your team find information and prepare
                routine work, and it leaves the decisions with you.
              </p>
              <AnimatedContent className="copilot-points" stagger={0.08} distance={24} once={false}>
                {copilotPoints.map(point => (
                  <div key={point.title} className="copilot-point">
                    <span className="copilot-icon">{icon(point.glyph, 18)}</span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.body}</p>
                    </div>
                  </div>
                ))}
              </AnimatedContent>
            </AnimatedContent>
            <AnimatedContent distance={60} direction="horizontal" once={false}>
              <SpotlightCard className="copilot-card" theme="dark" spotlightColor="#F37021">
                <div className="copilot-card-head">
                  {icon(SparklesIcon, 18)}
                  <span>Roof Copilot</span>
                  <small>Try a prompt</small>
                </div>
                <div className="copilot-prompts" role="group" aria-label="Example prompts">
                  {copilotDemos.map((item, index) => (
                    <button
                      key={item.prompt}
                      type="button"
                      className={`prompt-chip${index === demo ? ' is-active' : ''}`}
                      aria-pressed={index === demo}
                      onClick={() => setDemo(index)}
                    >
                      {item.prompt}
                    </button>
                  ))}
                </div>
                <div className="copilot-composer">
                  <TextType key={demo} text={copilotDemos[demo].prompt} typingSpeed={40} loop={false} cursorStyle="bar" cursorColor="#F37021" />
                </div>
                <AnimatedList
                  key={`results-${demo}`}
                  items={copilotDemos[demo].results}
                  theme="dark"
                  accentColor="#F37021"
                  showGradients={false}
                  frame={false}
                  width="100%"
                  maxHeight={260}
                  className="copilot-results"
                />
                {copilotDemos[demo].results.some(result => result.meta === 'Needs confirmation') && (
                  <div className="copilot-action-buttons">
                    <span className="chip chip-primary">Approve</span>
                    <span className="chip">Edit</span>
                    <span className="chip">Cancel</span>
                  </div>
                )}
                <p className="copilot-note">Example responses. Roof Copilot assists your team; it doesn’t replace their judgment.</p>
              </SpotlightCard>
            </AnimatedContent>
          </div>
        </section>

        <section id="roles" className="section" aria-labelledby="roles-title">
          <div className="container">
            <AnimatedContent className="section-head" once={false} distance={40}>
              <p className="kicker">Role-based experiences</p>
              <h2 id="roles-title">The right view for everyone on the job.</h2>
              <p>Each role gets its own workspace, so people only see what they need for their part.</p>
            </AnimatedContent>
            <AnimatedContent className="grid grid-5" stagger={0.08} distance={40} once={false}>
              {roles.map(role => (
                <SpotlightCard key={role.title} className="role-card" theme="light" spotlightColor="#00235A" intensity={0.4}>
                  <span className="role-icon">{icon(role.glyph, 22)}</span>
                  <h3>{role.title}</h3>
                  <p>{role.body}</p>
                </SpotlightCard>
              ))}
            </AnimatedContent>
          </div>
        </section>

        <section className="section section-tint" aria-labelledby="trust-title">
          <div className="container">
            <AnimatedContent className="section-head" once={false} distance={40}>
              <p className="kicker">Built-in control</p>
              <h2 id="trust-title">You decide who sees what.</h2>
            </AnimatedContent>
            <AnimatedContent className="grid grid-3" stagger={0.1} distance={40} once={false}>
              {trustPoints.map(point => (
                <SpotlightCard key={point.title} className="role-card" theme="light" spotlightColor="#F37021" intensity={0.4}>
                  <span className="role-icon">{icon(point.glyph, 22)}</span>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </SpotlightCard>
              ))}
            </AnimatedContent>
          </div>
        </section>

        <section id="plans" className="section" aria-labelledby="plans-title">
          <div className="container">
            <AnimatedContent className="plans" once={false} distance={40} scale={0.96}>
              <div>
                <p className="kicker">Plans</p>
                <h2 id="plans-title">Choose a plan and the number of seats you need.</h2>
                <p>
                  Choose monthly or yearly billing when you create your account, then add seats or change plans as your
                  team grows. Current plans, and trials where available, are shown at checkout.
                </p>
              </div>
              <a className="btn btn-primary" href={REGISTER_URL}>See plans at sign-up {icon(ArrowRight01Icon, 18)}</a>
            </AnimatedContent>
          </div>
        </section>

        <section id="faq" className="section section-tint" aria-labelledby="faq-title">
          <div className="container faq-wrap">
            <AnimatedContent className="section-head" once={false} distance={40}>
              <p className="kicker">FAQ</p>
              <h2 id="faq-title">Questions contractors ask.</h2>
            </AnimatedContent>
            <AnimatedContent className="faq" stagger={0.06} distance={24} once={false}>
              {faqs.map(item => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </AnimatedContent>
          </div>
        </section>

        <section className="cta" aria-label="Get started">
          <div className="container cta-inner">
            <BlurText
              text="Bring every roofing job into one place."
              className="cta-title"
              animateBy="words"
              direction="top"
              delay={90}
            />
            <p>Create your organization account and set up your team.</p>
            <ClickSpark sparkColor={['#F37021', '#FFFFFF']} className="spark-inline">
              <Magnet magnetStrength={4} padding={50}>
                <a className="btn btn-primary btn-lg" href={REGISTER_URL}>
                  Create your account {icon(ArrowRight01Icon, 18)}
                </a>
              </Magnet>
            </ClickSpark>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-logo"><img src={logo} alt="Statewide Roofing Specialist" /></span>
          <nav aria-label="Footer">
            <ul className="footer-links">
              <li><a href={REGISTER_URL}>Get started</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#" aria-disabled="true">Support</a></li>
              <li><a href="#" aria-disabled="true">Privacy</a></li>
              <li><a href="#" aria-disabled="true">Terms</a></li>
            </ul>
          </nav>
          <span className="footer-copy">© {YEAR} RoofX</span>
        </div>
      </footer>
    </div>
  )
}

export default App
