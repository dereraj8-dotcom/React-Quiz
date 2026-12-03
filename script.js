const D = [
  // 1. React Fundamentals
  { id: 1, question: "What is React?", options: ["Library", "Programming language", "Database", "Operating system"], answer: 0 },
  { id: 2, question: "Who developed React?", options: ["Google", "Facebook (Meta)", "Microsoft", "Amazon"], answer: 1 },
  { id: 3, question: "React is mainly used for?", options: ["Backend development", "Database management", "Building user interfaces", "Operating systems"], answer: 2 },
  { id: 4, question: "Which language is commonly used with React?", options: ["Java", "Python", "JavaScript", "C++"], answer: 2 },
  { id: 5, question: "What is the latest common way to create a React project?", options: ["Vite", "Notepad", "JDK", "MySQL"], answer: 0 },

  // 2. JSX
  { id: 6, question: "What does JSX stand for?", options: ["Java Syntax Extension", "JavaScript XML", "Java XML", "JavaScript Extra"], answer: 1 },
  { id: 7, question: "Can browsers directly understand JSX?", options: ["Yes", "No", "Only Chrome", "Only Firefox"], answer: 1 },
  { id: 8, question: "Which syntax is used to embed JavaScript expressions in JSX?", options: ["()", "{}", "[]", "<>"], answer: 1 },
  { id: 9, question: "How many parent elements can JSX return directly?", options: ["One", "Two", "Three", "Unlimited"], answer: 0 },
  { id: 10, question: "Which is a valid JSX self-closing element?", options: ["<img>", "<img />", "<img></img/>", "<img//>"], answer: 1 },

  // 3. Components
  { id: 11, question: "What is a React component?", options: ["A database", "A reusable UI building block", "A CSS property", "A browser"], answer: 1 },
  { id: 12, question: "Which component name convention is recommended?", options: ["lowercase", "UPPERCASE", "PascalCase", "snake_case"], answer: 2 },
  { id: 13, question: "Which is a valid functional component?", options: ["function Welcome() { return <h1>Hello</h1>; }", "component Welcome() {}", "create Welcome() {}", "Welcome = component;"], answer: 0 },
  { id: 14, question: "How do you use a component named Header?", options: ["<header>", "<Header />", "Header()", "<component Header>"], answer: 1 },
  { id: 15, question: "What is the main benefit of components?", options: ["Reusability", "Slower rendering", "More HTML files", "Database storage"], answer: 0 },

  // 4. Props
  { id: 16, question: "What are props in React?", options: ["Internal state", "Data passed to components", "CSS styles", "Events only"], answer: 1 },
  { id: 17, question: "Are props read-only?", options: ["Yes", "No", "Only in class components", "Only in functions"], answer: 0 },
  { id: 18, question: "How do you pass a prop to a component?", options: ["<User name='Raj' />", "<User props='Raj' />", "User.name='Raj'", "<User->Raj</User>"], answer: 0 },
  { id: 19, question: "How can a functional component receive props?", options: ["Using arguments only", "Using props parameter", "Using CSS", "Using HTML"], answer: 1 },
  { id: 20, question: "What is prop drilling?", options: ["Passing props through multiple component levels", "Deleting props", "Styling components", "Creating routes"], answer: 0 },

  // 5. State Management
  { id: 21, question: "Which hook is used to manage state?", options: ["useEffect", "useState", "useRef", "useMemo"], answer: 1 },
  { id: 22, question: "What does useState return?", options: ["Only a value", "An array containing state and setter", "An object", "A function only"], answer: 1 },
  { id: 23, question: "Which function updates state?", options: ["setStateValue", "update()", "The setter returned by useState", "render()"], answer: 2 },
  { id: 24, question: "Does changing state trigger a re-render?", options: ["Yes", "No", "Only once", "Never"], answer: 0 },
  { id: 25, question: "What is the initial state in useState(0)?", options: ["null", "1", "0", "undefined"], answer: 2 },

  // 6. Event Handling
  { id: 26, question: "How do you handle a click event in React?", options: ["onclick", "onClick", "clickEvent", "on-click"], answer: 1 },
  { id: 27, question: "How do you pass a function to onClick?", options: ["onClick={handleClick}", "onClick='handleClick'", "onClick(handleClick)", "click={handleClick}"], answer: 0 },
  { id: 28, question: "Which event handles input changes?", options: ["onClick", "onChange", "onSubmit", "onLoad"], answer: 1 },
  { id: 29, question: "What is event handling used for?", options: ["Responding to user actions", "Creating databases", "Installing React", "Writing CSS"], answer: 0 },
  { id: 30, question: "How do you prevent a form's default submission behavior?", options: ["event.stop()", "event.preventDefault()", "event.cancel()", "event.remove()"], answer: 1 },

  // 7. Conditional Rendering
  { id: 31, question: "What is conditional rendering?", options: ["Rendering UI based on conditions", "Rendering CSS only", "Deleting components", "Creating databases"], answer: 0 },
  { id: 32, question: "Which operator is commonly used for conditional rendering?", options: ["+", "&&", "%", "==="], answer: 1 },
  { id: 33, question: "Which operator can choose between two JSX outputs?", options: ["Ternary operator", "Addition operator", "Modulo operator", "Assignment operator"], answer: 0 },
  { id: 34, question: "What does condition && <Component /> mean?", options: ["Render component if condition is true", "Always render component", "Delete component", "Create a new route"], answer: 0 },
  { id: 35, question: "Which statement can return early from a component?", options: ["if statement", "for loop", "switch only", "CSS rule"], answer: 0 },

  // 8. Lists and Keys
  { id: 36, question: "Which method is commonly used to render arrays?", options: ["filter()", "map()", "reduce()", "push()"], answer: 1 },
  { id: 37, question: "Why are keys used when rendering lists?", options: ["To identify list items", "To add CSS", "To create events", "To connect APIs"], answer: 0 },
  { id: 38, question: "Which key is generally recommended?", options: ["Random number", "Unique ID", "Array length", "CSS class"], answer: 1 },
  { id: 39, question: "What happens if list items have no keys?", options: ["React may show a warning", "Application always crashes", "CSS is removed", "Browser closes"], answer: 0 },
  { id: 40, question: "Can the array index be used as a key?", options: ["Yes, in some cases", "Never under any circumstances", "Only for images", "Only for forms"], answer: 0 },

  // 9. React Hooks
  { id: 41, question: "What are React Hooks?", options: ["Functions that let components use React features", "HTML tags", "CSS selectors", "Database commands"], answer: 0 },
  { id: 42, question: "Which hook is used for side effects?", options: ["useState", "useEffect", "useRef", "useContext"], answer: 1 },
  { id: 43, question: "What does an empty dependency array in useEffect mean?", options: ["Run after every render", "Run after the initial mount", "Never run", "Run only on button click"], answer: 1 },
  { id: 44, question: "Which hook provides access to context values?", options: ["useContext", "useState", "useMemo", "useId"], answer: 0 },
  { id: 45, question: "Which hook can store a mutable value without causing a re-render?", options: ["useEffect", "useRef", "useState", "useReducer"], answer: 1 },

  // 10. React Forms
  { id: 46, question: "What is a controlled component?", options: ["A form element controlled by React state", "An uncontrolled HTML page", "A CSS component", "A router"], answer: 0 },
  { id: 47, question: "Which event is commonly used to update input state?", options: ["onChange", "onMouseOver", "onLoad", "onFocus"], answer: 0 },
  { id: 48, question: "Which attribute connects an input to its state value?", options: ["value", "className", "src", "href"], answer: 0 },
  { id: 49, question: "Which event handles form submission?", options: ["onClick", "onSubmit", "onChange", "onInput"], answer: 1 },
  { id: 50, question: "What is the purpose of form validation?", options: ["Check user input", "Change page colors", "Create components", "Install packages"], answer: 0 },

  // 11. React Router
  { id: 51, question: "Which library is commonly used for routing in React?", options: ["React Router", "Express", "Mongoose", "Bootstrap"], answer: 0 },
  { id: 52, question: "Which component defines routes?", options: ["Link", "Routes", "Navigate", "Outlet"], answer: 1 },
  { id: 53, question: "Which component is used for navigation links?", options: ["AnchorLink", "Link", "Route", "Browser"], answer: 1 },
  { id: 54, question: "Which component provides browser-based routing?", options: ["BrowserRouter", "RouterLink", "Switch", "Navigation"], answer: 0 },
  { id: 55, question: "Which hook is used for programmatic navigation?", options: ["useState", "useNavigate", "useEffect", "useParams"], answer: 1 },

  // 12. Context API
  { id: 56, question: "What is Context API used for?", options: ["Sharing data across components", "Creating CSS", "Installing packages", "Building databases"], answer: 0 },
  { id: 57, question: "Which component provides context values?", options: ["Context.Provider", "Context.Consumer only", "BrowserRouter", "Fragment"], answer: 0 },
  { id: 58, question: "Which hook accesses context?", options: ["useContext", "useState", "useEffect", "useRef"], answer: 0 },
  { id: 59, question: "What problem can Context API help reduce?", options: ["Prop drilling", "Compilation", "CSS loading", "API errors"], answer: 0 },
  { id: 60, question: "Can Context API share a theme across components?", options: ["Yes", "No", "Only with class components", "Only with CSS"], answer: 0 },

  // 13. API Integration
  { id: 61, question: "Which method is commonly used to make API requests?", options: ["fetch()", "map()", "push()", "join()"], answer: 0 },
  { id: 62, question: "What does JSON stand for?", options: ["JavaScript Object Notation", "Java Standard Object Network", "JavaScript Online Network", "Java Object Name"], answer: 0 },
  { id: 63, question: "Which hook is commonly used to fetch data after rendering?", options: ["useState", "useEffect", "useRef", "useId"], answer: 1 },
  { id: 64, question: "Which method converts a fetch response into JSON?", options: ["response.json()", "response.textJSON()", "JSON.fetch()", "response.convert()"], answer: 0 },
  { id: 65, question: "What should you handle when fetching API data?", options: ["Loading and error states", "Only CSS", "Only images", "Only routes"], answer: 0 },

  // 14. Advanced React
  { id: 66, question: "What is the Virtual DOM?", options: ["A lightweight representation of the DOM", "A database", "A CSS framework", "A browser extension"], answer: 0 },
  { id: 67, question: "What is reconciliation in React?", options: ["Updating the DOM based on changes", "Installing React", "Creating CSS", "Deleting components"], answer: 0 },
  { id: 68, question: "What is React Fragment used for?", options: ["Grouping elements without an extra DOM element", "Creating routes", "Managing state", "Fetching data"], answer: 0 },
  { id: 69, question: "Which syntax represents a short Fragment?", options: ["<></>", "<Fragment />", "<Group></Group>", "<React>"], answer: 0 },
  { id: 70, question: "What is lifting state up?", options: ["Moving shared state to a common parent", "Moving state to CSS", "Deleting state", "Moving state to HTML"], answer: 0 },

  // 15. State Management Libraries
  { id: 71, question: "Which library is commonly used for global state management?", options: ["Redux", "Bootstrap", "Axios", "React Router"], answer: 0 },
  { id: 72, question: "What does Redux store?", options: ["Application state", "Images", "CSS files", "HTML elements"], answer: 0 },
  { id: 73, question: "Which Redux function creates a store?", options: ["configureStore", "createComponent", "useRoute", "makeState"], answer: 0 },
  { id: 74, question: "What is a reducer?", options: ["A function that calculates the next state", "A CSS file", "A route component", "An HTML element"], answer: 0 },
  { id: 75, question: "Which hook is used to manage complex state with a reducer?", options: ["useReducer", "useEffect", "useRef", "useId"], answer: 0 },

  // 16. Styling in React
  { id: 76, question: "How do you apply CSS classes in JSX?", options: ["class", "className", "cssClass", "styleClass"], answer: 1 },
  { id: 77, question: "How do you apply inline styles in JSX?", options: ['style={{ color: "red" }}', 'style="color:red"', "css='color:red'", "class='red'"], answer: 0 },
  { id: 78, question: "Which library provides ready-made UI components and CSS utilities?", options: ["Bootstrap", "Express", "MongoDB", "Node.js"], answer: 0 },
  { id: 79, question: "Can React use CSS Modules?", options: ["Yes", "No", "Only in Angular", "Only in Vue"], answer: 0 },
  { id: 80, question: "Which property is used to conditionally assign a class?", options: ["className", "href", "src", "key"], answer: 0 },

  // 17. Performance Optimization
  { id: 81, question: "What is React.memo used for?", options: ["Memoizing a component to avoid unnecessary renders", "Fetching data", "Managing routes", "Creating forms"], answer: 0 },
  { id: 82, question: "What is useMemo used for?", options: ["Memoizing calculated values", "Handling clicks", "Creating routes", "Fetching images"], answer: 0 },
  { id: 83, question: "What is useCallback used for?", options: ["Memoizing function references", "Updating CSS", "Creating HTML", "Deleting state"], answer: 0 },
  { id: 84, question: "What is lazy loading in React?", options: ["Loading components when needed", "Loading everything immediately", "Deleting components", "Disabling components"], answer: 0 },
  { id: 85, question: "Which function supports lazy loading of components?", options: ["React.lazy()", "React.load()", "React.fetch()", "React.memo()"], answer: 0 },

  // 18. Testing and Debugging
  { id: 86, question: "Which tool is commonly used for testing React components?", options: ["React Testing Library", "MySQL", "Bootstrap", "Mongoose"], answer: 0 },
  { id: 87, question: "What is debugging?", options: ["Finding and fixing errors", "Writing CSS", "Installing packages", "Creating routes"], answer: 0 },
  { id: 88, question: "Which browser tool helps inspect React components?", options: ["React Developer Tools", "MySQL Workbench", "Git Bash", "Postman"], answer: 0 },
  { id: 89, question: "What does console.log() help with?", options: ["Debugging", "Routing", "Styling", "Deployment"], answer: 0 },
  { id: 90, question: "What is an error boundary used for?", options: ["Catching rendering errors in child components", "Managing CSS", "Fetching API data", "Creating routes"], answer: 0 },

  // 19. Git and Deployment
  { id: 91, question: "Which command starts a Vite development server?", options: ["npm run dev", "npm start server", "npm build", "npm install dev"], answer: 0 },
  { id: 92, question: "Which command creates a production build in Vite?", options: ["npm run build", "npm run dev", "npm install", "npm run test"], answer: 0 },
  { id: 93, question: "Which platform can host a React application?", options: ["Vercel", "Notepad", "MySQL", "JDK"], answer: 0 },
  { id: 94, question: "What is Git used for?", options: ["Version control", "Database management", "CSS styling", "API development"], answer: 0 },
  { id: 95, question: "What is GitHub?", options: ["A platform for hosting Git repositories", "A JavaScript framework", "A database", "A CSS library"], answer: 0 },

  // 20. Practical React
  { id: 96, question: "Which React feature helps create reusable UI?", options: ["Components", "Database", "Server", "Compiler"], answer: 0 },
  { id: 97, question: "Which hook is useful for managing shopping cart state?", options: ["useReducer", "useId", "useRef only", "useEffect only"], answer: 0 },
  { id: 98, question: "Which browser storage can save simple data between sessions?", options: ["localStorage", "useState", "props", "JSX"], answer: 0 },
  { id: 99, question: "Which method converts an object into a JSON string?", options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"], answer: 0 },
  { id: 100, question: "Which method converts a JSON string into a JavaScript object?", options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"], answer: 0 },

  // Additional React Concepts
  { id: 101, question: "What is the purpose of a React key in a list?", options: ["Help React identify changed items", "Style the list", "Submit a form", "Fetch data"], answer: 0 },
  { id: 102, question: "Which component displays nested child routes in React Router?", options: ["Outlet", "Link", "BrowserRouter", "Navigate"], answer: 0 },
  { id: 103, question: "What does useParams() return?", options: ["Route parameters", "Component styles", "Application state", "API responses"], answer: 0 },
  { id: 104, question: "What is the purpose of Suspense in React?", options: ["Show fallback UI while a lazy component loads", "Manage form values", "Create a database", "Handle click events"], answer: 0 },
  { id: 105, question: "Which file commonly contains the root React rendering code in a Vite project?", options: ["main.jsx", "index.css", "package.json", "vite.config.js"], answer: 0 },

  // 21. New Additional Questions
  { id: 106, question: "Which command creates a new Vite project?", options: ["npm start react", "npm create vite@latest", "git create react", "npm install react-app"], answer: 1 },
  { id: 107, question: "Which HTTP method is commonly used to retrieve data from an API?", options: ["POST", "DELETE", "GET", "UPDATE"], answer: 2 },
  { id: 108, question: "Which function is used to create a React Context?", options: ["createContext()", "useContext()", "createState()", "makeContext()"], answer: 0 },
  { id: 109, question: "What does the Navigate component do in React Router?", options: ["Redirects the user to another route", "Creates a component", "Fetches data", "Deletes a route"], answer: 0 },
  { id: 110, question: "Can React Error Boundaries catch errors thrown inside event handlers?", options: ["Yes", "No", "Always", "Only in functional components"], answer: 1 },
  { id: 111, question: "What is the purpose of try...catch in JavaScript?", options: ["To handle runtime exceptions", "To create components", "To style pages", "To navigate routes"], answer: 0 },
  { id: 112, question: "What is the purpose of the .gitignore file?", options: ["To delete files", "To prevent specified files from being tracked by Git", "To create React components", "To install packages"], answer: 1 },
  { id: 113, question: "Which Git command uploads local commits to a remote repository such as GitHub?", options: ["git pull", "git add", "git push", "git status"], answer: 2 },
  { id: 114, question: "What is the purpose of the cleanup function returned by useEffect?", options: ["To remove subscriptions, timers, or other side effects", "To delete components", "To remove CSS", "To stop React"], answer: 0 },

  // ==============================
  // Form assessment: Fundamentals and JSX
  // ==============================
  { id: 115, topic: "Fundamentals and JSX", question: "Which programming style does React primarily use?", options: ["Procedural", "Imperative", "Declarative", "Functional"], answer: 2 },
  { id: 116, topic: "Fundamentals and JSX", question: "Which type of applications is React commonly used for?", options: ["Desktop applications", "Mobile applications", "Multi-page applications", "Single-page applications"], answer: 3 },
  { id: 117, topic: "Fundamentals and JSX", question: "How can you build native mobile applications using React?", options: ["By using React Native to convert JavaScript code into native code for iOS and Android.", "By directly writing native code for each platform.", "By using ReactJS with additional plugins for mobile development.", "By using a separate mobile development framework."], answer: 0 },
  { id: 118, topic: "Fundamentals and JSX", question: "Which company developed React?", options: ["Google", "Facebook", "Microsoft", "Twitter"], answer: 1 },
  { id: 119, topic: "Fundamentals and JSX", question: "Is React a Framework or Library?", options: ["A JavaScript library for building user interfaces", "A CSS framework", "A JavaScript framework for building user interfaces", "A TypeScript library for building UI"], answer: 0 },
  { id: 120, topic: "Fundamentals and JSX", question: "As of June 2024, what is the latest version of React?", options: ["15", "18", "17", "19"], answer: 1 },
  { id: 121, topic: "Fundamentals and JSX", question: "What does React use to efficiently update the UI and increase performance?", options: ["Real DOM", "Virtual DOM", "Shadow DOM", "None of the above"], answer: 1 },
  { id: 122, topic: "Fundamentals and JSX", question: "Virtual DOM is a:", options: ["Database", "Copy of the real DOM in memory", "Browser cache", "CSS styling rule"], answer: 1 },
  { id: 123, topic: "Fundamentals and JSX", question: "In React, Virtual DOM updates are efficient because:", options: ["It reloads the entire page.", "It only updates changed elements.", "It skips diffing.", "It stores data in local storage."], answer: 1 },
  { id: 124, topic: "Fundamentals and JSX", question: "What is tree reconciliation in React?", options: ["A process of optimizing the size of the Virtual DOM tree.", "The process of updating the Real DOM directly.", "The process of comparing the new Virtual DOM tree with the previous one and determining the minimal set of changes needed to update the Real DOM.", "The process of converting JSX syntax into JavaScript code."], answer: 2 },
  { id: 125, topic: "Fundamentals and JSX", question: "What is the purpose of index.html in a React project?", options: ["It contains the initial HTML content and a root element where the React application will be mounted.", "It contains the styles for the React application.", "It is used to configure the project settings.", "It defines the routes for the React application."], answer: 0 },
  { id: 126, topic: "Fundamentals and JSX", question: "JSX stands for __________.", options: ["JSON XML", "JavaScript XML", "JSON", "JavaScript and React"], answer: 1 },
  { id: 127, topic: "Fundamentals and JSX", question: "JSX is best described as:", options: ["A syntax extension for JavaScript", "A CSS preprocessor", "A browser API", "A database query language"], answer: 0 },
  { id: 128, topic: "Fundamentals and JSX", question: "How does JSX handle HTML attributes?", options: ["HTML attributes in JSX must be enclosed in double quotes.", "HTML attributes in JSX must be enclosed in single quotes.", "HTML attributes in JSX are written similar to HTML, using camelCase for attribute names.", "HTML attributes in JSX are not supported."], answer: 2 },
  { id: 129, topic: "Fundamentals and JSX", question: "What is the role of a JSX preprocessor like Babel in React development?", options: ["To optimize JSX code for better performance.", "To validate JSX syntax for errors and warnings.", "To enforce strict typing in JSX code.", "To convert JSX syntax into standard JavaScript that browsers can understand."], answer: 3 },
  { id: 130, topic: "Fundamentals and JSX", question: "JSX is converted to JavaScript using:", options: ["Webpack", "Vite", "Babel", "ESLint"], answer: 2 },
  { id: 131, topic: "Fundamentals and JSX", question: "What happens if JSX is written without Babel?", options: ["It runs normally in all browsers.", "It throws an error since browsers don't understand JSX.", "It gets auto-converted by React.", "It becomes HTML directly."], answer: 1 },
  { id: 132, topic: "Fundamentals and JSX", question: "JSX must return:", options: ["Multiple top-level elements", "A single parent element", "Only HTML tags", "Only plain strings"], answer: 1 },
  { id: 133, topic: "Fundamentals and JSX", question: "Which of the following is an advantage of JSX?", options: ["Works directly in browsers without compilation", "Makes code more readable and less error-prone", "Replaces HTML entirely", "Eliminates JavaScript usage"], answer: 1 },
  { id: 134, topic: "Fundamentals and JSX", question: "A component returns two adjacent <div> elements without a wrapper (no parent element). What is the output?", options: ["Hello World 1", "Hello World 2", "Hello World 1 Hello World 2", "Error"], answer: 3 },

  // Components, Props and State
  { id: 135, topic: "Components, Props and State", question: "What are the two primary types of components in React?", options: ["Class components and functional components", "Static components and dynamic components", "UI components and logic components", "Container components and presentational components"], answer: 0 },
  { id: 136, topic: "Components, Props and State", question: "In a React counter app, where should you initialize the counter state?", options: ["In the render() method", "In the constructor method using this.state", "In a separate file called state.js", "In the parent component's state"], answer: 1 },
  { id: 137, topic: "Components, Props and State", question: "How do you initialize the state in a functional component using hooks?", options: ["this.state = { count: 0 }", "const [count, setCount] = useState(0)", "state = { count: 0 }", "this.setState({ count: 0 })"], answer: 1 },
  { id: 138, topic: "Components, Props and State", question: "How do you decrement the counter value in React?", options: ["By directly modifying the state using this.state.counter--.", "By calling this.setState({ counter: this.state.counter - 1 }).", "By using the useState hook with a decrement function.", "By passing the counter value as a prop to a child component and decrementing it there."], answer: 2 },
  { id: 139, topic: "Components, Props and State", question: "What is the recommended approach for updating the counter value in React?", options: ["Directly modifying the state without using setState().", "Using the setState() method with a callback function to ensure the latest state value is used.", "Using global variables to store the counter value.", "Using props to pass the counter value between components."], answer: 1 },
  { id: 140, topic: "Components, Props and State", question: "What event handler is commonly used to increment the counter value in React?", options: ["onClick", "onIncrement", "onCountChange", "onClick={() => this.incrementCounter()}"], answer: 0 },
  { id: 141, topic: "Components, Props and State", question: "Can you modify the value of props inside a component?", options: ["Yes, props can be modified directly within the component.", "No, props are immutable and cannot be modified inside a component.", "Yes, props can be modified using the setState method.", "No, props can only be modified by the parent component."], answer: 1 },
  { id: 142, topic: "Components, Props and State", question: "What is the purpose of props in React components?", options: ["Props are used for component styling.", "Props are used for managing component state.", "Props are used for passing data from parent components to child components.", "Props are used for defining component methods."], answer: 2 },
  { id: 143, topic: "Components, Props and State", question: "What does \"props\" stand for in React?", options: ["Properties", "Proposals", "Providers", "Processes"], answer: 0 },
  { id: 144, topic: "Components, Props and State", question: "How do you pass props to a class component in React?", options: ["By using the props keyword followed by the prop name.", "By defining props as an argument in the constructor method.", "Props are automatically available in the component and accessed using this.props.", "By passing props as arguments to the render() method."], answer: 2 },
  { id: 145, topic: "Components, Props and State", question: "How do you access the name prop in a functional component?", options: ["function MyComponent(props) { return <div>{props.name}</div>; }", "function MyComponent(props) { return <div>{name}</div>; }", "function MyComponent() { return <div>{props.name}</div>; }", "function MyComponent() { return <div>{this.props.name}</div>; }"], answer: 0 },
  { id: 146, topic: "Components, Props and State", question: "How can you pass a prop called name with the value \"John\" from a parent component to a child component?", options: ["<ChildComponent name=\"John\" />", "<ChildComponent props=\"John\" />", "<ChildComponent {name: \"John\"} />", "<ChildComponent>name=\"John\"</ChildComponent>"], answer: 0 },
  { id: 147, topic: "Components, Props and State", question: "What is the main difference between useState and props?", options: ["Props are mutable, state is immutable.", "useState stores internal data, props are external.", "Both behave the same.", "Props are used only in class components."], answer: 1 },
  { id: 148, topic: "Components, Props and State", question: "What happens when a state value changes using useState?", options: ["The page reloads.", "The component re-renders.", "The DOM is reset.", "Nothing happens."], answer: 1 },
  { id: 149, topic: "Components, Props and State", question: "How do you update state based on props changes in a class component?", options: ["componentDidMount", "componentWillReceiveProps", "componentDidUpdate", "shouldComponentUpdate"], answer: 2 },

  // JavaScript and Conditional Rendering
  { id: 150, topic: "JavaScript and Conditional Rendering", question: "What is the result of the expression true || false?", options: ["false", "true", "null", "undefined"], answer: 1 },
  { id: 151, topic: "JavaScript and Conditional Rendering", question: "What is the purpose of the ternary operator in conditional rendering?", options: ["To combine multiple conditions for rendering components.", "To evaluate a condition and return one of two values based on the result.", "To compare two values and determine their equality.", "To iterate over an array and render components for each item."], answer: 1 },
  { id: 152, topic: "JavaScript and Conditional Rendering", question: "What is the syntax for using the ternary operator in JSX?", options: ["condition ? <Component1 /> : <Component2 />", "<Component1 /> : <Component2 /> ? condition", "<Component1 /> ? condition : <Component2 />", "condition ? Component1 : Component2"], answer: 0 },
  { id: 153, topic: "JavaScript and Conditional Rendering", question: "How do you use a ternary operator within JSX to render Profile if isLoggedIn is true, and Login if false?", options: ["{isLoggedIn ? <Profile /> && <Login />}", "{isLoggedIn && <Profile /> || <Login />}", "{isLoggedIn ? <Profile /> : <Login />}", "{isLoggedIn : <Profile /> ? <Login />}"], answer: 2 },
  { id: 154, topic: "JavaScript and Conditional Rendering", question: "How can you use the ternary operator to conditionally apply styles in React components?", options: ["By using conditional statements within the component's render() method.", "By defining separate CSS classes for each condition and applying them using className.", "By directly modifying the inline style object within JSX.", "By using the style prop with a ternary operator directly within JSX."], answer: 1 },
  { id: 155, topic: "JavaScript and Conditional Rendering", question: "What will be the result of the expression: true || false && false?", options: ["true", "false", "true && false", "false || false"], answer: 0 },
  { id: 156, topic: "JavaScript and Conditional Rendering", question: "How does short-circuiting work in React?", options: ["It allows React components to skip rendering certain elements based on a condition.", "It speeds up the rendering process by skipping the reconciliation phase.", "It enables React components to evaluate multiple conditions simultaneously.", "It forces React components to render all elements regardless of any conditions."], answer: 0 },
  { id: 157, topic: "JavaScript and Conditional Rendering", question: "Render SpecialOffer if isEligible is true, otherwise render nothing. Which approach implements this using short-circuit evaluation?", options: ["{isEligible && <SpecialOffer />}", "{isEligible || <SpecialOffer />}", "{isEligible ? <SpecialOffer /> : null}", "{isEligible ? null : <SpecialOffer />}"], answer: 0 },
  { id: 158, topic: "JavaScript and Conditional Rendering", question: "If isLoggedIn is false, what does {isLoggedIn ? \"Welcome\" : \"Please log in\"} render?", options: ["\"Welcome\"", "\"Please log in\"", "Nothing", "Error"], answer: 1 },
  { id: 159, topic: "JavaScript and Conditional Rendering", question: "How do you conditionally render a component in React?", options: ["By using JavaScript expressions within curly braces {} in JSX.", "By defining multiple components for each possible condition and rendering them conditionally.", "By using the switch statement within the component's render() method.", "By using the if statement directly within the JSX."], answer: 0 },
  { id: 160, topic: "JavaScript and Conditional Rendering", question: "Which is NOT a method for conditional rendering in React?", options: ["if-else statements", "Ternary operators", "Logical &&", "Switch-case inside JSX"], answer: 3 },
  { id: 161, topic: "JavaScript and Conditional Rendering", question: "Which pattern is best to render a component only when two conditions are true?", options: ["Nested ternary operators", "condition1 && condition2 && <Component />", "Multiple useState hooks", "A switch statement"], answer: 1 },
  { id: 162, topic: "JavaScript and Conditional Rendering", question: "Which JavaScript method is commonly used to render lists in React?", options: ["forEach()", "map()", "filter()", "reduce()"], answer: 1 },
  { id: 163, topic: "JavaScript and Conditional Rendering", question: "Keys in React lists are mainly used to:", options: ["Encrypt user data", "Style list items", "Identify items for efficient updates", "Bind events to items"], answer: 2 },

  // Hooks and useEffect
  { id: 164, topic: "Hooks and useEffect", question: "Which hook allows managing state in functional components?", options: ["useEffect", "useState", "useMemo", "useRef"], answer: 1 },
  { id: 165, topic: "Hooks and useEffect", question: "Which of the following syntax on useState is right?", options: ["var {{count,setCount}} = useState(0);", "var {count,setCount} = useState(0);", "var [count,setCount] = useState(0);", "var (count,setCount) = useState(0);"], answer: 2 },
  { id: 166, topic: "Hooks and useEffect", question: "What is the purpose of the useEffect() hook in React JS?", options: ["To update the state of a component", "To render a component to the DOM", "To manage data within a component", "To perform an action after a component has been rendered to the DOM"], answer: 3 },
  { id: 167, topic: "Hooks and useEffect", question: "Which React Hook is used to handle side effects?", options: ["useState", "useEffect", "useReducer", "useMemo"], answer: 1 },
  { id: 168, topic: "Hooks and useEffect", question: "Which of the following is considered a side effect in React?", options: ["Rendering JSX", "Updating state", "Fetching data from an API", "Returning JSX"], answer: 2 },
  { id: 169, topic: "Hooks and useEffect", question: "When calling an API in a React application, what technique can handle loading states and errors?", options: ["Using conditional rendering based on the API response status code.", "Utilizing the useEffect hook to manage loading and error states.", "Wrapping the API call in a try-catch block to handle errors.", "Implementing a loading spinner and error message component."], answer: 1 },
  { id: 170, topic: "Hooks and useEffect", question: "In a React class component, what method is typically used to update state after fetching data from an API?", options: ["componentDidMount", "forceUpdate", "componentDidUpdate", "setState"], answer: 3 },
  { id: 171, topic: "Hooks and useEffect", question: "How would you ensure an effect runs only once after the initial render using useEffect?", options: ["Use an empty dependency array ([]).", "Use a dependency array with the value null.", "Use a dependency array with the value undefined.", "Omit the dependency array."], answer: 0 },
  { id: 172, topic: "Hooks and useEffect", question: "What does an empty dependency array ([]) in useEffect mean?", options: ["Effect never runs", "Effect runs only once", "Effect runs on every render", "Effect runs only on unmount"], answer: 1 },
  { id: 173, topic: "Hooks and useEffect", question: "What happens if you don't include a dependency array in useEffect?", options: ["Runs only once", "Runs only when state changes", "Runs after every render", "Never runs"], answer: 2 },
  { id: 174, topic: "Hooks and useEffect", question: "What happens if you omit the dependency array in useEffect when you have a variable used inside the effect?", options: ["The effect will not run.", "The effect will run only once.", "The effect may reference stale or outdated values.", "The effect will cause a memory leak."], answer: 2 },
  { id: 175, topic: "Hooks and useEffect", question: "How would you run an effect only when isLoading changes using useEffect?", options: ["Pass an empty dependency array ([]).", "Pass a dependency array with isLoading.", "Use a conditional statement inside the effect.", "Use a separate useEffect hook for isLoading."], answer: 1 },
  { id: 176, topic: "Hooks and useEffect", question: "In a component with useEffect(() => { document.title = `Count: ${count}`; }, [count]);, what effect does the hook have?", options: ["It updates the document title with the current count whenever the component mounts.", "It updates the document title with the current count whenever the count state changes.", "It increments the count state by 1 every time the component renders.", "It increments the count state by 1 every time the Increment button is clicked."], answer: 1 },
  { id: 177, topic: "Hooks and useEffect", question: "What is a common side-effect scenario in React when using useEffect?", options: ["Memory leaks", "Infinite loop", "Unnecessary re-renders", "State mutations"], answer: 0 },
  { id: 178, topic: "Hooks and useEffect", question: "In React, when is the cleanup function returned by useEffect executed?", options: ["When the component is mounted.", "When the component's state changes.", "When the component is unmounted.", "When the component is re-rendered."], answer: 2 },
  { id: 179, topic: "Hooks and useEffect", question: "Why is cleanup in useEffect important?", options: ["To optimize JSX rendering", "To prevent memory leaks", "To improve CSS styling", "To stop state updates"], answer: 1 },

  // Forms
  { id: 180, topic: "Forms", question: "Which event handler is commonly used to handle changes to controlled inputs?", options: ["onClick", "onChange", "onSubmit", "onInput"], answer: 1 },
  { id: 181, topic: "Forms", question: "What is a controlled input in React?", options: ["An input element whose value is controlled by React state.", "An input element that does not have an associated state in React.", "An input element that relies solely on the DOM for its value management.", "An input element that is disabled and cannot be changed by the user."], answer: 0 },
  { id: 182, topic: "Forms", question: "What is an uncontrolled input in React?", options: ["An input element whose value is controlled by React state.", "An input element that does not have an associated state in React.", "An input element that relies solely on the DOM for its value management.", "An input element that is disabled and cannot be changed by the user."], answer: 2 },
  { id: 183, topic: "Forms", question: "Which of the following is true about controlled vs uncontrolled components?", options: ["Controlled inputs rely on DOM values.", "Uncontrolled inputs use React state.", "Controlled inputs rely on React state; uncontrolled rely on DOM.", "Both work the same way in React."], answer: 2 },
  { id: 184, topic: "Forms", question: "What is the primary advantage of using controlled inputs in React?", options: ["Controlled inputs are simpler to implement and require less code.", "Controlled inputs provide better performance compared to uncontrolled inputs.", "Controlled inputs offer more flexibility and control over input behavior.", "Controlled inputs improve accessibility for users with disabilities."], answer: 2 },
  { id: 185, topic: "Forms", question: "When should you use controlled inputs in React?", options: ["When the input values need to be controlled and synchronized with React state.", "When the input values are static and do not change over time.", "When the input values are managed directly by the DOM.", "When you want to disable user input for certain input fields."], answer: 0 },
  { id: 186, topic: "Forms", question: "What happens if you don't use onChange in a controlled input?", options: ["The input becomes read-only", "The input becomes uncontrolled", "The form breaks", "Nothing changes"], answer: 0 },
  { id: 187, topic: "Forms", question: "What is the purpose of the value attribute in HTML input elements?", options: ["It sets the initial value of the input field.", "It defines a default style for the input field.", "It specifies the minimum value allowed for numeric input fields.", "It prevents the user from changing the input value."], answer: 0 },
  { id: 188, topic: "Forms", question: "How can you manage multiple input fields in a React component?", options: ["By creating separate state variables for each input field.", "By using a single state variable to manage an array of input field values.", "By directly modifying the input field values using JavaScript.", "By using the defaultValue attribute to initialize the input field values."], answer: 0 },
  { id: 189, topic: "Forms", question: "What pattern is used when updating multiple input fields dynamically in React forms?", options: ["Controlled reset pattern", "Dynamic key update pattern", "Single state reuse", "Shallow copy update"], answer: 3 },
  { id: 190, topic: "Forms", question: "Which React hook is commonly used to manage form input values?", options: ["useMemo", "useState", "useEffect", "useReducer"], answer: 1 },
  { id: 191, topic: "Forms", question: "What happens when useRef is applied to an input field?", options: ["It makes it a controlled input.", "It provides direct access to the DOM element.", "It automatically validates the field.", "It resets the form."], answer: 1 },
  { id: 192, topic: "Forms", question: "Which input type is managed by the DOM with ref in React?", options: ["Controlled input", "Uncontrolled input", "PureComponent input", "Functional input"], answer: 1 },
  { id: 193, topic: "Forms", question: "Which method prevents page reload on form submission?", options: ["stopReload()", "preventReload()", "e.preventDefault()", "stopPropagation()"], answer: 2 },
  { id: 194, topic: "Forms", question: "If a form has both controlled and uncontrolled inputs, which issue is most likely?", options: ["The form cannot be submitted.", "Inconsistent state handling and validation problems.", "The page reloads automatically.", "The form won't render."], answer: 1 },
  { id: 195, topic: "Forms", question: "In React, form values are usually managed with:", options: ["CSS", "JavaScript state", "HTML only", "APIs"], answer: 1 },
  { id: 196, topic: "Forms", question: "What is the advantage of using controlled inputs?", options: ["They reduce JavaScript code.", "They allow easy validation and resetting.", "They don't need onChange.", "They are faster than uncontrolled inputs."], answer: 1 },

  // React Router
  { id: 197, topic: "React Router", question: "Which package is commonly used in React applications to handle client-side routing?", options: ["React Router DOM", "Bootstrap", "Redux", "Axios"], answer: 0 },
  { id: 198, topic: "React Router", question: "Which of the following packages is commonly used to implement routing in React applications?", options: ["react-navigation", "react-router", "react-routing", "react-router-dom"], answer: 3 },
  { id: 199, topic: "React Router", question: "Which component should wrap the app to enable routing?", options: ["<RouterProvider>", "<BrowserRouter>", "<ReactRouter>", "<RoutesProvider>"], answer: 1 },
  { id: 200, topic: "React Router", question: "In React Router DOM, what is the purpose of the Route component?", options: ["It defines the structure and layout of a specific route in the application.", "It handles HTTP requests and responses for server-side routing.", "It renders a specific component when the current URL matches the path specified in the Route component.", "It provides navigation links for the user to switch between different pages in the application."], answer: 2 },
  { id: 201, topic: "React Router", question: "How does React Router DOM handle navigation between pages in a Single Page Application?", options: ["By reloading the entire page for each navigation.", "By intercepting URL changes and rendering the appropriate components without reloading the page.", "By using AJAX requests to fetch new page content from the server.", "By preloading all pages and assets on initial load."], answer: 1 },
  { id: 202, topic: "React Router", question: "What is the primary advantage of using React Router DOM in a React application?", options: ["It reduces the number of HTTP requests required to navigate between pages.", "It simplifies the implementation of Single Page Applications (SPAs) by handling routing logic.", "It improves the performance of the application by preloading assets for faster navigation.", "It enables server-side rendering for better SEO optimization."], answer: 1 },
  { id: 203, topic: "React Router", question: "What is the main purpose of routing in React?", options: ["To style components", "To move between pages without reloading the browser", "To optimize performance using keys", "To manage component props"], answer: 1 },
  { id: 204, topic: "React Router", question: "What is the purpose of the useParams hook in React Router?", options: ["To update the state of a component.", "To access the URL parameters of the current route.", "To render a component to the DOM.", "None of the above."], answer: 1 },
  { id: 205, topic: "React Router", question: "How would you access the productId parameter in the ProductDetails component?", options: ["const { productId } = useNavigate();", "const { productId } = useRouteMatch();", "const { productId } = useParams();", "const { productId } = useDispatch();"], answer: 2 },
  { id: 206, topic: "React Router", question: "How can you pass parameters to a route in React Router DOM?", options: ["By using the params prop of the Route component.", "By embedding parameters directly in the URL path.", "By using the query prop of the Link component.", "By passing parameters as props to the component rendered by the Route."], answer: 1 },
  { id: 207, topic: "React Router", question: "Which hook is used to read URL parameters in React Router?", options: ["useRoute()", "useParams()", "useSearchParams()", "useNavigate()"], answer: 1 },
  { id: 208, topic: "React Router", question: "Which of the following is true about query parameters in React Router?", options: ["They can only be read using useParams().", "They can be read using useSearchParams().", "They must always be stored in local storage first.", "They cannot be used in React Router."], answer: 1 },
  { id: 209, topic: "React Router", question: "Which hook allows you to navigate programmatically in React Router?", options: ["useHistory()", "useRoute()", "useNavigate()", "useLocation()"], answer: 2 },
  { id: 210, topic: "React Router", question: "Which tag should you use instead of an anchor tag to avoid full page reloads?", options: ["<Link>", "<Nav>", "<Route>", "<Button>"], answer: 0 },
  { id: 211, topic: "React Router", question: "What is the purpose of the Outlet component in nested routes?", options: ["To style nested components", "To render child routes inside a parent component", "To prevent re-renders", "To act as a fallback for missing routes"], answer: 1 },
  { id: 212, topic: "React Router", question: "What happens if two routes match in React Router?", options: ["Both are rendered together.", "Only the first match is rendered.", "React throws an error.", "The last defined route is chosen."], answer: 1 },
  { id: 213, topic: "React Router", question: "What is the role of the Routes component in React Router DOM?", options: ["It toggles between different routes based on user input.", "It enables nested routing within a React application.", "It ensures that only one matching route is rendered at a time.", "It provides navigation links for the user to navigate between pages."], answer: 2 },

  // Deployment and Environment
  { id: 214, topic: "Deployment and Environment", question: "What is the primary purpose of services like Vercel and Netlify in the context of React applications?", options: ["To provide a database for React applications", "To manage state in React applications", "To deploy and host React applications", "To develop React components"], answer: 2 },
  { id: 215, topic: "Deployment and Environment", question: "How can environment variables be managed securely in a React application deployed on Vercel?", options: ["By storing them in a .env file and committing it to the repository.", "By defining them in the Vercel dashboard under project settings.", "By hardcoding them into the source code.", "By including them in the package.json file."], answer: 1 },
  { id: 216, topic: "Deployment and Environment", question: "Which command is used to build a React application for production?", options: ["npm start", "npm run build", "npm build", "npm deploy"], answer: 1 },
  { id: 217, topic: "Deployment and Environment", question: "After building your React application, which directory contains the static files to be served by the server?", options: ["src", "public", "build", "node_modules"], answer: 2 },

  // Context API
  { id: 218, topic: "Context API", question: "What is React Context used for?", options: ["To manage global state and handle complex state logic.", "To improve performance by reducing the number of re-renders.", "To simplify component communication and data sharing between different parts of the application.", "To enforce strict immutability and data flow patterns in React components."], answer: 2 },
  { id: 219, topic: "Context API", question: "What problem does the Context API mainly solve?", options: ["JSX syntax errors", "Props drilling", "State initialization", "Event bubbling"], answer: 1 },
  { id: 220, topic: "Context API", question: "In props, data flow is:", options: ["Bidirectional", "Unidirectional", "Random", "Circular"], answer: 1 },
  { id: 221, topic: "Context API", question: "In props drilling, what is the issue?", options: ["State is never updated.", "Data is passed through components unnecessarily.", "Components cannot access props.", "useState becomes mandatory."], answer: 1 },
  { id: 222, topic: "Context API", question: "Which of the following is a real-world example of using Context API?", options: ["Showing a static message", "Passing username across deeply nested components", "Updating a single local state", "Rendering conditional UI"], answer: 1 },
  { id: 223, topic: "Context API", question: "When should you use React Context to manage state in a React application?", options: ["When the state needs to be shared between deeply nested components.", "When only a few components need access to the state.", "When the state is simple and doesn't require complex logic.", "When you need fine-grained control over how state updates are propagated."], answer: 0 },
  { id: 224, topic: "Context API", question: "When should you consider using a custom Context Hook in a React application?", options: ["When you need to share state between multiple components without using props drilling.", "When you want to replace Redux or other state management libraries with native React features.", "When you need to manage complex state logic within functional components.", "When you want to optimize performance by minimizing the use of context providers and consumers."], answer: 0 },
  { id: 225, topic: "Context API", question: "What are the two main components of the Context API in React?", options: ["Provider and Consumer", "State and Action", "Container and Renderer", "Controller and Subscriber"], answer: 0 },
  { id: 226, topic: "Context API", question: "What is the purpose of a Provider in React Context?", options: ["To consume context values and make them available to nested components.", "To create a new instance of a context object and provide it to the component tree.", "To manage the state and update the context value for all components within the provider's scope.", "To enforce access control and restrict certain components from accessing context values."], answer: 0 },
  { id: 227, topic: "Context API", question: "What is the purpose of the createContext function in React?", options: ["To create a new React component.", "To define a reducer function for state management.", "To initialize context with a default value.", "To handle side effects in functional components."], answer: 2 },
  { id: 228, topic: "Context API", question: "Which hook is used with the Context API to access data?", options: ["useState", "useEffect", "useContext", "useReducer"], answer: 2 },
  { id: 229, topic: "Context API", question: "Which of the following syntax on useContext is right?", options: ["var [id,name] = useContext(Container);", "var {id,name} = useContext(Container);", "var {{id,name}} = useContext(Container);", "var id = useContext(Container);"], answer: 1 },
  { id: 230, topic: "Context API", question: "Which is a better alternative for large-scale applications than Context API?", options: ["Props", "Redux", "Inline state", "JSX"], answer: 1 },
  { id: 231, topic: "Context API", question: "When should you prefer props over Context API?", options: ["For global authentication", "For small data passing", "For themes", "For user sessions"], answer: 1 },
  { id: 232, topic: "Context API", question: "If Context API updates frequently, what performance issue may arise?", options: ["DOM freeze", "All consuming components re-render", "State loss", "Hook errors"], answer: 1 },

  // Error Boundaries and Performance
  { id: 233, topic: "Error Boundaries and Performance", question: "What is the main purpose of error handling in React?", options: ["To improve UI styling", "To prevent application crashes and improve stability", "To increase CSS performance", "To fetch API data faster"], answer: 1 },
  { id: 234, topic: "Error Boundaries and Performance", question: "Which lifecycle method is used for error handling in React?", options: ["componentDidMount", "componentDidUpdate", "componentWillUnmount", "componentDidCatch"], answer: 3 },
  { id: 235, topic: "Error Boundaries and Performance", question: "Which React feature is used to catch errors in class components?", options: ["useState", "React.memo", "Error Boundaries", "PureComponent"], answer: 2 },
  { id: 236, topic: "Error Boundaries and Performance", question: "Which lifecycle method logs errors in an Error Boundary?", options: ["componentDidMount", "componentDidCatch", "shouldComponentUpdate", "render"], answer: 1 },
  { id: 237, topic: "Error Boundaries and Performance", question: "What is returned by getDerivedStateFromError in an Error Boundary?", options: ["JSX element", "State object with error information", "Props object", "None of the above"], answer: 1 },
  { id: 238, topic: "Error Boundaries and Performance", question: "Which statement is true about error handling in functional components?", options: ["They can use componentDidCatch directly.", "They must be wrapped in class-based Error Boundaries.", "They cannot handle errors at all.", "They use useMemo for error handling."], answer: 1 },
  { id: 239, topic: "Error Boundaries and Performance", question: "What is memoization in React?", options: ["A technique used to optimize the performance of functional components by caching the result of their rendering.", "A technique used to manage state in class components.", "A technique used to style React components.", "A technique used to handle errors in React components."], answer: 0 },
  { id: 240, topic: "Error Boundaries and Performance", question: "Why is memoization important in React applications?", options: ["To make the app more colorful", "To avoid re-computation and unnecessary re-renders", "To increase backend speed", "To automatically fix runtime errors"], answer: 1 },
  { id: 241, topic: "Error Boundaries and Performance", question: "What does React.memo help with?", options: ["API requests", "Preventing unnecessary re-renders", "Error logging", "State management"], answer: 1 },
  { id: 242, topic: "Error Boundaries and Performance", question: "What is the difference between React.memo and useMemo?", options: ["React.memo caches values; useMemo caches components.", "React.memo is for components; useMemo is for values/computations.", "Both are used for API calls.", "Both are only for error handling."], answer: 1 },
  { id: 243, topic: "Error Boundaries and Performance", question: "What comparison does PureComponent perform before re-rendering?", options: ["Deep comparison of state", "Shallow comparison of props and state", "No comparison", "Full DOM comparison"], answer: 1 },
  { id: 244, topic: "Error Boundaries and Performance", question: "If a component wrapped in React.memo always receives new prop references (like objects or arrays), what will happen?", options: ["It will never re-render.", "It will still re-render because props change references.", "It will throw an error.", "It will skip rendering permanently."], answer: 1 }
];

// ==============================
// QUIZ FUNCTIONALITY
// ==============================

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
  "Additional React Concepts",
  "Fundamentals and JSX",
  "Components, Props and State",
  "JavaScript and Conditional Rendering",
  "Hooks and useEffect",
  "Forms",
  "React Router",
  "Deployment and Environment",
  "Context API",
  "Error Boundaries and Performance"
];

// Get category: form questions use their topic; the rest use the id-based mapping
// (capped at index 20 so ids 106+ fall into "Additional React Concepts")
function getCategory(question) {
  if (question.topic) return question.topic;
  return topics[Math.min(Math.floor((question.id - 1) / 5), 20)];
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
const categories = ["All", ...new Set(topics)];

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