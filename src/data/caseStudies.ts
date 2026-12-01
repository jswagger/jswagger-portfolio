import type { CaseStudyDetail } from '../types/content'
import aiCardImage from '../assets/AICardImage.jpg'
import reportingHeroImage from '../assets/ReportingHeroImage.jpg'
import uiCardImage from '../assets/UICardImage.jpg'
import uiModernizationHeroImage from '../assets/UIModernizationHeroImage.jpg'
import legacyUIOutcomes from '../assets/LegacyUIOutcomes.svg'
import legacyUIOutcomesMobile from '../assets/LegacyUIOutcomesMobile.svg'
import legacyUITypeScriptShare from '../assets/LegacyUITypeScriptShare.svg'
import legacyUIFunctionalComponents from '../assets/LegacyUIFunctionalComponents.svg'
import enrollmentCardImage from '../assets/EnrollmentCardImage.jpg'
import enrollmentHeroImage from '../assets/EnrollmentHeroImage.jpg'
import enrollmentArchitectureDiagram from '../assets/EnrollmentArchitectureDiagram.png'
import enrollmentWorkflowDiagram from '../assets/EnrollmentWorkflowDiagram.webp'
import codeQualityCardImage from '../assets/CodeQualityCardImage.jpg'
import swagScanOverview from '../assets/SwagScanOverview.png'
import swagScanAgents from '../assets/SwagScanAgents.png'
import swagScanLiveView from '../assets/SwagScanLiveView.png'
import codeQualityHeroImage from '../assets/CodeQualityHeroImage.jpg'
import geospatialCardImage from '../assets/GeospatialCardImage.jpg'
import performanceOverhaulHeroImage from '../assets/PerformanceOverhaulHeroImage.jpg'
import apiRequestsDiagram from '../assets/ApiRequestsDiagram.png'
import summaryWorkflowDiagram from '../assets/SummaryWorkflowDiagram.png'
import summaryModal from '../assets/SummaryModal.png'
import summaryReportsView from '../assets/SummaryReportsView.png'
import testPoolDiagram from '../assets/TestPoolDiagram.png'
import { performanceOverhaulMetrics } from './performanceOverhaulMetrics'

export const caseStudies: CaseStudyDetail[] = [
  {
    title: 'Smarter Reporting',
    slug: 'ai-report-summarization',
    tagline: 'Integrating the power of AWS Bedrock',
    summary: 'Integrating the power of AWS Bedrock to turn complex reports into clear, useful summaries.',
    tags: ['AWS Bedrock', 'Python', 'React', 'Amazon S3'],
    image: aiCardImage,
    cardIcon: 'sparkles',
    cardSubtitle: '75% decrease token consumption',
    heroImage: reportingHeroImage,
    heroPhotoLocation: 'Cappadocia, Türkiye',
    heroPosition: 'center 55%',
    heroSubtitle: 'Applying AI to turn dense reports into clear, useful insights.',
    intro:
      'Analyzing data across multiple reports used to require users to manually compare findings and identify connections. I developed an AI-powered reporting feature that consolidates these insights into a single, accessible summary. By integrating AWS Bedrock with intelligent document preprocessing and systematic testing, I created a reliable solution that simplifies complex analysis and reduces AI token consumption by about 75%.',
    introImage: {
      src: summaryWorkflowDiagram,
      wide: true,
      fitMobile: true,
      alt: 'Workflow diagram: in the React UI, the user selects up to 20 reports of any mix of types. The Python backend fetches each PDF from S3 and detects its type from the filename. Text-only types send extracted text with no PDF, avoiding image tokens, while PDF types send the raw PDF plus table JSON and a color legend when found. Reports are batched at up to 5 reports and 100 images per batch. Up to 5 reports go in one call, streamed straight back; 6 to 20 reports use map-reduce, summarizing batches in parallel and then combining. The summary is rendered as markdown in a modal in the React UI.',
    },
    sections: [
      {
        heading: 'The Challenge',
        subtitle: 'There was no easy way to see across multiple reports.',
        paragraphs: [
          'Accessing insights across multiple reports was a cumbersome task for users. They had to manually compare different documents to spot trends and connections, which was time-consuming and inefficient.'
        ]
      },
      {
        heading: 'The Approach',
        subtitle: 'Building a test pool to make AI results dependable.',
        paragraphs: [
          "To tackle the variability in report formats, I implemented a thorough testing process to assess the performance of different report combinations. Utilizing Claude Code, I created Python scripts that processed these reports via AWS Bedrock. This enabled us to compare AI-generated summaries with direct analyses, helping to refine inputs and enhance consistency.",
        ],
        images: [
          {
            src: testPoolDiagram,
            alt: 'Diagram titled Building a test pool: a grid of 24 report tiles of varying layouts, with three highlighted in orange as problem cases to isolate, feeds a repeating loop. Run: send a specific report through Bedrock. Compare: check it against a direct analysis. Isolate: pull out the problem cases. Add context: guardrails per report type, color legends. The loop then repeats.',
            zoomable: true,
          },
        ]
      },
      {
        heading: 'The Strategy',
        subtitle: 'Cutting token use by 75% while keeping the insight.',
        paragraphs: [
          'I designed a streamlined React interface, allowing users to easily select multiple reports and view AI-generated summaries in a user-friendly format. On the backend, I crafted a Python class that pulls selected reports from Amazon S3, optimizing content for AI processing. A key achievement was reducing token consumption by about 75% through a dynamic preprocessing system that combined text extraction and image optimization, ensuring efficient and effective summaries.'
        ]
      },
      {
        heading: 'The Outcome',
        subtitle: 'Clear summaries in a single click.',
        paragraphs: [
          'Users can now generate consolidated summaries with just one click, significantly simplifying the process of identifying trends and key findings across reports. This approach not only enhances cross-report analysis but also maintains high token efficiency, ensuring more reliable AI-generated insights.'
        ],
        images: [
          {
            src: summaryModal,
            alt: 'The Summary modal for three selected reports, with an overview of corn yields across 12 fields, key highlights comparing North 80 and Creek Bottom, and a Worth a closer look note on Creek Bottom\'s later planting and lower yield.',
            caption: 'Illustrative summary with sample data.',
            narrow: true,
          },
          {
            src: summaryReportsView,
            alt: 'The Reports view: a list of six reports with Spring Planting Summary, Fertilizer Applications, and Yield by Field checked and a Summarize button below. A Yield by field map of 12 fields shows North 80 mostly green for higher yield and Creek Bottom mostly orange and red for lower yield. A Summary panel for the 3 selected reports gives an overview, key highlights, and a Worth a closer look note.',
            caption: 'Illustrative reports view with sample data.',
            narrow: true,
          },
        ]
      }
    ]
  },
  {
    title: 'Modernizing a Legacy UI',
    slug: 'ui-modernization',
    tagline: 'Lifting the codebase',
    summary: 'Lifting a legacy codebase with thoughtful React patterns and a more maintainable interface.',
    tags: ['React', 'TypeScript', 'Vite'],
    codeExamples: {
      title: 'Modernization in Practice',
      subtitle: 'Applying modern React patterns and stronger type safety to an evolving codebase.',
      examples: [
        {
          title: 'Formatting records',
          codeSnippets: [
            [
              'UNSAFE_componentWillReceiveProps(nextProps) {',
              '    if (nextProps.records) {',
              '        for (const item of nextProps.records) formatText(item);',
              '    }',
              '}',
            ].join('\n'),
            [
              'getFormattedRecords = memoizeFormattedRecords(formatDetailText);',
              'render() { ... records={this.getFormattedRecords(this.props.records)} ... }',
            ].join('\n'),
          ],
        },
        {
          title: 'Building select options',
          codeSnippets: [
            [
              'UNSAFE_componentWillReceiveProps(nextProps) {',
              '    this.initializePlantType(nextProps);',
              '    this.initializePlantLife(nextProps);',
              '    this.initializePlantStage(nextProps);',
              '    // ...plus 2 more, and the same shape repeated in 8 panels',
              '}',
              '',
              'initializePlantType = (nextProps) => {',
              '    if (nextProps[PICKLIST_PLANT_TYPE]) {          // bare truthiness',
              '        this.setState({',
              '            [PICKLIST_PLANT_TYPE]: prepareSelectableOptions(',
              '                nextProps[LIST_PLANT_TYPE],',
              '                { guid: LIST_GUID, label: VALUE, id: ID }',
              '            ),',
              '        });',
              '    }',
              '};',
              '// render: options={this.state[LIST_PLANT_TYPE]}',
            ].join('\n'),
            [
              'getPlantTypeOptions = memoizeSelectableOptions((options) =>',
              '    prepareSelectableOptions(options, { guid: LIST_GUID, label: VALUE, id: ID })',
              ');',
              '',
              '// render:',
              'options={this.getPlantTypeOptions(this.props[LIST_PLANT_TYPE])}',
            ].join('\n'),
          ],
        },
      ],
    },
    image: uiCardImage,
    cardIcon: 'layout',
    cardSubtitle: '350+ files converted to TypeScript',
    heroImage: uiModernizationHeroImage,
    heroPhotoLocation: 'Patagonia, Chile',
    heroPosition: 'center 55%',
    heroSubtitle: 'Bringing a legacy interface forward without disrupting the workflows behind it.',
    intro:
      'As an established enterprise application continued to grow and evolve, opportunities emerged to modernize its technical foundation and improve developer efficiency. As UI Focus Group Leader, I helped guide a three-year initiative focused on adopting modern React practices, strengthening type safety, and improving maintainability. Through steady, incremental improvements, we made the codebase faster and easier to work with while preserving the stability and functionality customers depend on.',
    introImage: {
      src: legacyUIOutcomes,
      mobileSrc: legacyUIOutcomesMobile,
      wide: true,
      compact: true,
      fitMobile: true,
      title: 'Modernization at a Glance',
      subtitle: 'Tracking progress in type safety, React modernization, and development tooling.',
      alt: 'Three years of results: React upgraded from 16 to 18; builds 60 to 80 percent faster after moving from Webpack to Vite; 478 TypeScript files added, now 64.5 percent of the codebase; 305 functional components added; over 140 UNSAFE functions trimmed; 1,092 any types removed, cutting them in half.',
    },
    sections: [
      {
        heading: 'The Challenge',
        subtitle: 'Legacy patterns were slowing development.',
        paragraphs: [
          "Our development was hindered by outdated dependencies and inconsistent coding practices within a well-established enterprise application. With over 2,000 instances of TypeScript's any type, we faced significant challenges in type safety, debugging, and maintenance. It was clear that modernization was essential, but we needed to achieve this without disrupting existing functionality or delaying new feature delivery."
        ]
      },
      {
        heading: 'The Approach',
        subtitle: 'Establishing a roadmap for incremental improvement.',
        paragraphs: [
          'As the UI Focus Group Leader, I spearheaded a long-term modernization initiative aimed at enhancing code quality and developer efficiency. We pinpointed key indicators of technical debt, such as TypeScript adoption rates, deprecated React functions, and legacy component patterns. By tracking these metrics, we established clear priorities and a transparent way to measure our progress.'
        ]
      },
      {
        heading: 'The Strategy',
        subtitle: 'Making modernization part of everyday development.',
        paragraphs: [
          'Instead of opting for a disruptive rewrite, we adopted an incremental approach that seamlessly integrated modernization into our ongoing feature development. Targeted refactoring was combined with improvements to legacy code encountered during regular work. Monthly UI Focus Group meetings allowed us to review our progress and tackle challenges, while annual presentations showcased our measurable advancements, maintaining team motivation. This approach turned modernization into a shared, ongoing responsibility.'
        ]
      },
      {
        heading: 'The Outcome',
        subtitle: 'Three years of measurable progress.',
        paragraphs: [
          'Over three years, our initiative led to significant improvements in the technical foundation of our application. Key milestones included:'
        ],
        bullets: [
          'Upgrading from React 16 to 18',
          'Transitioning from Webpack to Vite, resulting in 60-80% faster builds',
          'Expanding TypeScript adoption with over 350 additional files',
          'Shifting to modern component patterns, with a jump to 361 functional components',
          'More than doubling the use of React Hooks',
          'Removing 140+ instances of deprecated lifecycle methods'
        ],
        images: [
          {
            src: legacyUITypeScriptShare,
            alt: 'Stacked bars showing TypeScript rising from 49.3 percent of the codebase in 2024 to 57.3 percent in 2025 and 64.5 percent in 2026, with JavaScript making up the rest.',
            zoomable: true,
          },
          {
            src: legacyUIFunctionalComponents,
            alt: 'Two bars comparing 56 functional components three years ago with 361 today, a gain of 305.',
            zoomable: true,
          },
        ]
      },
      {
        heading: 'The Value',
        subtitle: 'A healthier codebase built for the future.',
        paragraphs: [
          'The result? A healthier, more maintainable codebase and a streamlined development process. Faster builds reduce overhead, better type safety helps catch errors early, and consistent React patterns make the code easier to manage. Importantly, we’ve established a sustainable approach to modernization—continuously reducing technical debt while delivering new features and ensuring stability in our enterprise platform.'
        ]
      }
    ]
  },
  {
    title: 'Swag Scan: AI Code Review Tool',
    slug: 'swag-scan',
    tagline: 'Improving logic quality before pull requests',
    summary: 'Swag Scan is an AI code review tool that hunts bugs, enforces quality, and checks security before pull requests are opened.',
    tags: ['Claude Code', 'Git', 'Automation'],
    image: codeQualityCardImage,
    cardIcon: 'shield-check',
    cardSubtitle: '18 bugs caught before review',
    heroImage: codeQualityHeroImage,
    heroPhotoLocation: 'Castle Combe, England',
    partnerLogo: 'github',
    heroPosition: 'center 50%',
    heroSubtitle: 'A pre-PR review tool that finds bugs, verifies security, and improves code quality.',
    intro: [
      'Swag Scan is an open-source, multi-agent code review tool built for Claude Code that examines changes before they become pull requests. Combining targeted scripts with specialized AI reviewers, it surfaces potential bugs, code quality issues, and security risks—helping developers move fast without overlooking what matters.',
      'It is currently in beta, and I’m testing it on real projects as it grows. Its Bug Hunter skill began as Regression Inspector, the internal version that now runs on every ticket I work on our enterprise platform. Across my last 10 tickets, spanning 7 repositories, Regression Inspector scanned 339 changed files, surfaced 73 suspicious findings, and flagged 22 probable bugs, roughly two per ticket. Eighteen of those were confirmed as real bugs and fixed before a pull request was opened.',
    ],
    introLink: { label: 'View Repository', href: 'https://github.com/jswagger/swag-scan' },
    stats: [
      { value: 18, suffix: '', emphasis: '', label: 'Bugs caught before review' },
      { value: 82, suffix: '%', emphasis: '', label: 'Of flagged bugs confirmed' },
      { value: 339, suffix: '', emphasis: '', label: 'Files scanned' },
      { value: 7, suffix: '', emphasis: '', label: 'Repositories' },
    ],
    statsCaption: 'Regression Inspector, last 10 tickets',
    introImage: {
      src: swagScanOverview,
      wide: true,
      fitMobile: true,
      alt: 'Swag Scan overview: your branch diff goes to three specialist agents, the Analyst, Inspector and Security Guard, each with a tool belt. Bug Hunter, Code Sweeper and Security Auditor are available now, and other tools are on the roadmap. Everything comes back as one short report. Behind the scenes, scripts scan the diff with no model tokens, a small model triages each lead, a stronger model verifies what survives, and the developer gets fixes applied and hard calls laid out.',
    },
    sections: [
      {
        heading: 'The Challenge',
        subtitle: 'More code. Less time to catch what goes wrong.',
        paragraphs: [
          'AI coding tools accelerate development, but faster implementation can make thorough review harder. Subtle bugs, overlooked edge cases, and security risks can slip through as changes accumulate. The challenge was to create a review process that keeps pace with AI-assisted development without adding unnecessary friction.'
        ]
      },
      {
        heading: 'The Approach',
        subtitle: 'A specialized team, working together.',
        paragraphs: [
          'Instead of relying on a single reviewer, Swag Scan assigns distinct responsibilities to specialized agents: the Analyst hunts for bugs, the Inspector sweeps for quality issues, and the Security Guard examines potential vulnerabilities. Each brings a focused perspective to the same code changes.'
        ],
        images: [
          {
            src: swagScanAgents,
            alt: 'Three agent cards. The Analyst, a thick-rimmed-glasses data person, asks: does it work, and did it break anything? The Inspector, an older worker in a hard hat, asks: was it built properly, with no loose ends? The Security Guard, in sunglasses and an earpiece, asks: is it safe to ship?',
            zoomable: true,
          },
        ]
      },
      {
        heading: 'The Strategy',
        subtitle: 'Scripts first. AI with intention.',
        paragraphs: [
          'A structured pipeline employs quick, consistent scans to identify and prioritize review leads before involving AI. Specialized agents examine pertinent findings, while limited permissions, targeted context, and controlled corrections ensure that the process remains focused, efficient, and transparent.'
        ]
      },
      {
        heading: 'The Outcome',
        subtitle: 'A review process built to keep pace.',
        paragraphs: [
          'Swag Scan brings review findings, agent activity, and progress into a cohesive workflow. Developers can follow the review as it unfolds, examine evidence and recommendations, and address potential issues before opening a pull request.'
        ],
        images: [
          {
            src: swagScanLiveView,
            alt: 'Swag Scan live view mock-up for a feature/checkout-retry branch with 12 files changed. A five-step progress bar is on step 2, Scripts scan, with 7 of 12 files checked and 00:31 elapsed. The Analyst, Inspector and Security Guard cards each show a working status and what they are doing. Below, a crew log lists each update, newest first.',
            caption: 'Illustrative live view with sample data.',
            zoomable: true,
          },
        ],
        imagesAfterParagraph: 0
      },
      {
        heading: 'The Value',
        subtitle: 'Confidence to move fast, without blindly trusting the code.',
        paragraphs: [
          'Swag Scan brings structure and depth to code review, combining automated analysis with specialized AI perspectives. By surfacing potential issues, relevant context, and actionable insights in one workflow, it helps developers make better-informed decisions and move forward with confidence.'
        ]
      }
    ]
  },
  {
    title: 'Customer Enrollment Workflow',
    slug: 'enterprise-enrollment-process',
    tagline: 'Managing Legal Customer Licensing',
    summary: 'Creating a clean, painless workflow for managing legal customer licensing and data enrollment.',
    tags: ['React', '.NET APIs', 'AWS Cognito', 'SQL Server'],
    image: enrollmentCardImage,
    cardIcon: 'user-check',
    cardSubtitle: '10,000+ customers enrolled',
    heroImage: enrollmentHeroImage,
    heroPhotoLocation: 'Grand Tetons, Wyoming',
    heroPosition: 'center 78%',
    heroSubtitle: 'Building a secure, end-to-end customer enrollment workflow that became a foundational part of the AI360 platform.',
    intro:
      'AI360, the mapping platform within the Agvance agribusiness software suite, previously lacked a formal process for managing customer enrollment and agreement acceptance of data sharing. As the primary engineer, I designed and implemented a multi-step workflow that introduced identity verification, agreement acceptance, and enrollment state into the existing platform, creating a foundation that downstream features could reliably depend on.',
    workflowVisual: {
      headline: 'A workflow, built to scale',
      steps: [
        { label: 'Enroll', systems: ['React'] },
        { label: 'Verify', systems: ['AWS Cognito', 'SMS Verification'] },
        { label: 'Review', systems: ['Email / API'] },
        { label: 'Approve', systems: ['Leadership Review'] },
        { label: 'Share', systems: ['SQL Server'] },
      ],
    },
    stats: [
      { value: 6, suffix: '+', emphasis: '', label: 'Years in production' },
      { value: 10000, suffix: '+', emphasis: '', label: 'Customers enrolled' },
      { value: 15, suffix: '+', emphasis: '', label: 'Dependant features' },
      { value: 5, suffix: '', emphasis: '', label: 'Repositories' },
    ],
    diagramImage: {
      src: enrollmentArchitectureDiagram,
      alt: 'Diagram of the enrollment platform connecting field devices, applicators, grain storage, mobile and desktop apps, and farm equipment through a central hub.',
    },
    sections: [
      {
        heading: 'The Challenge',
        subtitle: "A critical customer workflow didn't exist.",
        paragraphs: [
          'We needed a formal process for enrolling customers in data-sharing agreements—something that didn’t exist before. AI360 required a way to track enrollment status while guiding customers through authentication, verification, and agreement acceptance.'
        ]
      },
      {
        heading: 'The Approach',
        subtitle: 'Turning a business requirement into an end-to-end workflow.',
        paragraphs: [
          'As the primary engineer, I transformed these business needs into a robust, end-to-end workflow. I developed a React-based enrollment experience and built backend APIs to facilitate the transition from initial enrollment to verified agreement acceptance—integrating email-based enrollment, Amazon Cognito authentication, SMS verification, and more into a seamless experience.'
        ]
      },
      {
        heading: 'The Strategy',
        subtitle: 'Building for more than the initial workflow.',
        paragraphs: [
          "I established enrollment as an ongoing part of our application's business logic rather than a one-time event. This allowed us to track customer eligibility for multiple workflows that require enrollment, ensuring that our new capability enhanced the existing system."
        ],
        imagesAfterParagraph: 1,
        images: [
          {
            src: enrollmentWorkflowDiagram,
            alt: 'Swimlane diagram of the enrollment workflow: an administrator initiates enrollment in React, the customer receives an email invitation, the system verifies identity with Cognito and SMS, presents the agreement in React, the customer accepts via a .NET API, and the system records enrollment state in SQL Server, which 15+ downstream features read.'
          }
        ]
      },
      {
        heading: 'The Outcome',
        subtitle: '10,000+ customers enrolled',
        paragraphs: [
          'Over the past six years, more than 10,000 customers have successfully enrolled in the process, which now ties into over 15 downstream features across the platform. Each enrollment typically involves 8 API calls, along with an email and SMS message.'
        ]
      },
      {
        heading: 'The Value',
        subtitle: 'A lasting capability, not just another feature.',
        paragraphs: [
          'This project created a formal, trackable enrollment process where none existed, enabling effective data sharing under agreement. Ultimately, it established a durable enrollment state that supports numerous product capabilities—turning a critical business need into foundational infrastructure.'
        ]
      }
    ]
  },
  {
    title: 'Performance Overhaul',
    slug: 'farm-editing-performance-overhaul',
    tagline: 'Cutting load times by 75% and eliminating race conditions',
    summary: 'Overhauling event editing performance by taming IOT messaging, cutting load times by ~75%, and eliminating status race conditions.',
    tags: ['React', 'IOT Messaging', 'Performance'],
    image: geospatialCardImage,
    cardIcon: 'bolt',
    cardSubtitle: '95% fewer API calls',
    heroImage: performanceOverhaulHeroImage,
    heroPhotoLocation: 'BLM Land, Utah',
    heroPosition: 'center 55%',
    heroSubtitle: 'Identifying and eliminating performance bottlenecks across a demanding editing workflow.',
    intro:
      'Editing farm events had become a frustrating experience, with long load times, excessive API requests, and conflicting real-time updates affecting application responsiveness and reliability. By identifying performance bottlenecks and improving how the application processed requests and status updates, I reduced load times by approximately 75%, significantly decreased unnecessary operations, and delivered a faster, more dependable user experience.',
    introImage: {
      src: apiRequestsDiagram,
      wide: true,
      fitMobile: true,
      alt: 'Dot diagram comparing API requests for the same 100-event batch: the original version made 167 requests, shown as 167 dots, and the new version makes 8, shown as 8 dots. That is about 21 times fewer, 159 fewer requests per batch, a reduction of roughly 95%.',
    },
    sections: [
      {
        heading: 'The Challenge',
        subtitle: "Slow performance. Unreliable updates.",
        paragraphs: [
          "Editing large batches of farm events had become increasingly inefficient. Loading 100 events took over 90 seconds, while excessive API requests and unnecessary UI actions added processing overhead.",
          "Competing real-time messaging streams also caused inconsistent event statuses, occasionally displaying outdated or duplicate information. Together, these issues slowed everyday workflows and made the application less responsive and reliable for users."
        ]
      },
      {
        heading: 'The Approach',
        subtitle: "Measure first. Optimize with purpose.",
        paragraphs: [
          "I began by profiling a batch of 100 events to establish measurable baselines for load times, UI actions, and API requests.",
          "Using those findings, I traced the application's messaging and state-management workflows to identify redundant operations, unnecessary network requests, and competing updates. This provided a clear path toward targeted improvements without introducing unnecessary complexity."
        ]
      },
      {
        heading: 'The Strategy',
        subtitle: "Reduce overhead. Restore consistency.",
        paragraphs: [
          "I eliminated redundant Event Summary API requests and refined how the application processed its two real-time messaging streams: Event Changed and Event Status Changed.",
          "To prevent conflicting updates, I introduced logic that consolidates duplicate messages and prioritizes the most recent event status. This ensures outdated processing states cannot overwrite newer information displayed in the UI.",
          "I also optimized how Event Information panels close after saving, allowing the interface to respond immediately while relying on existing real-time messaging to reflect updated statuses rather than waiting for additional confirmation requests.",
          "Together, these changes reduced unnecessary processing, improved state consistency, and made the application noticeably more responsive."
        ]
      },
      {
        heading: 'The Outcome',
        subtitle: "Measurable improvements across the board.",
        paragraphs: [
          "Re-profiling the same batch of 100 events confirmed substantial improvements across every measured metric. Load times dropped from 95 seconds to just 24 seconds, while UI actions and API requests decreased dramatically.",
          "These improvements translated directly into faster interactions, reduced processing overhead, and a more responsive experience for users working with large batches of events."
        ],
        metrics: performanceOverhaulMetrics
      },
      {
        heading: 'The Value',
        subtitle: "Faster workflows. A more reliable experience.",
        paragraphs: [
          "Beyond faster load times, the improvements made everyday interactions more responsive and predictable. CPU usage, which previously reached sustained 100% utilization during heavy messaging activity, was substantially reduced, allowing the application to process incoming updates without the same performance bottlenecks.",
          "For users, the difference was immediate: less waiting, more consistent status information, and a smoother experience when editing large batches of events."
        ]
      }
    ]
  }
]
