/* Code Range — JavaScript track converted to RangeKit parts (4 modules, 7 lessons). Replaces old stages js1–js7.
   Original sections via SEC() + callouts and quick checks; parts paired with the existing JS code-runner labs. */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, TR = 'js';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }

  M('jsw-m1', 'Pick the JavaScript basics', 'Module 1 combined',
    'Pick the right keyword or operator for each job.', ['const', 'let', '===', 'Number()', 'arrow function', 'template literal', '?? (nullish)'],
    [["A value that will never be reassigned", 'const', 'Default choice.'],
     ["A loop counter that changes", 'let', 'Block-scoped and reassignable.'],
     ["Compare without type coercion", '===', "'5' == 5 is true; '5' === 5 is false."],
     ["Turn the input text '42' into a number", 'Number()', 'Form values are strings.'],
     ["A short callback for map()", 'arrow function', 'x => x * 2'],
     ["Build `Total: $9` with a variable inside", 'template literal', 'Backticks and ${}.'],
     ["Use a default only when the value is null or undefined (0 is valid)", '?? (nullish)', '|| would also replace 0 and empty string.']],
    'const by default, === always, and convert form input before maths.');
  M('jsw-m2', 'Pick the array method', 'Module 2 combined',
    'Pick the method for each data-shaping job.', ['map', 'filter', 'reduce', 'find', 'some', 'sort', 'await Promise.all'],
    [["Turn a list of prices into prices with tax", 'map', 'Same length, transformed.'],
     ["Keep only orders over $100", 'filter', 'Fewer items, unchanged.'],
     ["Add up all order totals", 'reduce', 'Many → one.'],
     ["Get the first user whose id is 7", 'find', 'Returns the item or undefined.'],
     ["Check whether any item is out of stock", 'some', 'true/false, stops early.'],
     ["Order products by price", 'sort', 'Pass a compare function: (a, b) => a.price - b.price.'],
     ["Save ten records at the same time and wait for all of them", 'await Promise.all', 'Parallel, fails fast on the first error.']],
    'map transforms, filter selects, reduce combines. sort mutates and needs a compare function for numbers.');
  M('jsw-m3', 'Closures, this and async', 'Module 3 combined',
    'Pick the concept or tool behind each behaviour.', ['closure', 'arrow function keeps this', '.bind(this)', 'class', 'Promise.all', 'Promise.race', 'try / catch around await', 'Promise.allSettled'],
    [["A counter function that remembers its count between calls", 'closure', 'Inner function keeps outer variables alive.'],
     ["A callback inside a method needs the method's this", 'arrow function keeps this', 'Arrows take this from where they are written.'],
     ["Pass obj.save as a callback without losing obj", '.bind(this)', 'Fixes this permanently.'],
     ["A blueprint for many objects with shared methods", 'class', 'Sugar over prototypes.'],
     ["Fetch five URLs at once and continue when all succeed", 'Promise.all', 'Parallel.'],
     ["Give up on a request after 3 seconds", 'Promise.race', 'Race it against a timeout promise.'],
     ["Handle a rejected await", 'try / catch around await', 'Rejected promises throw at the await.'],
     ["Run ten tasks and report which failed, without stopping at the first error", 'Promise.allSettled', 'Every result, success or failure.']],
    'this is set by how a function is called; closures remember where they were created; await turns rejections into throws.');
  O('jsw-m4', 'Debug the broken page', 'Module 4 combined',
    'Put a calm debugging routine for a broken page in order.',
    [['Reproduce the bug and write down the exact steps', 'If you cannot reproduce it, you cannot prove a fix.'],
     ['Open DevTools and read the first red error in the Console', 'The first error often causes the rest.'],
     ['Click the stack trace to jump to the failing line', 'Read the top frame in your own code.'],
     ['Set a breakpoint and inspect the variables just before the failure', 'See the real values.'],
     ['Check the Network tab for a failed or unexpected API response', 'Bad data in, bad page out.'],
     ['Make the smallest fix and add a test for the case', 'Prevent the regression.'],
     ['Re-run the original steps to confirm the fix', 'Verify, do not assume.']],
    'Reproduce → read the first error → inspect → fix small → test → verify.');

  // ================= Module 1 · Foundations =================
  RK.add({ track: TR, id: '1.1', dom: 1, short: 'Values, functions & control flow', title: 'Write JavaScript with variables, types, functions and control flow',
    goal: 'Declare variables with const and let, work with JavaScript types and equality, write functions, and control flow — avoiding coercion traps.',
    parts: [
      P('Variables, types and equality', 'Declare variables correctly, name the core types, and compare values safely.',
        SEC('js1', [0, 1, 2]) + pro("Use <code>const</code> by default and <code>let</code> only when you reassign. Never use <code>var</code> in new code; its function scoping causes classic loop bugs.") + trap("<code>typeof null</code> is <code>'object'</code> — a 30-year-old bug kept for compatibility. Check for null with <code>=== null</code>."),
        [["What does '5' == 5 evaluate to?", 'true', ['false', 'TypeError', 'undefined'], '== coerces types.'],
         ["Which declaration cannot be reassigned?", 'const', ['let', 'var', 'function'], 'The binding is fixed.']],
        'js-reverse'),
      P('Functions and control flow', 'Write functions (declarations and arrows) and use if, loops and switch.',
        SEC('js1', [3, 4]) + pro("Return early to avoid deep nesting: check the bad cases first and <code>return</code>, then write the happy path flat.") + trap("An arrow function with braces needs an explicit <code>return</code>: <code>x => { x * 2 }</code> returns undefined."),
        [["What does (x => { x * 2 })(3) return?", 'undefined', ['6', '3', 'NaN'], 'Braces need return.'],
         ["What does a function return with no return statement?", 'undefined', ['null', '0', 'An error'], 'Implicit undefined.']],
        'js-fizz'),
      P('Coercion, scope and the gotchas', 'Predict coercion results and scope behaviour that trip up beginners.',
        SEC('js1', [5]) + pro("Convert input explicitly at the edge: <code>const qty = Number(input.value)</code>, then check <code>Number.isNaN(qty)</code>. The rest of your code can then trust the type.") + trap("<code>'2' + 1</code> is <code>'21'</code> but <code>'2' - 1</code> is <code>1</code>. + concatenates if either side is a string."),
        [["What is '3' + 4?", "'34'", ['7', 'NaN', 'TypeError'], 'String concatenation.'],
         ["Best way to test whether a value is NaN?", 'Number.isNaN(value)', ['value === NaN', 'value == NaN', 'typeof value === "NaN"'], 'NaN is not equal to itself.']],
        'jsx-fix-coerce')
    ],
    wrap: { recap: ['const by default, let when reassigning, never var.', '=== avoids coercion; typeof null is "object".', 'Arrow functions with braces need return.', "+ concatenates if either side is a string; convert input with Number() and check Number.isNaN."], lab: 'jsx-tip' } });

  // ================= Module 2 · Arrays, objects & async =================
  RK.add({ track: TR, id: '2.1', dom: 2, short: 'Arrays, objects & async', title: 'Shape data with array methods and objects, and write asynchronous code',
    goal: 'Transform data with map, filter and reduce, work with objects, and move from callbacks to promises and async/await without the common traps.',
    parts: [
      P('Arrays and map / filter / reduce', 'Transform, select and combine arrays with the big three methods.',
        SEC('js2', [0, 1]) + pro("Chain small steps — <code>orders.filter(paid).map(toTotal).reduce(sum, 0)</code> — and name the helper functions. Each step can be tested on its own.") + trap("Always give <code>reduce</code> an initial value. On an empty array, <code>[].reduce((a, b) => a + b)</code> throws a TypeError."),
        [["Which method returns an array of the same length with each item transformed?", 'map', ['filter', 'reduce', 'forEach'], 'One in, one out.'],
         ["What should you always pass as reduce's second argument?", 'An initial value (e.g. 0)', ['The array length', 'A callback', 'Nothing'], 'Empty-array safety.']],
        'js-pipeline'),
      P('Objects and async basics', 'Create and read objects and explain callbacks, promises and async/await.',
        SEC('js2', [2, 3]) + pro("Destructure what you need at the top of a function — <code>const { id, email } = user</code> — so it is obvious which fields the function depends on.") + trap("Code after an <code>await</code> runs later; code after a non-awaited promise call runs immediately, before the result exists."),
        [["What does an async function always return?", 'A promise', ['undefined', 'The value directly', 'A callback'], 'Even if you return a plain value.'],
         ["const { name } = user; does what?", 'Copies user.name into a variable called name', ['Deletes user.name', 'Renames the user object', 'Creates a new user'], 'Destructuring.']],
        'js-project'),
      P('Data shaping and the async traps', 'Group and reshape data and avoid the forEach-with-await and missing-await traps.',
        SEC('js2', [4]) + pro("When saving many items, decide deliberately: <code>for...of</code> with await for one-at-a-time, or <code>Promise.all(items.map(save))</code> for in parallel.") + trap("<code>items.forEach(async item => await save(item))</code> does not wait. forEach ignores the promises, so the function finishes before any save does."),
        [["Why doesn't await inside forEach make the outer function wait?", 'forEach ignores the promises its callback returns', ['await is not allowed there', 'forEach runs in a worker', 'It does wait'], 'Use for...of or Promise.all.'],
         ["Run all saves in parallel and wait for every one:", 'await Promise.all(items.map(save))', ['items.forEach(save)', 'await items.map(save)', 'Promise.race(items)'], 'Collect the promises.']],
        'jsx-fix-await')
    ],
    wrap: { recap: ['map transforms, filter selects, reduce combines (always give an initial value).', 'Destructure the fields a function needs.', 'async functions return promises; await pauses until they settle.', 'forEach does not await — use for...of or Promise.all.'], lab: 'jsx-group' } });

  // ================= Module 3 · Advanced =================
  RK.add({ track: TR, id: '3.1', dom: 3, short: 'Closures, this, prototypes & classes', title: 'Master closures, this, prototypes, classes and modules',
    goal: 'Use closures for private state, predict how this is bound, explain prototypes and classes, and organise code with ES modules.',
    parts: [
      P('Closures and modules', 'Use closures to keep private state and split code into ES modules.',
        SEC('js3', [0, 3]) + pro("Closures power debounce, throttle, memoize and rate limiters — the helpers every front-end and Node codebase has.") + trap("A module's top-level code runs once, the first time it is imported, no matter how many files import it."),
        [["What is a closure?", 'A function that keeps access to variables from where it was created', ['A function that closes the browser', 'A sealed object', 'A finished promise'], 'Lexical scope kept alive.'],
         ["How do you export a function for other files?", 'export function name() {} (or export default)', ['module.share(name)', 'public function name', 'window.export = name'], 'ES modules.']],
        'js-closure'),
      P('this, prototypes and classes', 'Predict this in different calls and build classes that share methods through the prototype.',
        SEC('js3', [1, 2]) + pro("In class methods used as callbacks (event handlers, timers), either bind them in the constructor or define them as arrow-function class fields.") + trap("Passing <code>obj.method</code> as a callback detaches it — inside, <code>this</code> is undefined (strict mode) or the global object."),
        [["What decides the value of this in a normal function?", 'How the function is called', ['Where it is written', 'The file it is in', 'The first argument'], 'Call-site binding.'],
         ["Do arrow functions have their own this?", 'No — they use this from the surrounding scope', ['Yes, always the global object', 'Yes, the arrow itself', 'Only in classes'], 'Lexical this.']],
        'js-class'),
      P('Closures for privacy and keeping this', 'Hide state with closures or private fields and keep this when passing methods around.',
        SEC('js3', [4]) + pro("Modern classes support truly private fields with <code>#</code>: <code>#balance</code> cannot be read or changed from outside the class.") + trap("<code>setTimeout(this.tick, 1000)</code> loses <code>this</code>. Use <code>setTimeout(() => this.tick(), 1000)</code>."),
        [["How do you declare a private field in a class?", '#balance = 0', ['private balance = 0', '_balance = 0 (enforced)', 'static balance = 0'], 'Hash prefix.'],
         ["Which keeps this when scheduling a method?", 'setTimeout(() => this.tick(), 1000)', ['setTimeout(this.tick, 1000)', 'setTimeout(tick, 1000)', 'setTimeout(this, 1000)'], 'Arrow wrapper.']],
        'jsx-fix-this')
    ],
    wrap: { recap: ['Closures keep variables from their creation scope alive.', 'this depends on the call site; arrows inherit this.', 'Classes share methods via the prototype; # makes fields private.', 'ES modules: export/import; top-level code runs once.'], lab: 'jsx-rate' } });

  RK.add({ track: TR, id: '3.2', dom: 3, short: 'Async in depth', title: 'Write reliable asynchronous JavaScript',
    goal: 'Use promises and async/await, choose parallel or sequential execution, handle errors, add timeouts and limit concurrency.',
    parts: [
      P('Promises and async/await', 'Create and consume promises and handle rejections with try/catch.',
        SEC('js4', [0, 1]) + pro("Every await that can fail (network, file, database) needs a plan: try/catch with a useful message, or let it bubble to one place that handles errors.") + trap("An unhandled promise rejection can crash a Node process. Always attach <code>.catch</code> or await inside try/catch."),
        [["How do you handle a rejected await?", 'Wrap it in try/catch', ['Use if/else', 'It cannot fail', 'Add .then only'], 'Rejections throw at await.'],
         ["Which promise states exist?", 'pending, fulfilled, rejected', ['open, closed', 'running, stopped, failed', 'true, false'], 'Settled = fulfilled or rejected.']],
        'js-trycatch'),
      P('Parallel vs sequential and common bugs', 'Decide when to run work in parallel and spot the classic async bugs.',
        SEC('js4', [2, 3]) + pro("Three independent API calls one after another take the sum of their times; with Promise.all they take the longest one. Easy speed win.") + trap("<code>Promise.all</code> rejects as soon as one promise rejects. Use <code>Promise.allSettled</code> when you need every result."),
        [["Three independent 1-second requests with Promise.all take about…", '1 second', ['3 seconds', '0 seconds', '2 seconds'], 'They run together.'],
         ["Which waits for every promise regardless of failures?", 'Promise.allSettled', ['Promise.all', 'Promise.race', 'Promise.any'], 'Full report.']],
        'js-promise'),
      P('Timeouts, races and controlled concurrency', 'Add a timeout to any promise and cap how many tasks run at once.',
        SEC('js4', [4]) + pro("Hitting an API with 500 requests at once triggers rate limits. A small pool that runs 5 at a time is polite and usually just as fast.") + trap("Promise.race with a timeout stops waiting, but the original request keeps running. Use an <code>AbortController</code> to actually cancel fetch."),
        [["What does Promise.race resolve with?", 'The first promise to settle', ['All results', 'The slowest promise', 'Only fulfilled values'], 'First to finish wins.'],
         ["Which actually cancels a fetch request?", 'AbortController', ['Promise.race', 'clearTimeout', 'return'], 'Signals the fetch to stop.']],
        'jsx-timeout')
    ],
    wrap: { recap: ['await inside try/catch; never leave rejections unhandled.', 'Independent work → Promise.all; need every outcome → allSettled.', 'Promise.race + timeout stops waiting; AbortController cancels.', 'Limit concurrency with a small pool.'], lab: 'jsx-pool' } });

  // ================= Module 4 · Expert =================
  RK.add({ track: TR, id: '4.1', dom: 4, short: 'Functional patterns & performance', title: 'Write predictable JavaScript with pure functions, immutability and an eye on performance',
    goal: 'Write pure functions, update data immutably, compose higher-order functions, memoize, and reason about Big-O without obsessing.',
    parts: [
      P('Pure functions, immutability and higher-order functions', 'Write functions with no side effects and update objects and arrays without mutating them.',
        SEC('js5', [0, 2]) + pro("In React and Redux-style code, mutating state in place is the number-one cause of \"the screen did not update\" bugs. Return new objects instead.") + trap("<code>const</code> does not make an object immutable. <code>const user = {}; user.name = 'x'</code> is allowed; only reassigning <code>user</code> is blocked."),
        [["Which creates an updated copy without mutating user?", '{ ...user, name: "Phil" }', ['user.name = "Phil"', 'Object.assign(user, {name:"Phil"})', 'delete user.name'], 'Spread into a new object.'],
         ["What makes a function pure?", 'Same inputs always give the same output, with no side effects', ['It uses arrow syntax', 'It has no parameters', 'It is async'], 'Predictable.']],
        'js-immutable'),
      P('Composition and Big-O awareness', 'Compose array methods into pipelines and spot code that will not scale.',
        SEC('js5', [1, 3]) + pro("A <code>find</code> inside a <code>map</code> over two 10,000-item arrays is 100 million comparisons. Build a <code>Map</code> by id once and look items up instead.") + trap("<code>arr.sort()</code> sorts numbers as strings: <code>[10, 9, 1].sort()</code> gives <code>[1, 10, 9]</code>. Pass <code>(a, b) => a - b</code>."),
        [["What does [10, 9, 1].sort() return?", '[1, 10, 9]', ['[1, 9, 10]', '[10, 9, 1]', 'An error'], 'Default sort is by string.'],
         ["Looking up items by id in a loop over a big array — better structure?", 'A Map (or object) keyed by id', ['A longer array', 'A nested loop', 'A Set of objects'], 'O(1) lookups.']],
        'js-reduce'),
      P('Composition, memoization and avoiding mutation', 'Memoize expensive pure functions and build pipelines with pipe/compose.',
        SEC('js5', [4]) + pro("Memoize only pure, expensive functions with a limited set of inputs. Caching everything is a memory leak in disguise.") + trap("Array methods differ: <code>map</code>, <code>filter</code>, <code>slice</code> return new arrays; <code>sort</code>, <code>reverse</code>, <code>splice</code> mutate. Use <code>toSorted()</code> for a non-mutating sort."),
        [["Which array method mutates the original?", 'sort', ['map', 'filter', 'slice'], 'Use toSorted() for a copy.'],
         ["When is memoization safe?", 'When the function is pure', ['Always', 'When it uses Math.random', 'When it writes to a file'], 'Same input → same output.']],
        'jsx-memo')
    ],
    wrap: { recap: ['Pure functions: same input → same output, no side effects.', 'Update immutably with spread; const does not freeze objects.', 'sort/reverse/splice mutate; numeric sort needs a compare function.', 'Use Maps for lookups; memoize only pure, expensive functions.'], lab: 'jsx-fix-mutate' } });

  RK.add({ track: TR, id: '4.2', dom: 4, short: 'Capstone: store module', title: 'Build a small state store with a clean API',
    goal: 'Encapsulate state behind a small API, design methods that are hard to misuse, add an event system, and test the module.',
    parts: [
      P('Encapsulate state behind an API', 'Hide state inside a module or closure and expose only safe methods.',
        SEC('js6', [0, 1]) + '<h3>Events: telling the world something changed</h3><p>Stores and UI components usually need to announce changes. The <b>event emitter</b> pattern does this: <code>on(event, handler)</code> registers a listener, <code>emit(event, data)</code> calls every listener for that event, and <code>off</code> (or a returned unsubscribe function) removes one. Node\'s <code>EventEmitter</code>, the browser\'s <code>addEventListener</code> and every state library use this shape.</p>' +
        pro("Return an unsubscribe function from <code>subscribe()</code>. Components that forget to unsubscribe are a common memory leak in single-page apps.") + trap("Returning the internal state object directly lets callers mutate it behind your back. Return a copy (or a frozen object)."),
        [["Why return a copy of state from getState()?", 'So callers cannot mutate the store\'s internal data', ['It is faster', 'JavaScript requires it', 'To save memory'], 'Encapsulation.'],
         ["What does emit(event, data) do in an event emitter?", 'Calls every handler registered for that event', ['Deletes the event', 'Registers a handler', 'Sends an HTTP request'], 'Fan-out to listeners.']],
        'jsx-emitter'),
      P('Test it and finish the capstone', 'Test the store module and complete it to a clear specification.',
        SEC('js6', [2, 3]) + '<h3>What to test</h3><p>Test behaviour through the public API only: the initial state, each action changing state as described, subscribers being called with the new state, unsubscribing working, and invalid actions being rejected. If you need to reach into private variables to test something, the API is missing a method.</p>' +
        pro("Write the README example first — three lines showing how someone uses your module. If those three lines are awkward, change the API before you write the code.") + trap("A test that passes before you write the feature is not testing anything. Watch it fail first."),
        [["Which is the best thing to test in a store module?", 'Behaviour through its public methods', ['Private variable names', 'The order of lines in the file', 'How many functions it has'], 'Black-box tests.'],
         ["Why watch a new test fail first?", 'To prove it actually checks the behaviour', ['To slow down development', 'Test runners require it', 'To clear the cache'], 'Red before green.']],
        'js-store')
    ],
    wrap: { recap: ['Keep state private; expose a small, hard-to-misuse API.', 'Event emitter: on, emit, off (or an unsubscribe function).', 'Return copies, never the internal object.', 'Test through the public API and watch new tests fail first.'], lab: null } });

  RK.add({ track: TR, id: '4.3', dom: 4, short: 'Reading & debugging real JavaScript', title: 'Read stack traces, use DevTools, and debug JavaScript in the browser and Node',
    goal: 'Read errors and stack traces, debug with DevTools breakpoints, understand browser versus Node environments and JSON, and review AI-generated JavaScript.',
    parts: [
      P('Errors, stack traces and DevTools', 'Read an error and its stack trace and debug with breakpoints instead of guessing.',
        SEC('js7', [0, 1]) + pro("Use the <code>debugger;</code> statement or a DevTools breakpoint and hover over variables. One paused moment shows more than twenty console.logs.") + trap("\"Cannot read properties of undefined (reading 'name')\" means the thing <em>before</em> <code>.name</code> is undefined — look at the object, not the property."),
        [["\"Cannot read properties of undefined (reading 'id')\" — what is undefined?", "The object you tried to read .id from", ['The id property', 'The function', 'The whole page'], 'Look left of the dot.'],
         ["Which DevTools tab shows failed API calls?", 'Network', ['Elements', 'Sources only', 'Application'], 'Status codes and responses.']],
        'jsx-fix-cart'),
      P('Browser vs Node, JSON and reviewing AI code', 'Explain environment differences, handle JSON safely, and review generated JavaScript.',
        SEC('js7', [2]) + '<h3>Reviewing AI-generated JavaScript</h3><p>Generated JavaScript often looks finished. Check it against the spec line by line: does it handle empty input, missing keys and repeated values? Does it use <code>==</code> where <code>===</code> belongs, mutate its input, or forget to await? Does it insert user text with <code>innerHTML</code> (an XSS risk) where <code>textContent</code> is safe? Then run it against a test with the tricky cases before you ship it.</p>' +
        pro("Wrap <code>JSON.parse</code> of anything from outside (APIs, localStorage, files) in try/catch. One malformed response should not crash the whole page.") + trap("<code>document</code> and <code>window</code> do not exist in Node, and <code>require</code>/<code>fs</code> do not exist in the browser. Know which environment your code runs in."),
        [["Safer way to put user text on a page?", 'element.textContent = text', ['element.innerHTML = text', 'document.write(text)', 'eval(text)'], 'No HTML parsing, no XSS.'],
         ["What can JSON.parse throw on?", 'Malformed JSON text', ['Large numbers only', 'Nothing — it never throws', 'Objects with arrays'], 'Wrap it in try/catch.']],
        'jsx-fix-ai')
    ],
    wrap: { recap: ['Read the error message, then the top stack frame in your own code.', 'Breakpoints and the Network tab beat guessing.', 'Browser has window/document; Node has fs/process.', 'Review AI code for edge cases, ===, mutation, missing await and innerHTML.'], lab: null } });

  RK.extra(TR, '4.3', [
    ["What does the debugger; statement do when DevTools is open?", 'Pauses execution at that line', ['Deletes the variable', 'Logs every variable', 'Nothing in modern browsers'], 'A coded breakpoint.'],
    ["An API returns HTTP 500. Where is the problem most likely?", 'On the server handling the request', ['In your CSS', 'In the browser cache', 'In the HTML'], '5xx = server error.']
  ]);
})();
