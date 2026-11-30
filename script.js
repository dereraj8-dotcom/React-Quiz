
const D = [
  {
    id: 1,
    question: "What is React?",
    options: ["Library", "Programming language", "Database", "Operating system"],
    answer: 0
  },
  {
    id: 2,
    question: "Who developed React?",
    options: ["Google", "Facebook (Meta)", "Microsoft", "Amazon"],
    answer: 1
  },
  {
    id: 3,
    question: "React is mainly used for?",
    options: ["Backend development", "Database management", "Building user interfaces", "Operating systems"],
    answer: 2
  },
  {
    id: 4,
    question: "Which language is commonly used with React?",
    options: ["Java", "Python", "JavaScript", "C++"],
    answer: 2
  },
  {
    id: 5,
    question: "What is the latest common way to create a React project?",
    options: ["Vite", "Notepad", "JDK", "MySQL"],
    answer: 0
  },
  {
    id: 6,
    question: "What does JSX stand for?",
    options: ["Java Syntax Extension", "JavaScript XML", "Java XML", "JavaScript Extra"],
    answer: 1
  },
  {
    id: 7,
    question: "Can browsers directly understand JSX?",
    options: ["Yes", "No", "Only Chrome", "Only Firefox"],
    answer: 1
  },
  {
    id: 8,
    question: "Which syntax is used to embed JavaScript expressions in JSX?",
    options: ["()", "{}", "[]", "<>"],
    answer: 1
  },
  {
    id: 9,
    question: "How many parent elements can JSX return directly?",
    options: ["One", "Two", "Three", "Unlimited"],
    answer: 0
  },
  {
    id: 10,
    question: "Which is a valid JSX self-closing element?",
    options: ["<img>", "<img />", "<img></img/>", "<img//>"],
    answer: 1
  },
  {
    id: 11,
    question: "What is a React component?",
    options: ["A database", "A reusable UI building block", "A CSS property", "A browser"],
    answer: 1
  },
  {
    id: 12,
    question: "Which component name convention is recommended?",
    options: ["lowercase", "UPPERCASE", "PascalCase", "snake_case"],
    answer: 2
  },
  {
    id: 13,
    question: "Which is a valid functional component?",
    options: [
      "function Welcome() { return <h1>Hello</h1>; }",
      "component Welcome() {}",
      "create Welcome() {}",
      "Welcome = component;"
    ],
    answer: 0
  },
  {
    id: 14,
    question: "How do you use a component named Header?",
    options: ["<header>", "<Header />", "Header()", "<component Header>"],
    answer: 1
  },
  {
    id: 15,
    question: "What is the main benefit of components?",
    options: ["Reusability", "Slower rendering", "More HTML files", "Database storage"],
    answer: 0
  },
  {
    id: 16,
    question: "What are props in React?",
    options: ["Internal state", "Data passed to components", "CSS styles", "Events only"],
    answer: 1
  },
  {
    id: 17,
    question: "Are props read-only?",
    options: ["Yes", "No", "Only in class components", "Only in functions"],
    answer: 0
  },
  {
    id: 18,
    question: "How do you pass a prop to a component?",
    options: [
      "<User name='Raj' />",
      "<User props='Raj' />",
      "User.name='Raj'",
      "<User->Raj</User>"
    ],
    answer: 0
  },
  {
    id: 19,
    question: "How can a functional component receive props?",
    options: ["Using arguments only", "Using props parameter", "Using CSS", "Using HTML"],
    answer: 1
  },
  {
    id: 20,
    question: "What is prop drilling?",
    options: [
      "Passing props through multiple component levels",
      "Deleting props",
      "Styling components",
      "Creating routes"
    ],
    answer: 0
  },
  {
    id: 21,
    question: "Which hook is used to manage state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: 1
  },
  {
    id: 22,
    question: "What does useState return?",
    options: [
      "Only a value",
      "An array containing state and setter",
      "An object",
      "A function only"
    ],
    answer: 1
  },
  {
    id: 23,
    question: "Which function updates state?",
    options: ["setStateValue", "update()", "The setter returned by useState", "render()"],
    answer: 2
  },
  {
    id: 24,
    question: "Does changing state trigger a re-render?",
    options: ["Yes", "No", "Only once", "Never"],
    answer: 0
  },
  {
    id: 25,
    question: "What is the initial state in useState(0)?",
    options: ["null", "1", "0", "undefined"],
    answer: 2
  },
  {
    id: 26,
    question: "How do you handle a click event in React?",
    options: ["onclick", "onClick", "clickEvent", "on-click"],
    answer: 1
  },
  {
    id: 27,
    question: "How do you pass a function to onClick?",
    options: ["onClick={handleClick}", "onClick='handleClick'", "onClick(handleClick)", "click={handleClick}"],
    answer: 0
  },
  {
    id: 28,
    question: "Which event handles input changes?",
    options: ["onClick", "onChange", "onSubmit", "onLoad"],
    answer: 1
  },
  {
    id: 29,
    question: "What is event handling used for?",
    options: ["Responding to user actions", "Creating databases", "Installing React", "Writing CSS"],
    answer: 0
  },
  {
    id: 30,
    question: "How do you prevent a form's default submission behavior?",
    options: ["event.stop()", "event.preventDefault()", "event.cancel()", "event.remove()"],
    answer: 1
  },
  {
    id: 31,
    question: "What is conditional rendering?",
    options: [
      "Rendering UI based on conditions",
      "Rendering CSS only",
      "Deleting components",
      "Creating databases"
    ],
    answer: 0
  },
  {
    id: 32,
    question: "Which operator is commonly used for conditional rendering?",
    options: ["+", "&&", "%", "==="],
    answer: 1
  },
  {
    id: 33,
    question: "Which operator can choose between two JSX outputs?",
    options: ["Ternary operator", "Addition operator", "Modulo operator", "Assignment operator"],
    answer: 0
  },
  {
    id: 34,
    question: "What does condition && <Component /> mean?",
    options: [
      "Render component if condition is true",
      "Always render component",
      "Delete component",
      "Create a new route"
    ],
    answer: 0
  },
  {
    id: 35,
    question: "Which statement can return early from a component?",
    options: ["if statement", "for loop", "switch only", "CSS rule"],
    answer: 0
  },
  {
    id: 36,
    question: "Which method is commonly used to render arrays?",
    options: ["filter()", "map()", "reduce()", "push()"],
    answer: 1
  },
  {
    id: 37,
    question: "Why are keys used when rendering lists?",
    options: [
      "To identify list items",
      "To add CSS",
      "To create events",
      "To connect APIs"
    ],
    answer: 0
  },
  {
    id: 38,
    question: "Which key is generally recommended?",
    options: ["Random number", "Unique ID", "Array length", "CSS class"],
    answer: 1
  },
  {
    id: 39,
    question: "What happens if list items have no keys?",
    options: [
      "React may show a warning",
      "Application always crashes",
      "CSS is removed",
      "Browser closes"
    ],
    answer: 0
  },
  {
    id: 40,
    question: "Can the array index be used as a key?",
    options: [
      "Yes, in some cases",
      "Never under any circumstances",
      "Only for images",
      "Only for forms"
    ],
    answer: 0
  },
  {
    id: 41,
    question: "What are React Hooks?",
    options: [
      "Functions that let components use React features",
      "HTML tags",
      "CSS selectors",
      "Database commands"
    ],
    answer: 0
  },
  {
    id: 42,
    question: "Which hook is used for side effects?",
    options: ["useState", "useEffect", "useRef", "useContext"],
    answer: 1
  },
  {
    id: 43,
    question: "What does an empty dependency array in useEffect mean?",
    options: [
      "Run after every render",
      "Run after the initial mount",
      "Never run",
      "Run only on button click"
    ],
    answer: 1
  },
  {
    id: 44,
    question: "Which hook provides access to context values?",
    options: ["useContext", "useState", "useMemo", "useId"],
    answer: 0
  },
  {
    id: 45,
    question: "Which hook can store a mutable value without causing a re-render?",
    options: ["useEffect", "useRef", "useState", "useReducer"],
    answer: 1
  },
  {
    id: 46,
    question: "What is a controlled component?",
    options: [
      "A form element controlled by React state",
      "An uncontrolled HTML page",
      "A CSS component",
      "A router"
    ],
    answer: 0
  },
  {
    id: 47,
    question: "Which event is commonly used to update input state?",
    options: ["onChange", "onMouseOver", "onLoad", "onFocus"],
    answer: 0
  },
  {
    id: 48,
    question: "Which attribute connects an input to its state value?",
    options: ["value", "className", "src", "href"],
    answer: 0
  },
  {
    id: 49,
    question: "Which event handles form submission?",
    options: ["onClick", "onSubmit", "onChange", "onInput"],
    answer: 1
  },
  {
    id: 50,
    question: "What is the purpose of form validation?",
    options: [
      "Check user input",
      "Change page colors",
      "Create components",
      "Install packages"
    ],
    answer: 0
  },
  {
    id: 51,
    question: "Which library is commonly used for routing in React?",
    options: ["React Router", "Express", "Mongoose", "Bootstrap"],
    answer: 0
  },
  {
    id: 52,
    question: "Which component defines routes?",
    options: ["Link", "Routes", "Navigate", "Outlet"],
    answer: 1
  },
  {
    id: 53,
    question: "Which component is used for navigation links?",
    options: ["AnchorLink", "Link", "Route", "Browser"],
    answer: 1
  },
  {
    id: 54,
    question: "Which component provides browser-based routing?",
    options: ["BrowserRouter", "RouterLink", "Switch", "Navigation"],
    answer: 0
  },
  {
    id: 55,
    question: "Which hook is used for programmatic navigation?",
    options: ["useState", "useNavigate", "useEffect", "useParams"],
    answer: 1
  },
  {
    id: 56,
    question: "What is Context API used for?",
    options: [
      "Sharing data across components",
      "Creating CSS",
      "Installing packages",
      "Building databases"
    ],
    answer: 0
  },
  {
    id: 57,
    question: "Which component provides context values?",
    options: ["Context.Provider", "Context.Consumer only", "BrowserRouter", "Fragment"],
    answer: 0
  },
  {
    id: 58,
    question: "Which hook accesses context?",
    options: ["useContext", "useState", "useEffect", "useRef"],
    answer: 0
  },
  {
    id: 59,
    question: "What problem can Context API help reduce?",
    options: ["Prop drilling", "Compilation", "CSS loading", "API errors"],
    answer: 0
  },
  {
    id: 60,
    question: "Can Context API share a theme across components?",
    options: ["Yes", "No", "Only with class components", "Only with CSS"],
    answer: 0
  },
  {
    id: 61,
    question: "Which method is commonly used to make API requests?",
    options: ["fetch()", "map()", "push()", "join()"],
    answer: 0
  },
  {
    id: 62,
    question: "What does JSON stand for?",
    options: [
      "JavaScript Object Notation",
      "Java Standard Object Network",
      "JavaScript Online Network",
      "Java Object Name"
    ],
    answer: 0
  },
  {
    id: 63,
    question: "Which hook is commonly used to fetch data after rendering?",
    options: ["useState", "useEffect", "useRef", "useId"],
    answer: 1
  },
  {
    id: 64,
    question: "Which method converts a fetch response into JSON?",
    options: ["response.json()", "response.textJSON()", "JSON.fetch()", "response.convert()"],
    answer: 0
  },
  {
    id: 65,
    question: "What should you handle when fetching API data?",
    options: [
      "Loading and error states",
      "Only CSS",
      "Only images",
      "Only routes"
    ],
    answer: 0
  },
  {
    id: 66,
    question: "What is the Virtual DOM?",
    options: [
      "A lightweight representation of the DOM",
      "A database",
      "A CSS framework",
      "A browser extension"
    ],
    answer: 0
  },
  {
    id: 67,
    question: "What is reconciliation in React?",
    options: [
      "Updating the DOM based on changes",
      "Installing React",
      "Creating CSS",
      "Deleting components"
    ],
    answer: 0
  },
  {
    id: 68,
    question: "What is React Fragment used for?",
    options: [
      "Grouping elements without an extra DOM element",
      "Creating routes",
      "Managing state",
      "Fetching data"
    ],
    answer: 0
  },
  {
    id: 69,
    question: "Which syntax represents a short Fragment?",
    options: ["<></>", "<Fragment />", "<Group></Group>", "<React>"],
    answer: 0
  },
  {
    id: 70,
    question: "What is lifting state up?",
    options: [
      "Moving shared state to a common parent",
      "Moving state to CSS",
      "Deleting state",
      "Moving state to HTML"
    ],
    answer: 0
  },
  {
    id: 71,
    question: "Which library is commonly used for global state management?",
    options: ["Redux", "Bootstrap", "Axios", "React Router"],
    answer: 0
  },
  {
    id: 72,
    question: "What does Redux store?",
    options: ["Application state", "Images", "CSS files", "HTML elements"],
    answer: 0
  },
  {
    id: 73,
    question: "Which Redux function creates a store?",
    options: ["configureStore", "createComponent", "useRoute", "makeState"],
    answer: 0
  },
  {
    id: 74,
    question: "What is a reducer?",
    options: [
      "A function that calculates the next state",
      "A CSS file",
      "A route component",
      "An HTML element"
    ],
    answer: 0
  },
  {
    id: 75,
    question: "Which hook is used to manage complex state with a reducer?",
    options: ["useReducer", "useEffect", "useRef", "useId"],
    answer: 0
  },
  {
    id: 76,
    question: "How do you apply CSS classes in JSX?",
    options: ["class", "className", "cssClass", "styleClass"],
    answer: 1
  },
  {
    id: 77,
    question: "How do you apply inline styles in JSX?",
    options: [
      'style={{ color: "red" }}',
      'style="color:red"',
      "css='color:red'",
      "class='red'"
    ],
    answer: 0
  },
  {
    id: 78,
    question: "Which library provides ready-made UI components and CSS utilities?",
    options: ["Bootstrap", "Express", "MongoDB", "Node.js"],
    answer: 0
  },
  {
    id: 79,
    question: "Can React use CSS Modules?",
    options: ["Yes", "No", "Only in Angular", "Only in Vue"],
    answer: 0
  },
  {
    id: 80,
    question: "Which property is used to conditionally assign a class?",
    options: ["className", "href", "src", "key"],
    answer: 0
  },
  {
    id: 81,
    question: "What is React.memo used for?",
    options: [
      "Memoizing a component to avoid unnecessary renders",
      "Fetching data",
      "Managing routes",
      "Creating forms"
    ],
    answer: 0
  },
  {
    id: 82,
    question: "What is useMemo used for?",
    options: [
      "Memoizing calculated values",
      "Handling clicks",
      "Creating routes",
      "Fetching images"
    ],
    answer: 0
  },
  {
    id: 83,
    question: "What is useCallback used for?",
    options: [
      "Memoizing function references",
      "Updating CSS",
      "Creating HTML",
      "Deleting state"
    ],
    answer: 0
  },
  {
    id: 84,
    question: "What is lazy loading in React?",
    options: [
      "Loading components when needed",
      "Loading everything immediately",
      "Deleting components",
      "Disabling components"
    ],
    answer: 0
  },
  {
    id: 85,
    question: "Which function supports lazy loading of components?",
    options: ["React.lazy()", "React.load()", "React.fetch()", "React.memo()"],
    answer: 0
  },
  {
    id: 86,
    question: "Which tool is commonly used for testing React components?",
    options: ["React Testing Library", "MySQL", "Bootstrap", "Mongoose"],
    answer: 0
  },
  {
    id: 87,
    question: "What is debugging?",
    options: [
      "Finding and fixing errors",
      "Writing CSS",
      "Installing packages",
      "Creating routes"
    ],
    answer: 0
  },
  {
    id: 88,
    question: "Which browser tool helps inspect React components?",
    options: ["React Developer Tools", "MySQL Workbench", "Git Bash", "Postman"],
    answer: 0
  },
  {
    id: 89,
    question: "What does console.log() help with?",
    options: ["Debugging", "Routing", "Styling", "Deployment"],
    answer: 0
  },
  {
    id: 90,
    question: "What is an error boundary used for?",
    options: [
      "Catching rendering errors in child components",
      "Managing CSS",
      "Fetching API data",
      "Creating routes"
    ],
    answer: 0
  },
  {
    id: 91,
    question: "Which command starts a Vite development server?",
    options: ["npm run dev", "npm start server", "npm build", "npm install dev"],
    answer: 0
  },
  {
    id: 92,
    question: "Which command creates a production build in Vite?",
    options: ["npm run build", "npm run dev", "npm install", "npm run test"],
    answer: 0
  },
  {
    id: 93,
    question: "Which platform can host a React application?",
    options: ["Vercel", "Notepad", "MySQL", "JDK"],
    answer: 0
  },
  {
    id: 94,
    question: "What is Git used for?",
    options: [
      "Version control",
      "Database management",
      "CSS styling",
      "API development"
    ],
    answer: 0
  },
  {
    id: 95,
    question: "What is GitHub?",
    options: [
      "A platform for hosting Git repositories",
      "A JavaScript framework",
      "A database",
      "A CSS library"
    ],
    answer: 0
  },
  {
    id: 96,
    question: "Which React feature helps create reusable UI?",
    options: ["Components", "Database", "Server", "Compiler"],
    answer: 0
  },
  {
    id: 97,
    question: "Which hook is useful for managing shopping cart state?",
    options: ["useReducer", "useId", "useRef only", "useEffect only"],
    answer: 0
  },
  {
    id: 98,
    question: "Which browser storage can save simple data between sessions?",
    options: ["localStorage", "useState", "props", "JSX"],
    answer: 0
  },
  {
    id: 99,
    question: "Which method converts an object into a JSON string?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
    answer: 0
  },
  {
    id: 100,
    question: "Which method converts a JSON string into a JavaScript object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
    answer: 0
  },
  {
    id: 101,
    question: "What is the purpose of a React key in a list?",
    options: [
      "Help React identify changed items",
      "Style the list",
      "Submit a form",
      "Fetch data"
    ],
    answer: 0
  },
  {
    id: 102,
    question: "Which component displays nested child routes in React Router?",
    options: ["Outlet", "Link", "BrowserRouter", "Navigate"],
    answer: 0
  },
  {
    id: 103,
    question: "What does useParams() return?",
    options: [
      "Route parameters",
      "Component styles",
      "Application state",
      "API responses"
    ],
    answer: 0
  },
  {
    id: 104,
    question: "What is the purpose of Suspense in React?",
    options: [
      "Show fallback UI while a lazy component loads",
      "Manage form values",
      "Create a database",
      "Handle click events"
    ],
    answer: 0
  },
  {
    id: 105,
    question: "Which file commonly contains the root React rendering code in a Vite project?",
    options: ["main.jsx", "index.css", "package.json", "vite.config.js"],
    answer: 0
  }
];

// Get HTML elements
const $ = (id) => document.getElementById(id);

// Show selected section
const show = (section) => {
  ["start", "play", "end"].forEach((id) => {
    $(id).classList.toggle("hide", id !== section);
  });
};

// Categories
const topics = [
  "React Fundamentals",
  "JSX",
  "Components",
  "Props",
  "State Management",
  "Event Handling",
  "Conditional Rendering",
  "Lists and Keys",
  "React Hooks",
  "React Forms",
  "React Router",
  "Context API",
  "API Integration",
  "Advanced React",
  "State Management Libraries",
  "Styling in React",
  "Performance Optimization",
  "Testing and Debugging",
  "Git and Deployment",
  "Practical React",
  "Additional React Concepts"
];

// Get category using question ID
function getCategory(question) {
  return topics[Math.floor((question.id - 1) / 5)];
}

// Quiz variables
let selectedCategory = "All";
let Q = [];
let i = 0;
let score = 0;
let answered = false;

// Shuffle array
function shuffle(array) {
  const arr = [...array];

  for (let k = arr.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [arr[k], arr[j]] = [arr[j], arr[k]];
  }

  return arr;
}

// Create category buttons
const categories = ["All", ...topics];

categories.forEach((category) => {
  const button = document.createElement("button");

  button.className = "chip" +
    (category === "All" ? " on" : "");

  const count = category === "All"
    ? D.length
    : D.filter((q) => getCategory(q) === category).length;

  button.textContent = `${category} (${count})`;

  button.onclick = () => {
    selectedCategory = category;

    [...$("chips").children].forEach((btn) => {
      btn.classList.toggle("on", btn === button);
    });
  };

  $("chips").appendChild(button);
});

// Start quiz
function start() {
  Q = shuffle(
    D.filter((question) => {
      return selectedCategory === "All" ||
        getCategory(question) === selectedCategory;
    })
  );

  i = 0;
  score = 0;

  show("play");
  render();
}

// Display question
function render() {
  answered = false;

  const question = Q[i];

  $("cat").textContent = getCategory(question);
  $("cnt").textContent = `${i + 1} / ${Q.length}`;

  $("pb").style.width = `${(i / Q.length) * 100}%`;

  $("q").textContent = question.question;

  $("exp").classList.add("hide");
  $("next").classList.add("hide");

  $("next").textContent =
    i === Q.length - 1 ? "See Result" : "Next";

  const optionsContainer = $("opts");
  optionsContainer.innerHTML = "";

  // Shuffle options without losing original indexes
  const shuffledOptions = shuffle(
    question.options.map((option, index) => ({
      text: option,
      index: index
    }))
  );

  shuffledOptions.forEach((option) => {
    const button = document.createElement("button");

    button.className = "opt";
    button.textContent = option.text;
    button.dataset.index = option.index;

    button.onclick = () => {
      pick(button, option.index);
    };

    optionsContainer.appendChild(button);
  });
}

// Check selected answer
function pick(button, selectedIndex) {
  if (answered) return;

  answered = true;

  const question = Q[i];

  const isCorrect = selectedIndex === question.answer;

  if (isCorrect) {
    score++;
  }

  // Disable all options and highlight correct answer
  [...$("opts").children].forEach((option) => {
    option.disabled = true;

    if (Number(option.dataset.index) === question.answer) {
      option.classList.add("ok");
    }
  });

  // Highlight incorrect selected answer
  if (!isCorrect) {
    button.classList.add("no");
  }

  $("exp").textContent = isCorrect
    ? "Correct answer!"
    : `Incorrect! Correct answer: ${question.options[question.answer]}`;

  $("exp").classList.remove("hide");
  $("next").classList.remove("hide");
}

// Next question / Show result
function next() {
  i++;

  if (i < Q.length) {
    render();
  } else {
    show("end");

    $("sc").textContent = `${score} / ${Q.length}`;

    const percentage = (score / Q.length) * 100;

    $("msg").textContent =
      percentage >= 80
        ? "Excellent work!"
        : percentage >= 50
          ? "Good effort! Review your mistakes and try again."
          : "Keep practicing. You will improve!";
  }
}

// Button events
$("go").onclick = start;
$("next").onclick = next;
$("again").onclick = start;
$("home").onclick = () => show("start");
