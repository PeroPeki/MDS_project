/* All content of Sprint Quest in one place. */

export const STORAGE_KEY = 'sprintquest-progress-v1';
export const QUIZ_XP_BY_ATTEMPT = [10, 5]; // Third and later attempts earn 0 XP.

// Pages reachable from the top navigation (label shown in the nav bar)
export const NAV = { home: 'Home', missions: 'Missions', dashboard: 'Dashboard', poker: 'Planning Poker', bot: 'Agile Bot' };

// Every page that exists, with its browser tab title
export const PAGES = {
  home: 'Home',
  missions: 'Learning Missions',
  lesson1: 'Mission 1: What is gamification?',
  lesson2: 'Mission 2: Gamified practices',
  quiz: 'Mission 3: Quiz',
  risks: 'Mission 4: When gamification backfires',
  dashboard: 'Dashboard',
  poker: 'Planning Poker',
  bot: 'Agile Bot',
  sources: 'Sources & references',
};
export const MISSION_PAGES = ['lesson1', 'lesson2', 'quiz', 'risks'];

/* Roles (US-03). `id` is what gets saved in progress, so keep it stable.
   `route` is the recommended mission order (MISSIONS `page` values); any
   mission left out is appended at the end, so nothing ever disappears.
   `why` is the one line shown next to the route. */
export const ROLES = [
  {
    id: 'Developer',
    icon: 'code',
    text: 'Practice collaboration, estimation and daily Scrum habits.',
    route: ['lesson1', 'lesson2', 'quiz', 'risks'],
    why: 'Build the basics, then practise the sprint habits you use every day before testing yourself.',
  },
  {
    id: 'Scrum Master',
    icon: 'users',
    text: 'Explore facilitation, team motivation and risks of gamification.',
    route: ['lesson1', 'risks', 'lesson2', 'quiz'],
    why: 'As a facilitator you should know where gamification backfires before you bring practices to the team.',
  },
];

// Practice cards for Mission 2 (US-08): `how` and `sources` are shown when a card is opened
export const PRACTICES = [
  {
    title: 'Planning Poker',
    tag: 'Sprint Planning',
    text: 'Estimate stories with cards to discuss effort and uncertainty.',
    how: 'Planning Poker is a collaborative estimation technique in which team members independently choose an estimate for a user story and reveal their cards simultaneously. If estimates differ, participants discuss their reasoning and work toward a shared understanding. This approach encourages participation and reduces the influence of dominant team members.',
    sources: [
      { text: 'Grenning, J. W. (2002). Planning Poker or How to Avoid Analysis Paralysis While Release Planning.', url: 'https://wingman-sw.com/papers/PlanningPoker-v1.1.pdf' },
    ],
  },
  {
    title: 'Speed Boat retro',
    tag: 'Retrospective',
    text: 'Invite everyone to identify what moves the team forward and what holds it back.',
    how: "Speed Boat is a visual activity adapted for Sprint Retrospectives, where the boat represents the team's progress and anchors represent obstacles slowing it down. Team members identify and discuss these obstacles to understand what prevents them from moving forward. The activity helps the team reflect on challenges and identify opportunities for improvement.",
    sources: [
      { text: 'Hohmann, L. (2006). Innovation Games: Creating Breakthrough Products Through Collaborative Play. Addison-Wesley.', url: 'https://www.informit.com/store/innovation-games-creating-breakthrough-products-through-9780321437297' },
    ],
  },
  {
    title: 'Burndown as a level bar',
    tag: 'Sprint tracking',
    text: 'Visualize remaining work as a game-style progress bar.',
    how: 'A Sprint burndown chart tracks the amount of work remaining throughout a Sprint, helping teams monitor progress toward their Sprint Goal. Sprint Quest adapts this concept into a game-style level bar to make progress easier to visualize. Unlike a traditional burndown chart, which tracks remaining work, the level bar can represent completed work.',
    sources: [
      { text: 'Atlassian. What is the Sprint Burndown Report?', url: 'https://support.atlassian.com/jira-software-cloud/docs/what-is-the-sprint-burndown-report/' },
    ],
  },
  {
    title: 'Team badges',
    tag: 'Definition of Done',
    text: 'Celebrate shared milestones rather than rewarding individuals only.',
    how: 'Team Badges are an optional gamification technique used to recognize collective achievements, such as completing a Sprint Goal or reaching a shared milestone. Badges are commonly used in gamified systems as visual representations of achievements. In Sprint Quest, teams can earn badges when they meet predefined objectives, which may encourage collaboration and recognition of shared accomplishments. Team Badges are not an official Scrum practice.',
    sources: [
      { text: 'Deterding, S., Dixon, D., Khaled, R., & Nacke, L. (2011). From Game Design Elements to Gamefulness: Defining Gamification. Proceedings of the 15th International Academic MindTrek Conference, 9-15.', url: 'https://doi.org/10.1145/2181037.2181040' },
      { text: 'Schwaber, K., & Sutherland, J. (2020). The Scrum Guide: The Definitive Guide to Scrum.', url: 'https://scrumguides.org/scrum-guide.html' },
    ],
  },
];

// Fixed mapping for Sprint 1 / Task 1 saves. Do not change when reordering the bank.
export const LEGACY_QUESTION_IDS = Object.freeze({
  0: 'gamification-basics',
  1: 'planning-poker',
  2: 'competition-risk',
});

// Answers keep their canonical indices as identifiers; only their display order is shuffled.
// Scrum / Agile content: https://scrumguides.org/scrum-guide.html and https://agilemanifesto.org/
export const QUESTIONS = [
  {
    id: LEGACY_QUESTION_IDS[0],
    q: 'What does gamification mean?',
    a: ['Building a video game for the team', 'Using game design elements in non-game contexts', 'Playing games during sprint breaks'],
    correct: 1,
    why: 'Gamification applies game-design elements to activities that are not games.',
    source: 'deterding-2011',
    hints: [
      'Gamification is not about building a full game. It borrows game elements, like points or badges, for activities that are not games.',
      null,
      'Playing games during breaks is a team activity, not gamification. Gamification adds game elements to the work itself.',
    ],
  },
  {
    id: LEGACY_QUESTION_IDS[1],
    q: 'Which activity is useful for estimating Scrum user stories?',
    a: ['Planning Poker', 'A personal leaderboard', 'Randomly assigning points'],
    correct: 0,
    why: 'Planning Poker uses estimation cards and discussion to compare effort and uncertainty.',
    source: 'grenning-2002',
    hints: [
      null,
      'A personal leaderboard ranks people. It does not help the team compare the effort of a story.',
      'Random points tell the team nothing about effort or uncertainty. Estimates should come from team discussion.',
    ],
  },
  {
    id: LEGACY_QUESTION_IDS[2],
    q: 'What is a potential risk of gamification?',
    a: ['Better visibility of progress', 'Unhealthy competition between teammates', 'More opportunities for feedback'],
    correct: 1,
    why: 'Individual competition can distract from Scrum’s emphasis on teamwork.',
    source: 'hanus-fox-2015',
    hints: [
      'Visible progress is usually a benefit of gamification, not a risk.',
      null,
      'More chances for feedback are a benefit. The risk lies in how rewards and comparisons affect people.',
    ],
  },
  {
    id: 'scrum-fundamentals',
    q: 'How does Scrum help a team learn and adapt?',
    a: ['By fixing every requirement before work begins', 'By relying on one final review at the end of the project', 'By making work transparent, inspecting results and adapting regularly'],
    correct: 2,
    why: 'Scrum uses transparency, inspection and adaptation so teams can make decisions based on what they observe.',
    source: 'scrum-guide-2020',
    hints: [
      'Scrum expects requirements to change. Fixing everything up front leaves no room to adapt.',
      'One final review comes too late to change course. Scrum inspects work in every Sprint.',
      null,
    ],
  },
  {
    id: 'sprint-planning',
    q: 'What should the Scrum Team establish during Sprint Planning?',
    a: ['A Sprint Goal, selected work and a plan for delivering it', 'A ranking of individual team members', 'A fixed plan for every future Sprint'],
    correct: 0,
    why: 'Sprint Planning explores why the Sprint is valuable, what can be done and how the selected work will be delivered.',
    source: 'scrum-guide-2020',
    hints: [
      null,
      'Sprint Planning is about the work, not about ranking people. Scrum focuses on the team as a whole.',
      'Sprint Planning covers only the upcoming Sprint. Future Sprints are planned when they start.',
    ],
  },
  {
    id: 'agile-values',
    q: 'A customer learns that a requirement needs to change. Which response best reflects Agile values?',
    a: ['Reject the feedback because a plan already exists', 'Discuss the feedback and adapt the plan to improve value', 'Accept the change without discussing its impact', 'Stop planning altogether'],
    correct: 1,
    why: 'Agile values responding to change while still recognizing the value of planning. Collaboration helps the team understand the impact.',
    source: 'schwaber-2004',
    hints: [
      'Agile values responding to change over following a plan, so rejecting useful feedback goes against it.',
      null,
      'Accepting a change without discussing it ignores its impact. Agile adapts through collaboration, not blind acceptance.',
      'Agile still values planning. Plans are adapted, not abandoned.',
    ],
  },
  {
    id: 'sprint-retrospective',
    q: 'What is the main purpose of a Sprint Retrospective?',
    a: ['Assign blame for work that was not finished', 'Demonstrate the product to customers', 'Inspect how the team worked and identify improvements'],
    correct: 2,
    why: 'The Retrospective helps the Scrum Team improve quality and effectiveness by inspecting its interactions, processes and tools.',
    source: 'scrum-guide-2020',
    hints: [
      'The Retrospective is about improving how the team works, not about blaming anyone.',
      'Showing the product to stakeholders happens in the Sprint Review, not the Retrospective.',
      null,
    ],
  },
  {
    id: 'product-owner',
    q: 'Which accountability belongs to the Product Owner?',
    a: ['Maximizing product value and ensuring effective Product Backlog management', 'Assigning every daily task to a developer', 'Deciding how developers implement each feature'],
    correct: 0,
    why: 'The Product Owner is accountable for product value and effective Product Backlog management, including ordering its items.',
    source: 'scrum-guide-2020',
    hints: [
      null,
      'Developers organise their own daily work. The Product Owner does not assign tasks.',
      'Developers decide how to build the work. The Product Owner decides what is most valuable.',
    ],
  },
  {
    id: 'scrum-master',
    q: 'How does a Scrum Master support the Scrum Team?',
    a: ['By acting as the boss who assigns all work', 'By coaching Scrum practices and helping remove impediments', 'By taking over the Product Owner’s backlog decisions'],
    correct: 1,
    why: 'The Scrum Master helps establish Scrum and improves team effectiveness through coaching, support and removal of impediments.',
    source: 'scrum-guide-2020',
    hints: [
      'The Scrum Master is not a manager who assigns work. The team organises itself.',
      null,
      'Backlog decisions belong to the Product Owner. The Scrum Master supports, not replaces, them.',
    ],
  },
  {
    id: 'team-collaboration',
    q: 'A teammate is blocked on work needed for the Sprint Goal. What best supports collaboration?',
    a: ['Keep useful knowledge private to protect your ranking', 'Ignore the problem because your own tasks are finished', 'Wait until the end of the Sprint to mention it', 'Share knowledge and work together to remove the blocker'],
    correct: 3,
    why: 'Supporting teammates and sharing knowledge helps the team work toward its shared Sprint Goal rather than individual scores.',
    source: 'scrum-guide-2020',
    hints: [
      'Hiding knowledge to protect a ranking harms the team. The Sprint Goal is shared by everyone.',
      'The Sprint Goal belongs to the whole team, so a blocked teammate is everyone’s problem.',
      'Waiting until the end of the Sprint wastes time. Problems should be raised and solved early.',
      null,
    ],
  },
];

export const MISSIONS = [
  { title: 'What is gamification?', short: 'What is gamification?', desc: 'Learn what gamification means and its core elements.', page: 'lesson1', xp: 10 },
  { title: 'Gamified practices in a sprint', short: 'Sprint practices', desc: 'Explore Planning Poker, retrospectives, sprint tracking and team badges.', page: 'lesson2', xp: 20 },
  { title: 'Quiz: Test your knowledge', short: 'Quiz', desc: `Answer ${QUESTIONS.length} multiple-choice questions.`, page: 'quiz', xp: QUESTIONS.length * QUIZ_XP_BY_ATTEMPT[0] },
  { title: 'When gamification backfires', short: 'When it backfires', desc: 'Discover potential risks and how to avoid them.', page: 'risks', xp: 10 },
];

export const BADGES = [
  { name: 'First Step', text: 'Read about gamification.', icon: 'flag' },
  { name: 'Explorer', text: 'Explore all four practice cards.', icon: 'compass' },
  { name: 'Quiz Master', text: 'Answer all quiz questions correctly.', icon: 'cap' },
  { name: 'Critical Thinker', text: 'Read the risks section.', icon: 'bulb' },
];

export const ESTIMATES = [1, 2, 3, 5, 8, 13, 21, '?'];

export const MAX_XP = 10 + 10 + PRACTICES.length * 5 + QUESTIONS.length * QUIZ_XP_BY_ATTEMPT[0];

/* Educational prompts to copy into the official BOTSchool widget. */
export const BOT_SUGGESTIONS = [
  'What is Scrum?',
  'How can I gamify a sprint?',
  'What are the risks of gamification?',
  'Explain Planning Poker',
];
