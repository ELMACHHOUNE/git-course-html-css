// Course lessons and quiz data for GitLearn
// Attach to window for simple static site usage (no module bundler needed)

window.lessons = [
  {
    id: "init",
    title: "Initialize a repository",
    description: "Create a new Git repository in your current folder.",
    expectedCommand: "git init",
    success: "Initialized empty Git repository",
  },
  {
    id: "status",
    title: "Check repository status",
    description: "See what's changed and what's staged.",
    expectedCommand: "git status",
    success: "On branch main\nNo commits yet",
  },
  {
    id: "add",
    title: "Stage changes",
    description: "Add files to the staging area.",
    expectedCommand: "git add .",
    success: "Added all files to staging",
  },
  {
    id: "commit",
    title: "Commit your work",
    description: "Save staged changes with a message.",
    expectedCommand: 'git commit -m "Initial commit"',
    success: "[main (root-commit)] Initial commit",
  },
  {
    id: "branch",
    title: "Create a branch",
    description: "Start a new line of development.",
    expectedCommand: "git branch feature/ui",
    success: "Branch 'feature/ui' created",
  },
  {
    id: "checkout",
    title: "Switch branches",
    description: "Move to the new branch.",
    expectedCommand: "git checkout feature/ui",
    success: "Switched to branch 'feature/ui'",
  },
];

window.quiz = [
  {
    id: 1,
    question: "Which command initializes a new Git repository?",
    options: ["git start", "git init", "git new"],
    answerIndex: 1,
  },
  {
    id: 2,
    question: "Which command stages all changes in the current directory?",
    options: ["git stage *", "git add .", "git push"],
    answerIndex: 1,
  },
  {
    id: 3,
    question: "What does 'git status' show?",
    options: [
      "Remote branches only",
      "Staged and unstaged changes",
      "List of tags",
    ],
    answerIndex: 1,
  },
  {
    id: 4,
    question: "How do you create a branch named 'dev'?",
    options: ["git branch dev", "git new dev", "git create-branch dev"],
    answerIndex: 0,
  },
];

window.STORAGE_KEY = "gitLearn";
