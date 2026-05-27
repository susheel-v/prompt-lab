export const scenarios = [
  {
    id: 'research',
    emoji: '🔬',
    title: 'Research paper questions',
    starterPrompt: 'Help me come up with research questions for my paper.',
    description:
      "You're starting a research paper and want AI to help you develop strong, focused research questions.",
    contextHints: [
      'What subject area and specific topic?',
      'Are you arguing something, comparing things, or exploring an open question?',
      'Who is the audience and how long is the paper?',
      'What do you already know about this topic?',
    ],
    questionPool: [
      {
        dimension: 'context',
        text: 'What specific topic or field is this paper in? The more you say, the more targeted the questions will be.',
      },
      {
        dimension: 'context',
        text: 'What do you already know about this topic? What questions do you personally find most interesting?',
      },
      {
        dimension: 'specificity',
        text: 'Are you arguing a position, comparing two things, or exploring an open question? That changes what a good research question looks like.',
      },
      {
        dimension: 'output',
        text: "What would you actually do with the research questions — narrow them down yourself, or do you want a shortlist to pick from?",
      },
      {
        dimension: 'output',
        text: 'How many research questions do you need? What is the length and scope of this paper?',
      },
      {
        dimension: 'constraints',
        text: 'Are there constraints — specific sources you must use, a lens (historical, economic, ethical), or things you want to avoid?',
      },
      {
        dimension: 'constraints',
        text: "Who's your audience — a professor, a peer, a general reader? That affects the depth and terminology.",
      },
    ],
    keywords: {
      context: ['topic', 'subject', 'field', 'studying', 'interested in', 'course', 'class', 'semester', 'professor', 'background', 'know about', 'familiar', 'working on', 'exploring', 'about'],
      specificity: ['specifically', 'particular', 'focus on', 'angle', 'argue', 'compare', 'analyze', 'examine', 'aspect of', 'question about'],
      output: ['questions', 'list', 'narrow', 'shortlist', 'thesis', 'framework', 'how many', 'examples', 'draft', 'ideas'],
      constraints: ['length', 'pages', 'words', 'sources', 'deadline', 'avoid', 'must include', 'lens', 'audience', 'professor', 'formal', 'academic', 'citation'],
    },
  },
  {
    id: 'email',
    emoji: '📧',
    title: 'Email reply agent',
    starterPrompt: 'Help me set up an AI agent that replies to my emails.',
    description:
      "You want to build an AI assistant that handles email replies — but one that actually sounds like you, not a generic bot.",
    contextHints: [
      "What's your natural writing style? (casual, direct, warm, formal?)",
      'What types of emails do you get most — work, school, social?',
      'What do you want it to handle vs. what stays personal?',
      'Example phrases or words you always / never use',
    ],
    questionPool: [
      {
        dimension: 'context',
        text: "How would you describe your natural email tone — casual and warm, direct and brief, formal? Give an example phrase if you can.",
      },
      {
        dimension: 'context',
        text: "What kinds of emails do you get most? School, work, clubs, personal? The agent needs to know what it's operating in.",
      },
      {
        dimension: 'specificity',
        text: 'What specific problem are you solving — too many emails, taking too long to reply, inconsistency? That shapes how the agent should behave.',
      },
      {
        dimension: 'output',
        text: "What do you want as output — draft replies you then edit, fully automated sends, or suggested key points?",
      },
      {
        dimension: 'output',
        text: "Do you want it to handle all emails or only certain types? How should it flag ones it's unsure about?",
      },
      {
        dimension: 'constraints',
        text: "Are there things you never want it to say — corporate-speak, filler phrases, certain sign-offs? What does sounding like you actually mean?",
      },
      {
        dimension: 'constraints',
        text: "What platform are you on — Gmail, Outlook, something else? That affects what's technically possible.",
      },
    ],
    keywords: {
      context: ['my style', 'i write', 'i usually', 'tone', 'casual', 'formal', 'warm', 'direct', 'brief', 'friendly', 'professional', 'i tend to', 'i always', 'i never', 'sound like me', 'my voice'],
      specificity: ['gmail', 'outlook', 'work email', 'school email', 'too many', 'slow', 'overwhelmed', 'specific type', 'only for', 'just when', 'kind of email'],
      output: ['draft', 'suggest', 'auto', 'reply', 'respond', 'subject line', 'template', 'examples', 'review', 'edit', 'send'],
      constraints: ['avoid', 'never say', "don't use", 'always sign', 'signature', 'emojis', 'filler', 'buzzwords', 'filter', 'flag', 'platform'],
    },
  },
  {
    id: 'statement',
    emoji: '✍️',
    title: 'Personal statement',
    starterPrompt: 'Help me write my personal statement.',
    description:
      "You're applying to a university program or internship and want AI help crafting a personal statement that actually reflects who you are.",
    contextHints: [
      'What program, school, or opportunity are you applying to?',
      "What's the story or experience you want to center it on?",
      'What makes you different from other applicants?',
      'Word limit, tone, and specific prompt from the application',
    ],
    questionPool: [
      {
        dimension: 'context',
        text: "What exactly are you applying to — which program, school, or company? The statement should speak directly to what they care about.",
      },
      {
        dimension: 'context',
        text: "What's the central story or experience you want to build this around? What moment or theme feels most 'you'?",
      },
      {
        dimension: 'specificity',
        text: "What do you want the reader to feel after reading it — inspired, reassured, curious to meet you? What impression matters most?",
      },
      {
        dimension: 'output',
        text: "Do you want a full draft, a rough outline, or just a strong opening paragraph to react to first?",
      },
      {
        dimension: 'output',
        text: 'Is there an existing draft you want feedback on, or are you starting from scratch?',
      },
      {
        dimension: 'constraints',
        text: "What's the word limit? Is there a specific prompt you need to respond to? Copy it in if there is.",
      },
      {
        dimension: 'constraints',
        text: "Are there things you want to avoid — clichés you hate, parts of your background you'd rather not lead with?",
      },
    ],
    keywords: {
      context: ['applying to', 'program', 'school', 'university', 'internship', 'company', 'story', 'experience', "i've", 'i have', 'i did', 'i studied', 'i worked', 'about me', 'background'],
      specificity: ['specifically', 'what i want', 'my goal', 'i hope', 'i want to show', 'impression', 'convey', 'demonstrate', 'highlight', 'stand out'],
      output: ['draft', 'outline', 'opening', 'paragraph', 'feedback', 'revise', 'structure', 'template', 'example', 'essay'],
      constraints: ['word limit', 'words', 'prompt says', 'prompt is', 'avoid', 'cliche', "don't mention", 'tone', 'formal', 'conversational', 'length'],
    },
  },
];
