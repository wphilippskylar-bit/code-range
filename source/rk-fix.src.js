/* Code Range — Review & Fix track converted to RangeKit parts (5 modules, 5 lessons). Replaces old stages fx1–fx5.
   Original sections via SEC() + callouts and quick checks; parts paired with the existing fix-it code labs. Security content is defensive (find and repair). */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, TR = 'fix';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }

  O('fxw-m1', 'Into unfamiliar code', 'Module 1 combined',
    'You inherit a script that crashes. Put the calm approach in order.',
    [['Reproduce the crash with exact steps and input', 'No reproduction, no proof.'],
     ['Read the error: last line first, then your top frame', 'The message names the problem.'],
     ['Narrate what the failing function is supposed to do', 'Say it in plain words.'],
     ['Trace the real values through it (print or debugger)', 'Expectation vs reality.'],
     ['Isolate the smallest input that still fails', 'Shrink the problem.'],
     ['Make one change, re-run, and confirm', 'One variable at a time.']],
    'Reproduce, read, narrate, trace, isolate, change one thing. Guess-editing is how one bug becomes three.');
  M('fxw-m2', 'Name the bug', 'Module 2 combined',
    'Match each symptom to the usual suspect.', ['off-by-one', 'empty input not handled', 'mutable default / shared state', 'float money rounding', 'wrong starting value', 'integer division'],
    [['The last item in the list is never processed', 'off-by-one', 'range(len(x) - 1) or < instead of <=.'],
     ['average([]) crashes with ZeroDivisionError', 'empty input not handled', 'Edges are where code dies.'],
     ["Customer B's cart already contains customer A's items", 'mutable default / shared state', 'def f(cart=[]) shares one list.'],
     ['An invoice total is $10.01 instead of $10.00', 'float money rounding', 'Use Decimal or integer cents.'],
     ['max_value() returns 0 for a list of negative numbers', 'wrong starting value', 'Start from the first item, not 0.'],
     ['A percentage always comes out as 0', 'integer division', 'Integer ÷ integer in some languages; multiply by 1.0.']],
    'A short list of patterns explains most bugs. Check them first, before anything exotic.');
  M('fxw-m3', 'Red flags in AI-generated code', 'Module 3 combined',
    'Match each red flag to why it matters.', ['misses a requirement', 'breaks on edge cases', 'swallows errors', 'invented API or function', 'security risk'],
    [['The spec said "case-insensitive" but the code compares raw strings', 'misses a requirement', 'Check every line of the spec.'],
     ['Works on 5 items, crashes on an empty list', 'breaks on edge cases', 'Generated code is usually tested on the happy path only.'],
     ['A bare except: pass around the whole function', 'swallows errors', 'Failures become silent wrong answers.'],
     ['Calls requests.get_json(), which does not exist', 'invented API or function', 'Models sometimes invent plausible names.'],
     ['Builds a SQL query with an f-string from user input', 'security risk', 'Injection — use parameters.']],
    'Confident is not correct. Review generated code like a pull request from a new teammate.');
  M('fxw-m4', 'Vulnerability → fix', 'Module 4 combined',
    'Match each security bug to its boring, reliable fix.', ['parameterised query', 'resolve path and check it stays inside the base folder', 'ast.literal_eval / json.loads', 'escape output or use textContent', 'environment variable + secrets module'],
    [['A search builds SQL by concatenating the user\'s text', 'parameterised query', 'Placeholders keep data as data.'],
     ['A download handler opens files using a name from the URL', 'resolve path and check it stays inside the base folder', 'Blocks ../../etc/passwd.'],
     ['A settings parser runs eval() on file contents', 'ast.literal_eval / json.loads', 'Parse data; never execute it.'],
     ['Comments are inserted into the page with innerHTML', 'escape output or use textContent', 'Stops stored XSS.'],
     ['An API key is hardcoded and tokens come from random.random()', 'environment variable + secrets module', 'Keep secrets out of code; use a CSPRNG.']],
    'Every one of these fixes is boring and well known. That is the point: use the standard defence, not a clever one.');
  M('fxw-m5', 'Pick the debugging move', 'Module 5 combined',
    'Pick the best next move for each situation.', ['write a failing test first', 'profile before optimising', 'binary-search the change (bisect)', 'build a lookup dict instead of a nested loop', 'add logging with context'],
    [['A bug report came in; you are about to fix it', 'write a failing test first', 'Proves the bug and guards against regressions.'],
     ['The report is slow and you are not sure why', 'profile before optimising', 'Measure, do not guess.'],
     ['It worked last week; 40 commits have landed since', 'binary-search the change (bisect)', 'Find the commit that broke it.'],
     ['Matching 10,000 orders to 10,000 customers takes minutes', 'build a lookup dict instead of a nested loop', 'O(n²) → O(n).'],
     ['It only fails overnight on the server', 'add logging with context', 'You cannot attach a debugger to last night.']],
    'Method beats intuition: test, measure, bisect, then fix.');

  // ================= Module 1 · Read it =================
  RK.add({ track: TR, id: '1.1', dom: 1, short: "Read code you didn't write", title: 'Understand unfamiliar code and read errors calmly',
    goal: 'Approach unfamiliar code with a repeatable method: narrate and trace it, reproduce and read errors, and isolate problems instead of guess-editing.',
    parts: [
      P('The mindset: narrate and trace', 'Explain code in plain words and trace values through it by hand.',
        SEC('fx1', [0, 1]) + pro("Saying what each line does out loud (rubber-duck debugging) finds a surprising number of bugs before you run anything.") + trap("Reading code you think you understand and skimming the boring lines is exactly where off-by-one bugs hide. Trace with real values."),
        [['What does tracing code mean?', 'Following real values through each line by hand', ['Copying it', 'Deleting comments', 'Running it faster'], 'Expectation vs reality.'],
         ['Why narrate code out loud?', 'It exposes the gap between what you think it does and what it does', ['It runs the code', 'It is required by Python', 'To memorise it'], 'Rubber-duck debugging.']],
        'fx-read'),
      P('Reproduce, read the error, isolate', 'Reproduce a failure reliably, read the error, and isolate the smallest failing case.',
        SEC('fx1', [2, 3]) + pro("Copy the exact error text into your notes or ticket. \"It crashed\" helps nobody; the exception type and line number help everybody.") + trap("Changing several things at once and re-running tells you nothing about which change mattered. Change one thing per run."),
        [['First step when a bug is reported?', 'Reproduce it reliably', ['Rewrite the function', 'Blame the library', 'Add try/except everywhere'], 'No reproduction, no proof of a fix.'],
         ['What is isolating a bug?', 'Shrinking the input or code to the smallest case that still fails', ['Deleting the file', 'Running it on another computer', 'Hiding the error'], 'Smaller problem, clearer cause.']],
        'fx-trace'),
      P('A repeatable way into unfamiliar code', 'Use a fixed routine to understand any new codebase quickly.',
        SEC('fx1', [4]) + pro("On a new job, run the project's tests and read one end-to-end path (a single request or command) before reading anything else. It gives you the map.") + trap("\"Cannot read properties of undefined\" in JavaScript and \"NoneType has no attribute\" in Python mean the same thing: the object to the left of the dot is missing."),
        [['Python says "NoneType has no attribute email". What is wrong?', 'The object you called .email on is None', ['email is misspelled in the database', 'Python is out of date', 'The attribute is private'], 'Look left of the dot.'],
         ['A good first pass on a new codebase is to…', 'Find the entry point and follow one complete path', ['Read every file alphabetically', 'Refactor it', 'Delete unused files'], 'Get the map first.']],
        'fx-js-undefined')
    ],
    wrap: { recap: ['Narrate and trace with real values.', 'Reproduce first; copy the exact error text.', 'Isolate the smallest failing case; change one thing at a time.', 'undefined / NoneType errors: the object left of the dot is missing.'], lab: null } });

  // ================= Module 2 · Fix it =================
  RK.add({ track: TR, id: '2.1', dom: 2, short: 'The usual suspects', title: 'Recognise the common bug patterns and fix them without regressions',
    goal: 'Spot off-by-one errors, missing edge cases, shared mutable state and money rounding bugs, and fix them without breaking anything else.',
    parts: [
      P('The short list and the edges', 'Check the most common bug patterns and the edge cases where code fails.',
        SEC('fx2', [0, 1]) + pro("Keep a personal checklist: empty input, one item, duplicates, negatives, very large values, and the first and last element. Run through it on every function you review.") + trap("A function that works for 3 items can still crash for 0 items or give the wrong answer for 1. Test the edges explicitly."),
        [['Which input most often crashes an average() function?', 'An empty list', ['A list of 10 numbers', 'A list of floats', 'A sorted list'], 'Division by zero.'],
         ['range(len(items) - 1) usually causes…', 'The last item to be skipped (off-by-one)', ['An infinite loop', 'A syntax error', 'Faster code'], 'Off by one.']],
        'fx-average'),
      P('Fix without regressing, and more suspects', 'Fix a bug while protecting existing behaviour, and spot shared-state and money bugs.',
        SEC('fx2', [2, 3]) + pro("Never store money as a float. Use integer cents or <code>decimal.Decimal</code>; finance teams notice a one-cent error immediately.") + trap("A fix that makes the reported case pass but breaks another case is a regression. Run the whole test suite, not just the new test."),
        [['Why is 0.1 + 0.2 a problem for invoices?', 'Floats cannot represent most decimals exactly', ['It is too slow', 'It rounds up always', 'Python forbids it'], 'Use Decimal or cents.'],
         ['What is a regression?', 'Something that used to work breaks after a change', ['A slower program', 'A new feature', 'A type of loop'], 'Run the full suite.']],
        'fx-money')
    ],
    wrap: { recap: ['Check the short list: off-by-one, empty input, wrong starting value, shared state.', 'Edges: empty, one, duplicates, negatives, huge.', 'Money in integer cents or Decimal, never float.', 'Run the whole suite after a fix to catch regressions.'], lab: 'fx-max' } });

  // ================= Module 3 · Review AI code =================
  RK.add({ track: TR, id: '3.1', dom: 3, short: 'Review the vibe-coded draft', title: 'Vet AI-generated code against the spec and the edges, then repair it',
    goal: 'Review generated code with a checklist — requirements, edges, errors, invented APIs and security — and keep control of the workflow.',
    parts: [
      P('Why review, and the checklist', 'Explain why generated code needs review and apply a review checklist.',
        SEC('fx3', [0, 1]) + pro("Paste the original requirements next to the generated code and tick each one off. Missed requirements are the most common problem, and the easiest to catch.") + trap("Code that runs without errors on one example can still be wrong. Generated code is especially good at looking finished."),
        [['Most common problem in AI-generated code?', 'It quietly misses part of the requirements or edge cases', ['Syntax errors everywhere', 'It is always too slow', 'It never runs'], 'Check every requirement.'],
         ['What should you compare generated code against?', 'The full specification and a set of edge-case tests', ['Your memory of the prompt', 'The length of the code', 'Another AI answer only'], 'Spec + tests.']],
        'fx-vibe-price'),
      P('The workflow that keeps you in control', 'Use small prompts, tests and review so generated code stays correct and understood.',
        SEC('fx3', [2]) + '<h3>Spec, test, generate, verify</h3><p>Write the spec and a few tests <em>before</em> asking for code — including the tricky cases (empty input, time zones, retries, rounding). Ask for small functions, not whole programs. Run the tests, read the code until you could explain every line, and only then commit. If you cannot explain a line, you cannot maintain it — ask, rewrite it, or delete it.</p>' +
        pro("Teams that use AI well treat its output exactly like a junior developer's pull request: welcome, often useful, always reviewed.") + trap("Date and time code is a favourite failure point: time zones, daylight saving and month ends. Always include those cases in your tests."),
        [['Best time to write tests for code you will generate?', 'Before generating it', ['After it ships', 'Never — the AI tests it', 'Only if it fails'], 'Tests define correct.'],
         ['You cannot explain a generated line. What do you do?', 'Investigate, rewrite or remove it before committing', ['Commit it anyway', 'Add a comment saying "AI wrote this"', 'Delete the tests'], 'You own what you ship.']],
        'fx-vibe-dates')
    ],
    wrap: { recap: ['Generated code is confident, not necessarily correct.', 'Check requirements, edges, error handling, invented APIs and security.', 'Spec and tests first; small generations; explain every line.', 'Dates, rounding and retries are common failure points.'], lab: 'fx-vibe-retry' } });

  // ================= Module 4 · Security review =================
  RK.add({ track: TR, id: '4.1', dom: 4, short: 'Security review', title: 'Find and fix the security bugs attackers look for in everyday code',
    goal: 'Recognise injection, path traversal, unsafe eval, cross-site scripting and secret-handling bugs, and repair them with the standard defences.',
    parts: [
      P('The review mindset: injection and traversal', 'Find places where untrusted input reaches a query or a file path, and fix them.',
        SEC('fx4', [0]) + '<h3>Follow the input</h3><p>Security review starts with one question: <b>where does untrusted input go?</b> Form fields, URL parameters, file uploads, headers and API bodies are all untrusted. If that input is pasted into a SQL string, an attacker can change the query (SQL injection) — the fix is a parameterised query. If it becomes part of a file path, <code>../../</code> can escape the intended folder (path traversal) — the fix is to resolve the full path and confirm it is still inside the allowed base directory.</p>' +
        pro("When reviewing a pull request, search for <code>execute(</code>, <code>open(</code>, <code>eval(</code>, <code>innerHTML</code> and <code>subprocess</code>. Those are the doors untrusted input walks through.") + trap("Escaping quotes by hand with replace() is not a fix for SQL injection. Use the database driver's placeholders."),
        [['What is the reliable fix for SQL injection?', 'Parameterised queries (placeholders)', ['Removing quotes with replace()', 'Making the input uppercase', 'Limiting input length'], 'Data stays data.'],
         ["A user requests file '../../etc/passwd'. Which bug is this?", 'Path traversal', ['XSS', 'SQL injection', 'Race condition'], 'Escaping the base folder.']],
        'fx-sql'),
      P('Fix it the boring, reliable way', 'Fix XSS, unsafe eval and secret-handling bugs with standard defences.',
        SEC('fx4', [1]) + '<h3>Three more you will see constantly</h3><p><b>Cross-site scripting (XSS):</b> user text inserted into a page as HTML can run script in other users\' browsers. Escape output, or set <code>textContent</code> instead of <code>innerHTML</code>. <b>eval on data:</b> <code>eval()</code> runs whatever it is given; parse data with <code>json.loads</code> or <code>ast.literal_eval</code> instead. <b>Secrets and tokens:</b> keys belong in environment variables or a secret manager, never in code, and security tokens must come from <code>secrets.token_urlsafe()</code>, not <code>random</code>, which is predictable.</p>' +
        pro("These fixes appear in OWASP guidance and in every secure-coding checklist. Knowing them by heart makes you useful in code reviews from day one.") + trap("<code>random</code> is fine for games and shuffling, but predictable. Anything that protects access — reset tokens, session IDs — needs <code>secrets</code>."),
        [['Safer way to show a user comment on a page?', 'Set element.textContent (or escape the HTML)', ['element.innerHTML = comment', 'eval(comment)', 'document.write(comment)'], 'No HTML parsing.'],
         ['Which Python module should generate a password-reset token?', 'secrets', ['random', 'math', 'time'], 'Cryptographically secure.']],
        'fx-xss')
    ],
    wrap: { recap: ['Follow untrusted input to queries, paths, eval and HTML.', 'SQL injection → placeholders; path traversal → resolve and check the base folder.', 'XSS → escape or textContent; eval on data → json.loads / literal_eval.', 'Secrets in environment variables; tokens from secrets, not random.'], lab: 'fx-path' } });

  // ================= Module 5 · Debug like a pro =================
  RK.add({ track: TR, id: '5.1', dom: 5, short: 'Debug like a pro', title: 'Debug methodically, fix performance bugs and pin fixes with tests',
    goal: 'Follow a dependable debugging method, find and fix performance bugs by measuring, and write regression tests that keep bugs fixed.',
    parts: [
      P('The method and performance bugs', 'Debug with a hypothesis-driven method and fix a slow function by measuring first.',
        SEC('fx5', [0, 1]) + pro("Before optimising, time it: <code>time.perf_counter()</code> around the suspect code, or <code>python -m cProfile script.py</code>. The slow part is rarely where you guessed.") + trap("A loop inside a loop over two big lists is O(n²). Building a dict or set once turns lookups into O(1) and minutes into milliseconds."),
        [['What should you do before optimising code?', 'Measure where the time actually goes', ['Rewrite it in another language', 'Add more threads', 'Delete comments'], 'Profile first.'],
         ['Checking "if x in big_list" inside a loop is slow. Better?', 'Convert big_list to a set once, then check membership', ['Sort the list each time', 'Use a while loop', 'Print each check'], 'Sets give O(1) membership.']],
        'fx-perf'),
      P('Tests that pin bugs down', 'Write a regression test that reproduces a bug, then keep it forever.',
        SEC('fx5', [2]) + '<h3>The regression-test habit</h3><p>When a bug is reported: write a test that reproduces it and watch it fail. Fix the code. Watch the test pass. Keep the test. Now the exact bug can never return silently — if someone reintroduces it, the test suite turns red before it reaches users. Name the test after the behaviour (<code>test_total_with_empty_cart_is_zero</code>), not the ticket number, so it still makes sense in two years.</p>' +
        pro("\"Every bug gets a test\" is one of the simplest rules that measurably improves a team's code quality.") + trap("A test that passed before the fix did not reproduce the bug. Make sure you saw it fail."),
        [['Correct order for fixing a reported bug?', 'Failing test → fix → passing test', ['Fix → ship → test later', 'Test → ship → fix', 'Fix only'], 'Red, green, keep.'],
         ['Best name for a regression test?', 'test_total_with_empty_cart_is_zero', ['test_bug_4521', 'test1', 'test_fix'], 'Describe the behaviour.']],
        'fx-regress')
    ],
    wrap: { recap: ['Reproduce, hypothesise, test the hypothesis, change one thing.', 'Profile before optimising; nested loops over big data are O(n²).', 'Use dicts/sets for lookups.', 'Every bug gets a failing test first, then the fix; keep the test.'], lab: 'fx-capstone' } });

  RK.extra(TR, '4.1', [
    ['Which input is untrusted?', 'Everything from users, URLs, headers, files and APIs', ['Only form fields', 'Only file uploads', 'Nothing from logged-in users'], 'Treat all external input as hostile.'],
    ['Where should an API key live?', 'In an environment variable or secret manager', ['Hardcoded in the source', 'In a comment', 'In the README'], 'Never in code.']
  ]);
  RK.extra(TR, '5.1', [
    ['Which command profiles a whole Python script?', 'python -m cProfile script.py', ['python --fast script.py', 'pip profile', 'python -O script.py'], 'Standard-library profiler.'],
    ['Why name tests after behaviour rather than a ticket number?', 'So they still make sense to readers years later', ['Test runners require it', 'It makes them faster', 'Ticket numbers are secret'], 'Readable intent.']
  ]);
})();
