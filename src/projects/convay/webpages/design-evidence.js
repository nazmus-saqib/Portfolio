// Supplemental portfolio explanations. Reconstructed artifacts are identified in copy.
// Historical activity claims come from the supplied CV; interface observations
// come from Convay_Applicaiton.xdc. This is not a record of a production launch.
export const convayExpansion = {
  productDetails: {
    intro: 'Convay was Synesis IT’s in-house conferencing tool. The design archive shows how people could handle meetings, access, shared resources, and accounts. I grouped those tasks to explain what the prototype shows. The organization’s actual permission rules are outside this review.',
    areas: [
      { title: 'Meetings', body: 'Upcoming meetings, invitations, quick actions, host information, and room booking.' },
      { title: 'People and Access', body: 'Users, pending invitations, roles, permissions, teams, and organization information.' },
      { title: 'Shared Resources', body: 'Room information and history, plus assigned and available host and room licenses.' },
      { title: 'Account Administration', body: 'Subscriptions, add-ons, billing information, payment setup, and invoices.' },
    ],
  },
  needs: {
    intro: 'These reconstructed user stories come from tasks in the prototype. They describe what each person might need to do.',
    stories: [
      { role: 'Meeting Host', need: 'See Upcoming Meetings and the Next Available Meeting Action', soThat: 'I can move from planning into the meeting task', basis: 'Dashboard prototype interpretation' },
      { role: 'Organization Administrator', need: 'Understand a Person’s Status and Role', soThat: 'I can see whether they’re a member and check what they can access', basis: 'Users and Role Management artboards' },
      { role: 'Resource Administrator', need: 'Distinguish Available Resources From Assigned Resources', soThat: 'I can review room and license allocation', basis: 'Room and License Management artboards' },
    ],
  },
  requirements: [
    { need: 'Make Immediate Meeting Work Discoverable.', evidence: 'Dashboard: upcoming meetings, quick actions, and host controls.', response: 'Keep meeting information and primary actions together in the starting view.' },
    { need: 'Represent Differences in Responsibility.', evidence: 'Owner, administrator, user, and custom-role views.', response: 'Separate membership information from role and permission details.' },
    { need: 'Show Which Resources Are Available or Assigned.', evidence: 'Separate views for assigned, available, and all licenses, plus room history.', response: 'Name each list clearly so an admin can find the resources they need to review.' },
    { need: 'Support Administration Beyond the Meeting.', evidence: 'Organization, subscription, and billing artboards.', response: 'Group account work into dedicated areas rather than mixing it into meeting actions.' },
  ],
  research: {
    intro: 'I read the software requirements, wrote personas and user stories, and helped with competitive analysis, SWOT analysis, early prototypes, and testing. These findings come from reviewing the archived prototype.',
    methods: [
      { title: 'Requirements and User/Business Needs', body: 'I read the software requirements to understand what the product needed to do, then worked on personas and user stories.', status: 'Documented Activity' },
      { title: 'Competitive and SWOT Analysis', body: 'I looked at competing products. The comparison below revisits their design choices and what they meant for Convay.', status: 'Documented Activity; New Comparison Below' },
      { title: 'Early Design and User Testing', body: 'Worked on sitemaps, wireframes, sketches, paper prototypes, user testing, and selected interface designs.', status: 'Documented Activity; Results Not Reconstructed' },
    ],
    findings: [
      { title: 'One Product Contains Different Kinds of Work.', body: 'People joining meetings need to see the next action quickly. Admins need more detail to manage the organization.', evidence: 'Dashboard alongside Users, Roles, Rooms, and Billing views.' },
      { title: 'A State Is Part of the Requirement.', body: 'A resource list is easier to review when it shows what’s available and what’s already assigned.', evidence: 'Assigned, available, and all-license artboards.' },
      { title: 'People, Permissions, and Resources Are Connected Scopes.', body: 'Separate views for members, roles, teams, and licenses show how they relate to each other.', evidence: 'Role Members, Team Details, and license-assignment views.' },
    ],
  },
  challenges: [
    { title: 'A Meeting Tool With a Broad Administration Scope', detail: 'Fast meeting actions coexist with detailed organization and account tasks.', response: 'The prototype separates the meeting overview from dedicated management areas.' },
    { title: 'Different Responsibilities Within One Organization', detail: 'Each role needs different information about membership and access.', response: 'The prototype gives admins separate views to check roles, members, and permissions.' },
    { title: 'Resources Change State', detail: 'Rooms and licenses need more context than a name and quantity.', response: 'Availability, assignment, booking information, and history are represented separately.' },
  ],
  personas: [
    { role: 'Meeting Host', goal: 'Move efficiently between meeting planning and meeting actions.', context: 'A reconstructed role profile from the dashboard, not an interview participant.', needs: ['Upcoming meeting context', 'Clear meeting actions', 'Room information'], frictions: ['Administration competing with immediate meeting tasks'], basis: 'Prototype-derived role profile' },
    { role: 'People Administrator', goal: 'Understand membership, status, and responsibilities.', context: 'A reconstructed profile of the user and role-management work.', needs: ['User status', 'Role details', 'Member and team context'], frictions: ['Ambiguous access or unclear membership status'], basis: 'Prototype-derived role profile' },
    { role: 'Resource and Account Administrator', goal: 'Review allocation and the account supporting the service.', context: 'An explanatory grouping of resource and billing tasks, not a verified permission model.', needs: ['Assigned and available resources', 'Room history', 'Subscription and billing context'], frictions: ['Allocation information spread across unrelated views'], basis: 'Prototype-derived role profile' },
  ],
  competitive: {
    intro: 'I helped with competitive and SWOT analysis during the project. This later comparison looks at familiar Zoom, Microsoft Teams, and Google Meet design patterns to explain the choices we faced in Convay.',
    columns: ['Reference Pattern', 'Strength', 'Design Pressure', 'Implication for Convay'],
    rows: [
      { pattern: 'Meeting-First · Zoom Reference', strength: 'A recognizable pattern centered on joining, starting, and scheduling meetings.', tradeoff: 'Organization work still needs an understandable home alongside immediate meeting actions.', implication: 'Give immediate actions priority without hiding management navigation.' },
      { pattern: 'Workspace-First · Microsoft Teams Reference', strength: 'A recognizable pattern connecting meetings with people, teams, and ongoing collaboration.', tradeoff: 'A broad workspace can compete with the next meeting action.', implication: 'Use a concise dashboard and recognizable task groups.' },
      { pattern: 'Entry-First · Google Meet Reference', strength: 'A recognizable pattern centered on entering or starting a meeting from a simple entry point.', tradeoff: 'Broader organization and resource tasks still need a separate structure.', implication: 'Keep frequent meeting tasks easy to identify while giving administration its own space.' },
      { pattern: 'Administration-First Console', strength: 'Makes roles, allocation, and account status inspectable.', tradeoff: 'Dense management views can overwhelm meeting-focused tasks.', implication: 'Separate management areas and expose relevant state within each one.' },
    ],
    takeaways: [
      'Compare how easily people can find the task they came to do.',
      'Treat role and resource state as product requirements.',
      'Use a focused starting view with dedicated space for detailed administration.',
    ],
  },
  process: [
    { stage: 'Understand', activity: 'Interpret the SRS and user/business needs.', output: 'Requirements, personas, and user stories.', basis: 'Documented project activities' },
    { stage: 'Frame', activity: 'Look at competing products and decide which areas Convay needs to cover.', output: 'Competitive/SWOT work and sitemap.', basis: 'Documented activities; retrospective process map' },
    { stage: 'Explore', activity: 'Try early design ideas on paper.', output: 'Sketches, wireframes, and paper prototypes.', basis: 'Documented activities; new explanatory studies shown here' },
    { stage: 'Prototype', activity: 'Contribute selected interface designs within the team.', output: 'Selected website, Windows, and macOS application pages.', basis: 'Documented personal scope; shared prototype context' },
    { stage: 'Test and Review', activity: 'Contribute to user-testing work.', output: 'A reviewable design contribution.', basis: 'Testing documented; no invented findings or iteration history' },
  ],
  sketches: {
    intro: 'This reconstructed sketch shows one way the archived dashboard’s tasks could be arranged.',
    variant: 'meetings',
    annotations: [
      { title: 'Give Administration a Stable Home', body: 'Use recognizable groups for people, resources, and the account.' },
      { title: 'Start With the Immediate Task', body: 'Reserve a clear area for meeting actions.' },
      { title: 'Keep Upcoming Context Nearby', body: 'Let the meeting overview support the next action.' },
    ],
  },
  wireframe: {
    intro: 'This wireframe uses the shared prototype to show how the tasks are grouped and which ones come first.',
    variant: 'meetings',
    annotations: [
      { title: 'Navigation', body: 'Keep management links in the same place so people can find each area.' },
      { title: 'Overview', body: 'Show meeting information and quick actions first.' },
      { title: 'Detail', body: 'Give supporting meeting and resource details their own space.' },
    ],
  },
  sitemap: [
    { label: 'Meeting Work', children: [{ label: 'Dashboard' }, { label: 'Upcoming Meetings' }, { label: 'Meeting Actions' }] },
    { label: 'People and Access', children: [{ label: 'Users and Invitations' }, { label: 'Roles and Members' }, { label: 'Organization and Teams' }] },
    { label: 'Resources', children: [{ label: 'Rooms and History' }, { label: 'Host Licenses' }, { label: 'Room Licenses and Add-Ons' }] },
    { label: 'Account', children: [{ label: 'Profile' }, { label: 'Subscription' }, { label: 'Billing and Invoices' }] },
  ],
  inspiration: {
    intro: 'This board was put together for the portfolio to explain the ideas behind the design.',
    cards: [
      { title: 'A Clear Starting Point', principle: 'Prioritize the next task.', application: 'Bring meeting context and actions into the dashboard.' },
      { title: 'Visible Responsibility', principle: 'Distinguish people from permissions.', application: 'Give membership and role details their own reviewable views.' },
      { title: 'State Before Quantity', principle: 'Explain what can be used and what is already assigned.', application: 'Show resource availability, allocation, and history.' },
    ],
  },
};
