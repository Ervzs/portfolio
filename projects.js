const projects = [
  {
    title: 'e-Xtract',
    image: 'assets/project-images/extract.png',
    description:
      'Our college thesis. Finds the parts inside an opened device and shows how to remove each one, using four YOLOv11 models that run fully in your browser. Built with a 4-person team.',
    tags: ['YOLOv11', 'React', 'TypeScript', 'ONNX Runtime Web'],
    links: [
      { label: 'Visit site', href: 'https://ervzs.github.io/eXtract-web/' },
      { label: 'GitHub', href: 'https://github.com/Ervzs/eXtract-web' },
    ],
  },
  {
    title: 'Flash Docs',
    image: 'assets/project-images/flash-docs.png',
    description:
      'Built a full-stack flashcard generator using React, Django, and PostgreSQL that extracts text from uploaded PDF and Markdown files to generate question-and-answer flashcards using an integrated Ollama LLM model.',
    tags: ['Django', 'React', 'PostgreSQL', 'Ollama'],
  },
  {
    title: 'CareerPipeline',
    image: 'assets/project-images/career-pipeline.png',
    description:
      'A job application tracker with a Kanban board of stages, from Interested to Offer. Includes a browser extension that saves jobs from job pages, plus token auth and automated tests.',
    tags: ['Django REST', 'React', 'PostgreSQL', 'TypeScript', 'Browser Extension'],
    links: [
      { label: 'Visit site', href: 'https://career-pipeline-fawn.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Ervzs/CareerPipeline' },
    ],
  },
  {
    title: 'Lineage',
    image: 'assets/project-images/lineage.jpg',
    description:
      'A text-only incremental game. Guide one line of life from the first cells to early humans, and survive the disaster that ends each stage.',
    tags: ['React', 'TypeScript', 'Vite'],
    links: [
      { label: 'Play game', href: 'https://ervzs.github.io/lineage/' },
      { label: 'GitHub', href: 'https://github.com/Ervzs/lineage' },
    ],
  },
  {
    title: 'Higher Lower',
    image: 'assets/project-images/higher-lower.jpg',
    description:
      'A 1 vs 1 realtime number guessing game. Hide a number, race to guess your friend’s, and climb the leaderboard.',
    tags: ['Django Channels', 'React', 'PostgreSQL', 'WebSockets'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ervzs/higher-lower' }],
  },
  {
    title: 'NEAT Racer',
    image: 'assets/project-images/neat-racer.png',
    description:
      '30 2D cars learn to drive a track generation by generation, each steered by its own neural network evolved with NEAT.',
    tags: ['Python', 'NEAT-Python', 'Pygame'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ervzs/neat-racer' }],
  },
  {
    title: 'CS Expo',
    image: 'assets/project-images/cs-expo.png',
    description:
      'This website provides details for the CS Expo, an event where computer science students present their thesis projects.',
    tags: ['Next.js', 'Typescript', 'Tailwind'],
  },
  {
    title: 'Just Cars',
    image: 'assets/project-images/just-cars.png',
    description:
      'A searchable catalog of 2,280 cars from 2000 to today, with Wikipedia photos, EPA fuel economy and 3D models you can rotate.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    links: [
      { label: 'Visit site', href: 'https://ervzs.github.io/just-cars/' },
      { label: 'GitHub', href: 'https://github.com/Ervzs/just-cars' },
    ],
  },
  {
    title: 'Ervirus',
    image: 'assets/project-images/ervirus.png',
    description:
      'An incremental strategy game about spreading a virus while defending it from debuggers.',
    tags: ['Next.js', 'Typescript', 'Tailwind'],
    links: [{ label: 'Visit game', href: 'https://ervirus.vercel.app/' }],
  },
  {
    title: 'Food Case',
    image: 'assets/project-images/food-case.png',
    description:
      'Participated as a frontend developer for a mobile app that suggests nearby restaurants using location and personal preferences.',
    tags: ['React Native'],
  },
  {
    title: 'Smarty Ratty',
    image: 'assets/project-images/smarty-ratty.png',
    description:
      'A Q-learning agent that learns the shortest path through a maze from zero, with a live Pygame view of training.',
    tags: ['Python', 'NumPy', 'Pygame'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ervzs/Smarty-Ratty' }],
  },
  {
    title: 'Snake Game',
    image: 'assets/project-images/snake-game.png',
    description: 'A browser-based take on the classic arcade game.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Open project', href: 'projects/snake/snake.html' }],
  },
  {
    title: 'Rock Paper Scissors',
    image: 'assets/project-images/rpc.png',
    description: 'A simple interactive browser game against the computer.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Open project', href: 'projects/rock-paper-scissors/rpc.html' },
    ],
  },
  {
    title: 'Pomodoro',
    image: 'assets/project-images/pomodoro.png',
    description: 'A focused browser timer with work and break intervals.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Open project', href: 'projects/pomodoro/pomodoro.html' }],
  },
  {
    title: 'Memory Game',
    image: 'assets/project-images/memory-game.png',
    description: 'A card-matching game built for the browser.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Open project', href: 'projects/memory-game/memory.html' },
    ],
  },
  {
    title: 'Calculator',
    image: 'assets/project-images/calculator.png',
    description: 'A straightforward browser calculator.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Open project', href: 'projects/calculator/calculator.html' },
    ],
  },
];