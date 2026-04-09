import type { GuideStep } from "@/lib/types";

export const stepsEn: GuideStep[] = [
  {
    id: "what-is-claude-code",
    number: 1,
    title: "The System",
    subtitle: "Understanding the tools and how they connect",
    icon: "\u{1F9E0}",
    estimatedMinutes: 5,
    analogy:
      "The full construction team. Before you start building, you need to know who does what. The architect designs, the registry files plans, the crew does the heavy lifting, and the lot is where it all stands. This step is about understanding the team before hiring them.",
    explanation:
      "This setup is designed as a first experience — simple, free, and ready to go. There are other ways to do each part, but this combination works great together and costs nothing.\n\nHere's what each piece does:\n\n• Claude Code — Your genie. You tell it what you want in plain words and it makes it happen. It writes code, edits files, runs things, and manages your project. You don't need to know how to code — you just describe your idea and it builds it for you.\n\n• VS Code — The app where you see and interact with your project. Think of it like a Word document but for code. You open your project here, and Claude Code works inside it. It's where everything happens on your screen.\n\n• GitHub — Where your project is saved online. Every change you make gets recorded, so you can always go back to a previous version. Like Google Drive but for code, with a full history of every edit.\n\n• Vercel — The place that puts your app on the internet so anyone can visit it. Free for personal projects. There are others (Netlify, AWS, etc.) but Vercel is the simplest to start with.\n\n• CLAUDE.md — A simple file that lives inside your project folder. It tells Claude what your project is about: what it does, how it's built, any special instructions. The more you tell it, the smarter Claude is about your project.\n\n• ShipMe MCP — The glue that connects everything. It's a plugin I built so you don't have to learn deployment, version control, or server management. You just tell Claude \"ship it\" and ShipMe creates the repo, uploads your code to GitHub, and since Vercel is connected to your GitHub, it auto-deploys and gives you the link. One command, done.",
    commands: [],
    verification: {
      instruction: "",
    },
    tips: [
      "This is a starter setup. As you grow, you can swap any piece (different cloud provider, different editor, etc.).",
      "Claude Code can also run directly in your terminal — VS Code is optional but recommended for beginners.",
      "ShipMe MCP is what eliminates the DevOps. Without it, you'd need to learn git, deployment workflows, and server management manually.",
      "All the tools in this guide are free for personal use.",
    ],
    links: [
      { label: "Claude Code Documentation", url: "https://docs.anthropic.com/en/docs/claude-code" },
      { label: "Anthropic Website", url: "https://www.anthropic.com" },
      { label: "VS Code", url: "https://code.visualstudio.com" },
      { label: "GitHub", url: "https://github.com" },
      { label: "Vercel", url: "https://vercel.com" },
      { label: "What is MCP?", url: "https://modelcontextprotocol.io" },
    ],
  },
  {
    id: "install-claude-code",
    number: 2,
    title: "Install Node.js",
    subtitle: "The engine that powers Claude Code",
    icon: "\u{1F4E6}",
    estimatedMinutes: 5,
    analogy:
      "The Power Supply. Before you can plug in any tool, you need electricity on the construction site. Node.js is the power supply — it makes everything else run. Without it, Claude Code can't start.",
    explanation:
      "Node.js is a program that lets Claude Code run on your computer. You just download it from the website and run the installer — no terminal needed. That's it for this step!",
    commands: [
      {
        label: "1. Download and install Node.js",
        type: "instruction",
        command: "",
        bullets: [
          "Go to [nodejs.org](https://nodejs.org)",
          "Click the big green button (LTS version)",
          "Run the downloaded installer — just click Next through it",
        ],
        note: "No terminal needed. It's a normal app installer, like installing any other program.",
      },
    ],
    verification: {
      instruction:
        "To confirm Node.js installed correctly, open a terminal (Mac: Cmd+Space, type 'Terminal'. Windows: search 'PowerShell') and type this:",
      command: "node --version",
      expectedOutput: "You should see a version number like v20.x.x or v22.x.x",
    },
    tips: [
      "Always pick the LTS (Long Term Support) version — it's the most stable.",
      "If you've never opened a terminal before: on Mac, press Cmd+Space and type 'Terminal'. On Windows, search for 'PowerShell'.",
      "You need an Anthropic account for Claude Code — create one free at [console.anthropic.com](https://console.anthropic.com).",
    ],
    links: [
      { label: "Download Node.js", url: "https://nodejs.org" },
      { label: "Create Anthropic Account", url: "https://console.anthropic.com" },
    ],
  },
  {
    id: "vscode-integration",
    number: 3,
    title: "VS Code + Claude Code",
    subtitle: "Your editor and AI assistant in one place",
    icon: "\u{1F4BB}",
    estimatedMinutes: 5,
    analogy:
      "The Workbench + Architect. Every architect needs a drafting table — a place to lay out plans, sketch, and refine. VS Code is your workbench, and the Claude Code extension puts the architect right at your desk, ready to work.",
    explanation:
      "VS Code is the app where you'll see your project and where Claude Code works. Download it from the website, install it like any other app, then add the Claude Code extension from inside VS Code. When you open it for the first time, it will ask you to log in to your Anthropic account.",
    commands: [
      {
        label: "1. Download and install VS Code",
        type: "instruction",
        command: "",
        bullets: [
          "Go to [code.visualstudio.com](https://code.visualstudio.com/download)",
          "Click 'Download' for your operating system",
          "Run the installer — just like installing any app",
        ],
      },
      {
        label: "2. Install the Claude Code extension",
        type: "instruction",
        command: "",
        bullets: [
          "Open VS Code",
          "Click the Extensions icon in the left sidebar (looks like 4 small squares)",
          "Search for 'Claude Code'",
          "Click 'Install'",
        ],
        note: "No terminal needed. It's like installing an app from an app store, but inside VS Code.",
      },
      {
        label: "3. Log in to your Anthropic account",
        type: "instruction",
        command: "",
        bullets: [
          "Click the Claude Code icon in the left sidebar",
          "Click 'Sign in' — this opens your browser",
          "Log in with your Anthropic account (or create one if you don't have one)",
          "Authorize the connection and return to VS Code",
        ],
        note: "If you don't have an Anthropic account, create one free at [console.anthropic.com](https://console.anthropic.com).",
      },
    ],
    verification: {
      instruction:
        "You should see the Claude Code icon in the left sidebar of VS Code. Click on it — it should open a Claude Code panel where you can chat with Claude.",
    },
    tips: [
      "After installing, you might need to restart VS Code for the extension to appear.",
      "You can also browse extensions at marketplace.visualstudio.com.",
      "Claude Code also works in the terminal, but the VS Code extension is the easiest way to get started.",
    ],
    links: [
      { label: "Download VS Code", url: "https://code.visualstudio.com/download" },
      { label: "Claude Code Extension", url: "https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code" },
      { label: "Create Anthropic Account", url: "https://console.anthropic.com" },
    ],
  },
  {
    id: "github-setup",
    number: 4,
    title: "GitHub Setup",
    subtitle: "Create your account and install GitHub CLI",
    icon: "\u{1F511}",
    estimatedMinutes: 10,
    analogy:
      "The Land Registry. Every building needs its plans filed somewhere official — a place where every version is recorded, every change tracked. GitHub is your land registry. If something goes wrong, you can always go back to a previous version.",
    explanation:
      "GitHub is where your code lives online. First, create a free account on the website. Then download the GitHub CLI tool — ShipMe uses it to create repositories and push code for you. Finally, log in so your computer is connected to your GitHub account.",
    commands: [
      {
        label: "1. Create a GitHub account",
        type: "instruction",
        command: "",
        bullets: [
          "Go to [github.com/join](https://github.com/join)",
          "Sign up with your email",
          "Verify your email — check your inbox for a confirmation link",
        ],
        note: "A normal website signup — name, email, password. It's free.",
      },
      {
        label: "2. Download and install GitHub CLI",
        type: "instruction",
        command: "",
        bullets: [
          "Go to [cli.github.com](https://cli.github.com)",
          "Click 'Download' for your operating system",
          "Run the installer",
        ],
        note: "This is a small app that lets Claude Code talk to GitHub. Download and install it like any other app.",
      },
      {
        label: "3. Log in to GitHub from your computer",
        type: "terminal",
        command: "gh auth login",
        note: "This opens a browser window. Pick 'GitHub.com', then 'Login with a web browser', and follow the steps. Just press Enter for all the other questions.",
      },
    ],
    verification: {
      instruction: "Check that you're connected to GitHub.",
      command: "gh auth status",
      expectedOutput: "You should see 'Logged in to github.com' with your username.",
    },
    tips: [
      "Use the same email for GitHub that you'll use for everything else in this guide.",
      "Git usually comes pre-installed on Mac. On Windows, the GitHub CLI installer includes it.",
    ],
    links: [
      { label: "Create GitHub Account", url: "https://github.com/join" },
      { label: "Download GitHub CLI", url: "https://cli.github.com" },
    ],
  },
  {
    id: "vercel-setup",
    number: 5,
    title: "Vercel Setup",
    subtitle: "Create your account and connect GitHub",
    icon: "\u{25B2}",
    estimatedMinutes: 5,
    analogy:
      "The Lot & Neighborhood. Your house needs a piece of land on a street with water, electricity, and internet already connected. Vercel is that lot — a ready-made neighborhood where your app goes live, connected to the world.",
    explanation:
      "Vercel is the service that puts your app on the internet. All you need to do is create a free account using your GitHub login — no terminal commands needed. Vercel connects directly to your GitHub, so whenever you push code, it auto-deploys. You'll import your actual project after creating it in Step 6.",
    commands: [
      {
        label: "1. Create a Vercel account",
        type: "instruction",
        command: "",
        bullets: [
          "Go to [vercel.com/signup](https://vercel.com/signup)",
          "Click 'Continue with GitHub' — this is the fastest option",
          "Authorize the connection — this links both accounts automatically",
        ],
        note: "Signing up with GitHub means one less password to remember and both accounts are connected.",
      },
      {
        label: "2. Explore the Vercel dashboard",
        type: "instruction",
        command: "",
        bullets: [
          "Once signed in, you'll land on the Vercel dashboard",
          "Click 'Add New Project' to see the 'Import Git Repository' option",
          "If prompted, connect your GitHub account and authorize Vercel to access your repos",
          "You don't need to import anything yet — you'll come back here after creating your project in Step 6",
        ],
        note: "For now, just make sure you can see the dashboard and that GitHub is connected. The actual import happens after Step 6.",
      },
    ],
    verification: {
      instruction:
        "You should see the Vercel dashboard with your GitHub account connected. If you click 'Add New Project', you should see the option to import from your GitHub repositories.",
    },
    tips: [
      "Vercel's free plan is very generous. You won't hit limits with personal projects.",
      "No terminal commands needed for Vercel — everything is done through the website.",
      "After this step, Vercel will auto-deploy whenever code is pushed to your GitHub repos.",
    ],
    links: [
      { label: "Create Vercel Account", url: "https://vercel.com/signup" },
    ],
  },
  {
    id: "project-init",
    number: 6,
    title: "Create Your Project",
    subtitle: "Set up your workspace and first app",
    icon: "\u{1F680}",
    estimatedMinutes: 5,
    analogy:
      "Breaking Ground. The lot is ready, the architect is hired, the plans are filed. Now you pour the foundation — the base your entire house will stand on. This is where your project starts to exist.",
    explanation:
      "Time to create your first project! Create a folder for your projects, open it in VS Code, and let Claude Code do the heavy lifting. You can ask Claude to create a Next.js app for you right from the chat panel.",
    commands: [
      {
        label: "1. Create a folder for your projects",
        type: "instruction",
        command: "",
        bullets: [
          "Open your file explorer (Finder on Mac, File Explorer on Windows)",
          "Go to your home folder (or wherever you'd like to keep projects)",
          "Create a new folder called 'Projects'",
          "Inside 'Projects', create another folder with your project name (e.g., 'my-project')",
        ],
        note: "You can name your project anything you want — 'my-project' is just a suggestion.",
      },
      {
        label: "2. Open the folder in VS Code",
        type: "instruction",
        command: "",
        bullets: [
          "Open VS Code",
          "Go to File > Open Folder",
          "Select the project folder you just created (e.g., 'my-project')",
        ],
      },
      {
        label: "3. Ask Claude to create your app",
        type: "instruction",
        command: "",
        bullets: [
          "Open the Claude Code panel in VS Code (click the icon in the left sidebar)",
          "Tell Claude: \"Create a Next.js project in this folder\"",
          "Claude will run the setup commands for you and configure everything",
          "When it asks for permission to run terminal commands, click 'Allow'",
        ],
        note: "Claude handles the terminal commands so you don't have to. Just describe what you want and approve the actions.",
      },
      {
        label: "4. See it running!",
        type: "instruction",
        command: "",
        bullets: [
          "Tell Claude: \"Start the development server\"",
          "Claude will run the command to start your app",
          "Open [localhost:3000](http://localhost:3000) in your browser to see your app!",
        ],
        note: "Press Ctrl+C in the terminal to stop the app when you're done looking.",
      },
    ],
    verification: {
      instruction:
        "Open your browser and go to http://localhost:3000. You should see a welcome page — that's your app running!",
    },
    tips: [
      "You can name your project anything — 'my-project' is just a suggestion.",
      "The page you see is running locally (only you can see it). We'll put it on the internet in step 9.",
      "If Claude asks questions during setup, you can just say 'use the defaults' or press Enter.",
    ],
    links: [
      { label: "Next.js Documentation", url: "https://nextjs.org/docs" },
    ],
  },
  {
    id: "mcp-configuration",
    number: 7,
    title: "MCP Configuration",
    subtitle: "Install ShipMe and connect it to Claude Code",
    icon: "\u{1F50C}",
    estimatedMinutes: 5,
    analogy:
      "The Construction Crew. The architect designs the house, but someone needs to do the plumbing, wiring, and connect to the grid. The MCP is your construction crew — specialized workers that handle the heavy lifting so you don't have to.",
    explanation:
      "This is where the magic happens. ShipMe MCP is the plugin that lets Claude Code deploy your projects and check status — without you touching any infrastructure. It only needs the GitHub CLI (`gh`) that you installed in Step 4. ShipMe pushes your code to GitHub, and since Vercel is connected to your GitHub account, it auto-deploys. Install ShipMe once and it works for every project.",
    commands: [
      {
        label: "1. Install ShipMe MCP",
        type: "terminal",
        command: "npm install -g github:poro-dev/shipme-mcp",
        note: "One command. This installs ShipMe globally on your computer.",
      },
      {
        label: "2. Tell Claude Code about ShipMe",
        type: "terminal",
        command: `cat > ~/.claude/settings.json << 'EOF'\n{\n  "mcpServers": {\n    "shipme": {\n      "command": "shipme-mcp",\n      "args": [],\n      "env": {}\n    }\n  }\n}\nEOF`,
        note: "This adds ShipMe to Claude Code's settings. If you already have settings, ask Claude to help you merge them.",
      },
    ],
    verification: {
      instruction:
        "Open Claude Code in your project and check that ShipMe is connected.",
      command: "claude",
      expectedOutput: "When Claude Code starts, you should see ShipMe MCP tools listed as available.",
    },
    tips: [
      "You only need to do this once — ShipMe will be available in every project after this.",
      "If you already have Claude Code settings, just ask Claude to add ShipMe to your existing settings.",
      "ShipMe only requires the `gh` CLI (GitHub CLI) — no other tools needed.",
      "After this step, you can tell Claude things like 'deploy this', 'set an API key', or 'check the status'.",
    ],
    links: [
      { label: "ShipMe MCP on GitHub", url: "https://github.com/poro-dev/shipme-mcp" },
      { label: "MCP Documentation", url: "https://modelcontextprotocol.io" },
    ],
  },
  {
    id: "claude-md-setup",
    number: 8,
    title: "CLAUDE.md Setup",
    subtitle: "Give Claude context about your project",
    icon: "\u{1F4DD}",
    estimatedMinutes: 5,
    analogy:
      "The Building Specs. When you hand plans to a construction crew, you include specs — what materials to use, what code standards to follow, special requirements. CLAUDE.md is that spec sheet. It tells the architect exactly what kind of house this is.",
    explanation:
      "CLAUDE.md is just a text file that goes in your project folder. Claude reads it automatically every time you open the project. It's like a cheat sheet that tells Claude what your project is about. The easiest way to create it? Just ask Claude!",
    commands: [
      {
        label: "1. Open Claude Code in your project",
        type: "instruction",
        command: "",
        bullets: [
          "Open VS Code with your project folder",
          "Click the Claude Code icon in the left sidebar to open the panel",
        ],
        note: "Make sure your project folder is open in VS Code.",
      },
      {
        label: "2. Ask Claude to create it for you",
        type: "instruction",
        command: "",
        bullets: [
          "Tell Claude: \"Create a CLAUDE.md file for this project\"",
          "Claude will look at your project, understand it, and write a CLAUDE.md tailored to it",
          "No copy-pasting needed — Claude does it all",
        ],
      },
    ],
    verification: {
      instruction:
        "Check that CLAUDE.md was created in your project folder. You can open it in VS Code to see what Claude wrote.",
    },
    tips: [
      "You can also create CLAUDE.md manually — it's just a text file. But asking Claude is easier.",
      "The more detail in CLAUDE.md, the better Claude understands your project.",
      "Update it as your project evolves.",
      "Claude reads this file automatically. No configuration needed.",
    ],
  },
  {
    id: "first-deploy",
    number: 9,
    title: "Your First Deploy",
    subtitle: "Ship it to the world!",
    icon: "\u{1F389}",
    estimatedMinutes: 5,
    analogy:
      "Move-in Day. The house is built, the utilities are connected, the inspection passed. You get the keys, flip the lights on, and you're home. This is your move-in day — your app goes live for the world to see.",
    explanation:
      "This is the moment! Everything is set up. Just open Claude Code and tell it to deploy. ShipMe will create a GitHub repository and push your code. Since Vercel is connected to your GitHub account, it will detect the new repo and auto-deploy it. If it doesn't auto-detect, you can manually import it from the Vercel dashboard.",
    commands: [
      {
        label: "1. Open Claude Code in your project",
        type: "instruction",
        command: "",
        bullets: [
          "Open VS Code with your project folder",
          "Click the Claude Code icon in the left sidebar",
        ],
        note: "Make sure your project folder is open in VS Code.",
      },
      {
        label: "2. Tell Claude to ship it",
        type: "instruction",
        command: "",
        bullets: [
          "Say: \"ship it\" or \"deploy this project\"",
          "ShipMe creates a GitHub repository and pushes your code",
          "Since Vercel is connected to GitHub, it auto-deploys your app",
          "Wait for the URL — that's your app, live on the internet!",
        ],
      },
      {
        label: "3. Import in Vercel (if needed)",
        type: "instruction",
        command: "",
        bullets: [
          "Go to [vercel.com/dashboard](https://vercel.com/dashboard)",
          "If your project didn't auto-deploy, click 'Add New Project'",
          "Select 'Import Git Repository' and find the repo ShipMe just created",
          "Click 'Deploy' — Vercel will build and deploy your app",
        ],
        note: "If Vercel auto-detected your repo, you can skip this step. Check your dashboard to see if the deploy already started.",
      },
    ],
    verification: {
      instruction:
        "You'll get a live URL like https://my-project.vercel.app — either from Claude or from the Vercel dashboard. Open it in your browser — that's your app, live on the internet!",
    },
    tips: [
      "Make sure all previous steps are complete before deploying.",
      "Your first deploy may take a minute or two.",
      "After changes, just tell Claude 'deploy again' — ShipMe pushes to GitHub and Vercel auto-deploys the update.",
      "Congratulations! You just shipped a project without touching any DevOps!",
    ],
  },
];
