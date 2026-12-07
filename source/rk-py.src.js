/* Code Range — Python track converted to RangeKit parts (5 modules, 8 lessons). Replaces old stages py1–py8.
   Original sections via SEC() (filled by build-sec.py) + callouts and quick checks; parts paired with the existing code-runner labs. */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, TR = 'py';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }

  // ---------- module wrap labs ----------
  M('pyw-m1', 'Pick the construct', 'Module 1 combined',
    'For each job, pick the Python construct you would reach for.', ['if / elif / else', 'for loop', 'while loop', 'f-string', 'int()', '==', 'and / or', 'range()'],
    [["Print a different message for scores of 90+, 80+ and below", 'if / elif / else', 'One branch runs, checked top to bottom.'],
     ["Do something once for every item in a list", 'for loop', 'for walks any iterable.'],
     ["Keep asking until the user types quit", 'while loop', 'Unknown number of repeats: loop on a condition.'],
     ["Show a price as $4.50 inside a sentence", 'f-string', "f'{price:.2f}' formats in place."],
     ["Turn the text '42' from input() into a number", 'int()', 'input() always returns a string.'],
     ["Check whether two values are equal", '==', '= assigns; == compares.'],
     ["Require two conditions to both be true", 'and / or', 'and needs both; or needs either.'],
     ["Count 0, 1, 2 … 9", 'range()', 'range(10) stops before 10.']],
    'Most beginner bugs are the wrong construct or = vs ==. Name the job first, then pick the tool.');
  M('pyw-m2', 'Pick the data structure', 'Module 2 combined',
    'Pick the structure or tool that fits each job.', ['list', 'dict', 'set', 'tuple', 'function', 'with open()', 'default None + new list'],
    [["An ordered to-do list you will add to and reorder", 'list', 'Ordered and mutable.'],
     ["Look up a phone number by a person's name", 'dict', 'Key → value lookup in O(1).'],
     ["Remove duplicate email addresses", 'set', 'Sets keep unique values only.'],
     ["A fixed (latitude, longitude) pair that should not change", 'tuple', 'Immutable, ordered.'],
     ["Logic you use in five places", 'function', 'Write it once, call it everywhere.'],
     ["Read a file and make sure it is closed even on error", 'with open()', 'The with block closes the file for you.'],
     ["A function parameter that should start as an empty list each call", 'default None + new list', 'def f(items=None): items = items or [] — never items=[].']],
    'Picking the right structure makes the code shorter and faster before you write a single loop.');
  M('pyw-m3', 'Pythonic or not?', 'Module 3 combined',
    'Pick the idiom that fits each job.', ['list comprehension', 'try / except ValueError', 'class', "if __name__ == '__main__':", 'enumerate()', 'zip()', 'sorted(key=…)'],
    [["Build a list of squares from a list of numbers in one line", 'list comprehension', '[n*n for n in nums]'],
     ["Turn user text into an int without crashing on 'abc'", 'try / except ValueError', 'Catch the specific error, not everything.'],
     ["Bundle an account's balance with deposit/withdraw behaviour", 'class', 'Data + methods together.'],
     ["Let a file run as a script but also be importable", "if __name__ == '__main__':", 'Code under the guard only runs when executed directly.'],
     ["Loop over items and also need the position number", 'enumerate()', 'for i, x in enumerate(items)'],
     ["Walk two lists side by side", 'zip()', 'Pairs items up, stops at the shorter list.'],
     ["Order products by price", 'sorted(key=…)', "sorted(items, key=lambda p: p['price'])"]],
    'Idioms are not decoration: they remove whole classes of off-by-one and mutation bugs.');
  M('pyw-m4', 'Advanced tool for the job', 'Module 4 combined',
    'Pick the advanced feature that solves each problem.', ['generator', 'decorator', 'context manager', 'type hints', 'dataclass', 'pytest test', 'collections.Counter', 'pathlib'],
    [["Process a 20 GB log one line at a time without loading it all", 'generator', 'yield produces values lazily.'],
     ["Add timing or retry logic to many functions without editing each one", 'decorator', 'Wraps the function from outside.'],
     ["Guarantee a lock or file is released even if an exception happens", 'context manager', 'with + __enter__/__exit__ or @contextmanager.'],
     ["Let your editor and mypy catch passing a str where an int belongs", 'type hints', 'def f(n: int) -> str:'],
     ["A record class with fields and a sensible repr, no boilerplate", 'dataclass', '@dataclass writes __init__ and __repr__.'],
     ["Prove slugify('Hello World') returns 'hello-world' forever", 'pytest test', 'assert in a test_ function.'],
     ["Find the five most common words", 'collections.Counter', 'Counter(words).most_common(5)'],
     ["Build file paths that work on Windows and Linux", 'pathlib', 'Path("logs") / "app.log"']],
    'These are the features that separate scripts from maintainable tools.');
  O('pyw-m5', 'Ship the log analyzer', 'Module 5 combined',
    'Put the steps of building a real command-line tool in a sensible order.',
    [['Write the goal and the exact output in plain words', 'A spec you can test against.'],
     ['Split the job into small functions: read, parse, summarise, report', 'Each one is testable on its own.'],
     ['Parse one sample line correctly before handling the whole file', 'Smallest working piece first.'],
     ['Stream the file with a generator and count with Counter', 'Scales to big files.'],
     ['Add argparse options and error handling for bad lines', 'Real input is messy.'],
     ['Write tests for the parser, including a malformed line', 'Pins the behaviour down.'],
     ['Run it on real data, read the output critically, then commit', 'Verify before you ship.']],
    'Small, tested pieces first; options and polish last. This is how every reliable tool gets built.');
  M('py-models', 'Pick the concurrency model', '5.1 lab',
    'Pick the model that fits each workload.', ['asyncio', 'threads', 'processes', 'none — keep it simple'],
    [["Call 200 web APIs and wait on the network", 'asyncio', 'I/O-bound with many waits: one thread, many coroutines.'],
     ["Use a blocking library to download a dozen files at once", 'threads', 'I/O-bound; the GIL is released while waiting.'],
     ["Resize 10,000 images using every CPU core", 'processes', 'CPU-bound work needs separate interpreters to beat the GIL.'],
     ["A script that reads one small CSV and prints a total", 'none — keep it simple', 'Concurrency adds bugs; only use it when waiting or CPU is the bottleneck.'],
     ["Crunch numbers in pure Python for a long time", 'processes', 'CPU-bound again.'],
     ["A chat bot that handles thousands of idle connections", 'asyncio', 'Mostly waiting.']],
    'I/O-bound → async or threads. CPU-bound → processes. Small job → no concurrency at all.');

  // ================= Module 1 · Foundations =================
  RK.add({ track: TR, id: '1.1', dom: 1, short: 'Values, variables & control flow', title: 'Write Python with values, variables, decisions and loops',
    goal: 'Use numbers, strings and booleans, store them in variables, branch with if/elif/else, and repeat work with for and while loops.',
    parts: [
      P('Values, variables and strings', 'Name the core value types, store values in variables, and work with strings.',
        SEC('py1', [0, 1, 2]) + pro("Use descriptive names (<code>total_price</code>, not <code>tp</code>). You read code ten times more often than you write it.") + trap("<code>'5' + 5</code> is a TypeError: Python never silently turns text into a number. Convert with <code>int()</code> or <code>float()</code> first."),
        [["What type does input() always return?", 'str', ['int', 'whatever the user typed', 'float'], 'You must convert it yourself.'],
         ["What does len('hello') return?", '5', ['4', '6', "'hello'"], 'len counts characters.']],
        'py-temp'),
      P('Decisions and loops', 'Compare values, branch with if/elif/else, and repeat work with for and while.',
        SEC('py1', [3, 4, 5]) + pro("Put the most specific condition first in an if/elif chain. Once one branch matches, the rest are skipped.") + trap("<code>range(1, 5)</code> gives 1, 2, 3, 4 — it stops <em>before</em> the end value."),
        [["How many times does for i in range(3): run?", '3', ['2', '4', 'forever'], '0, 1, 2.'],
         ["In an if/elif/else chain, how many branches run?", 'At most one', ['All that are true', 'Always two', 'Every elif'], 'The first true branch wins.']],
        'py-fizz'),
      P('f-strings, numbers and beginner traps', 'Format output with f-strings and avoid the classic number and comparison traps.',
        SEC('py1', [6]) + pro("Format money with <code>f'{amount:.2f}'</code> for display, but keep the real value as a number (or Decimal for currency) until the very end.") + trap("<code>0.1 + 0.2 == 0.3</code> is False because of floating-point rounding. Compare floats with <code>math.isclose()</code>."),
        [["What does f'{3.14159:.2f}' produce?", "'3.14'", ["'3.1'", "'3.14159'", "'3'"], '.2f = two decimal places.'],
         ["What does 7 // 2 evaluate to?", '3', ['3.5', '4', '1'], '// is floor division.']],
        'pyx-fix-grades')
    ],
    wrap: { recap: ['Types: int, float, str, bool. input() returns str — convert before maths.', 'if/elif/else runs at most one branch, top to bottom.', 'for walks a sequence; while repeats on a condition; range(a, b) stops before b.', 'f-strings format output; floats are approximate — use isclose or Decimal for money.'], lab: 'pyx-receipt' } });

  // ================= Module 2 · Data & functions =================
  RK.add({ track: TR, id: '2.1', dom: 2, short: 'Lists, dicts & functions', title: 'Organise data in lists and dicts, and package logic into functions',
    goal: 'Store and change data in lists and dictionaries, write functions with parameters and return values, read input and files, and avoid shared-mutation bugs.',
    parts: [
      P('Lists and dictionaries', 'Create, index, change and loop over lists and dictionaries.',
        SEC('py2', [0, 1]) + pro("When you look something up by name or ID, use a dict. Searching a list with a loop gets slow as data grows; a dict lookup stays instant.") + trap("<code>d['missing']</code> raises KeyError. Use <code>d.get('missing', default)</code> when a key may not exist."),
        [["What does nums[-1] give for nums = [4, 8, 15]?", '15', ['4', 'an error', '-1'], 'Negative indexes count from the end.'],
         ["Which method safely reads a dict key that may be missing?", '.get()', ['.find()', '.read()', '.key()'], 'Returns None or your default.']],
        'py-wordcount'),
      P('Functions, input and files', 'Write functions that take parameters and return results, and read files safely.',
        SEC('py2', [2, 3]) + pro("A good function does one job and returns its answer instead of printing it. Returned values can be tested and reused; printed ones cannot.") + trap("A function with no <code>return</code> returns <code>None</code>. <code>result = print_total()</code> stores None, not the total."),
        [["What does a function return if it has no return statement?", 'None', ['0', 'an empty string', 'the last value computed'], 'Implicit None.'],
         ["Why use with open(...) as f:?", 'The file is closed automatically, even on errors', ['It reads faster', 'It is required to write files', 'It locks the file for other users'], 'Context manager.']],
        'py-stats'),
      P('References, mutation and function design', 'Explain why two names can share one list, and design functions that do not leak changes.',
        SEC('py2', [4]) + pro("If a function changes its input, say so in the name (<code>sort_in_place</code>) — or better, return a new object and leave the input alone.") + trap("<code>def add(item, cart=[]):</code> shares ONE list across every call. Use <code>cart=None</code> and create the list inside."),
        [["a = [1]; b = a; b.append(2). What is a?", '[1, 2]', ['[1]', '[2]', 'an error'], 'Both names point at the same list.'],
         ["What is the safe default for a list parameter?", 'None, then create the list inside the function', ['[]', 'list', '()'], 'Mutable defaults are created once.']],
        'pyx-fix-mutable')
    ],
    wrap: { recap: ['Lists are ordered and mutable; dicts map keys to values with fast lookup.', 'd.get(key, default) avoids KeyError.', 'Functions should return results; no return means None.', 'Names are references: copying a name does not copy the list. Never use a mutable default argument.'], lab: 'pyx-inventory' } });

  // ================= Module 3 · Pro =================
  RK.add({ track: TR, id: '3.1', dom: 3, short: 'Comprehensions, classes & real programs', title: 'Write Pythonic code: comprehensions, errors, classes and modules',
    goal: 'Use comprehensions and built-ins, handle errors with try/except, model data with classes, and structure a program with modules and the main guard.',
    parts: [
      P('Comprehensions and built-ins', 'Replace build-a-list loops with comprehensions and use the built-ins pros reach for.',
        SEC('py3', [0, 1]) + pro("If a comprehension needs more than one <code>if</code> or a nested loop, write a normal loop. Readable beats clever.") + trap("<code>[x for x in data if x > 0]</code> filters; <code>[x if x > 0 else 0 for x in data]</code> transforms. The position of the if changes the meaning."),
        [["What does [n * 2 for n in range(3)] produce?", '[0, 2, 4]', ['[2, 4, 6]', '[0, 1, 2]', '[0, 2, 4, 6]'], 'range(3) is 0, 1, 2.'],
         ["Which built-in pairs items from two lists?", 'zip()', ['map()', 'pair()', 'enumerate()'], 'zip stops at the shorter list.']],
        'pyx-fix-comp'),
      P('Errors, modules and the main guard', 'Catch specific exceptions and structure code so files can be both run and imported.',
        SEC('py3', [2, 4]) + pro("Catch the narrowest exception you expect (<code>ValueError</code>, <code>FileNotFoundError</code>). A bare <code>except:</code> hides real bugs, including typos.") + trap("Code at the top level of a module runs on <code>import</code>. Put script behaviour under <code>if __name__ == '__main__':</code>."),
        [["What does if __name__ == '__main__': protect?", 'Code that should only run when the file is executed directly', ['Private variables', 'Code that should run on import', 'The main function from errors'], 'Import-safe scripts.'],
         ["Why avoid a bare except:?", 'It also swallows bugs you did not expect', ['It is slower', 'It is a syntax error', 'It only catches KeyboardInterrupt'], 'Be specific.']],
        'py-primes'),
      P('Classes the Pythonic way', 'Model data and behaviour with classes, __init__, methods and readable representations.',
        SEC('py3', [3, 5]) + pro("Reach for a class when data and the rules that protect it belong together, like a bank balance that must never go negative.") + trap("Forgetting <code>self</code> as the first method parameter gives \"takes 0 positional arguments but 1 was given\"."),
        [["What is __init__ for?", 'Setting up a new object\'s starting state', ['Deleting objects', 'Importing the class', 'Printing the object'], 'The initialiser.'],
         ["Which method controls how an object looks when printed for debugging?", '__repr__', ['__init__', '__print__', '__show__'], 'repr for developers.']],
        'pyx-bank')
    ],
    wrap: { recap: ['Comprehensions build lists in one readable line; long logic stays a loop.', 'Catch specific exceptions; never a bare except.', "Guard script code with if __name__ == '__main__':.", 'Classes bundle data with the methods that keep it valid; self is the first parameter.'], lab: 'py-project' } });

  // ================= Module 4 · Advanced =================
  RK.add({ track: TR, id: '4.1', dom: 4, short: 'Generators, decorators & context managers', title: 'Use generators, decorators and context managers',
    goal: 'Produce data lazily with generators, wrap functions with decorators, manage resources with context managers, and combine them into pipelines.',
    parts: [
      P('Generators and why they matter', 'Write generators with yield and explain when lazy iteration beats building a list.',
        SEC('py4', [0, 3]) + pro("Log processing, CSV imports and API pagination are generator territory: you handle one item at a time and memory stays flat no matter how big the input.") + trap("A generator can only be walked once. Loop over it a second time and you get nothing."),
        [["What keyword turns a function into a generator?", 'yield', ['return', 'async', 'lazy'], 'yield pauses and resumes.'],
         ["Main benefit of a generator over a list?", 'It produces items one at a time, using little memory', ['It sorts faster', 'It can be indexed', 'It runs in parallel'], 'Lazy.']],
        'py-gen'),
      P('Decorators and context managers', 'Wrap a function with a decorator and guarantee clean-up with a context manager.',
        SEC('py4', [1, 2]) + pro("Use <code>functools.wraps</code> inside every decorator so the wrapped function keeps its name and docstring — logs and debuggers depend on it.") + trap("<code>@decorator</code> runs once, when the function is defined, not every time it is called. The <em>wrapper</em> it returns is what runs on each call."),
        [["What does @timer above def f(): do?", 'Replaces f with timer(f)', ['Runs f immediately', 'Imports timer', 'Makes f a generator'], 'Syntax sugar.'],
         ["What does a with block guarantee?", 'The exit/clean-up code runs even if an error occurs', ['The code runs faster', 'No exceptions can happen', 'The block runs twice'], '__exit__ always runs.']],
        'py-deco'),
      P('Pipelines and decorators with arguments', 'Chain generators into a pipeline and write a decorator that takes its own arguments.',
        SEC('py4', [4]) + pro("A retry decorator with backoff is one of the most reused helpers in real code — every flaky network call benefits.") + trap("A decorator that takes arguments needs three layers: the outer function takes the arguments, returns the real decorator, which returns the wrapper."),
        [["How many nested functions does a decorator with arguments like @retry(times=3) need?", 'Three', ['One', 'Two', 'Four'], 'args → decorator → wrapper.'],
         ["In a generator pipeline, when does the first stage read data?", 'Only when the last stage asks for the next item', ['When the pipeline is defined', 'All at once at the start', 'Never'], 'Pull-based.']],
        'pyx-retry')
    ],
    wrap: { recap: ['yield makes a lazy generator; it can be consumed only once.', 'A decorator replaces f with wrapper(f); use functools.wraps.', 'with guarantees clean-up via __exit__.', 'Chained generators process big data one item at a time.'], lab: 'pyx-pipeline' } });

  RK.add({ track: TR, id: '4.2', dom: 4, short: 'Typing, errors, testing & stdlib', title: 'Write code that scales: type hints, dataclasses, errors, tests and the standard library',
    goal: 'Add type hints, model records with dataclasses, handle errors deliberately, write tests and use the standard library instead of reinventing it.',
    parts: [
      P('Type hints and dataclasses', 'Annotate functions with types and create record classes with @dataclass.',
        SEC('py5', [0, 1]) + pro("Type hints pay off in big codebases and in your editor: autocomplete and mypy catch wrong-type bugs before you run anything.") + trap("Type hints are not enforced at run time. <code>def f(n: int)</code> still accepts a string unless a checker like mypy flags it."),
        [["Does Python enforce type hints when the code runs?", 'No — tools like mypy check them', ['Yes, always', 'Only for int', 'Only inside classes'], 'Hints are for tools and humans.'],
         ["What does @dataclass generate for you?", '__init__ and __repr__ (and __eq__)', ['A database table', 'Getters and setters only', 'A JSON API'], 'Less boilerplate.']],
        'py-dataclass'),
      P('Errors and the standard library', 'Raise and handle errors on purpose, and pick the right standard-library module.',
        SEC('py5', [2, 3]) + pro("Before writing a helper, search the standard library: <code>collections</code>, <code>itertools</code>, <code>pathlib</code>, <code>json</code>, <code>csv</code>, <code>datetime</code> already solve most everyday problems.") + trap("EAFP (try it, catch the error) is idiomatic Python, but keep the try block tiny so you only catch the error you meant to."),
        [["Which module gives you Counter and defaultdict?", 'collections', ['itertools', 'functools', 'math'], 'Specialised containers.'],
         ["What is the EAFP style?", 'Try the operation and handle the exception if it fails', ['Check every condition before acting', 'Never raise errors', 'Use assert everywhere'], 'Easier to Ask Forgiveness than Permission.']],
        'py-counter'),
      P('Writing tests and using the stdlib well', 'Write pytest tests that pin behaviour down, including edge cases.',
        SEC('py5', [4]) + pro("When you fix a bug, first write a test that fails because of it. Then fix the code. The test keeps that bug from ever coming back.") + trap("pytest only collects files named <code>test_*.py</code> (or <code>*_test.py</code>) and functions starting with <code>test_</code>."),
        [["Which function name will pytest collect?", 'test_slugify', ['check_slugify', 'slugify_test_case', 'TestSlugify()'], 'Prefix test_.'],
         ["Good first step when fixing a bug?", 'Write a test that reproduces it', ['Delete the function', 'Add print statements everywhere', 'Rewrite the module'], 'Red, then green.']],
        'pyx-slugify')
    ],
    wrap: { recap: ['Type hints help tools and readers; they are not enforced at run time.', '@dataclass writes __init__/__repr__/__eq__ for record classes.', 'Keep try blocks small and catch specific exceptions.', 'pytest finds test_ functions; write a failing test before fixing a bug.'], lab: 'pyx-config' } });

  // ================= Module 5 · Expert =================
  RK.add({ track: TR, id: '5.1', dom: 5, short: 'Concurrency', title: 'Make Python do many things at once with threads, processes and asyncio',
    goal: 'Choose between threads, processes and asyncio for a workload, explain the GIL, and write async code with await and gather.',
    parts: [
      P('Three models and the GIL', 'Explain the GIL and pick threads, processes or asyncio for a given workload.',
        SEC('py6', [0, 2]) + '<h3>Quick decision guide</h3><p>Ask one question: <b>is the program waiting, or computing?</b> Waiting on networks, disks or databases is <b>I/O-bound</b> — asyncio or threads let other work run while one task waits. Crunching numbers in pure Python is <b>CPU-bound</b> — the GIL lets only one thread run Python bytecode at a time, so use <code>multiprocessing</code> or <code>concurrent.futures.ProcessPoolExecutor</code> to use every core.</p>' +
        pro("Measure first. Many \"slow\" scripts spend 95% of their time on one database query or one network call; fixing that beats adding concurrency.") + trap("Threads do not make CPU-bound pure-Python code faster because of the GIL. They help when the work is waiting."),
        [["Best fit for CPU-heavy pure-Python work?", 'Processes (multiprocessing)', ['Threads', 'asyncio', 'A bigger loop'], 'Separate interpreters, separate GILs.'],
         ["What does the GIL limit?", 'Only one thread runs Python bytecode at a time', ['The number of files you can open', 'How much memory a process uses', 'Network speed'], 'Global Interpreter Lock.']],
        'py-models'),
      P('async/await and asyncio patterns', 'Write coroutines, run them concurrently with gather, and limit concurrency.',
        SEC('py6', [1, 3]) + pro("When calling an API with rate limits, wrap each call in an <code>asyncio.Semaphore</code> so you never send more than N requests at once.") + trap("Calling a coroutine without <code>await</code> just creates a coroutine object; nothing runs, and Python warns \"coroutine was never awaited\"."),
        [["What runs several coroutines concurrently and collects their results?", 'asyncio.gather()', ['asyncio.sleep()', 'time.sleep()', 'threading.join()'], 'gather awaits them together.'],
         ["What happens if you call an async function without await?", 'You get a coroutine object and the body does not run', ['It runs synchronously', 'It raises SyntaxError', 'It runs in a thread'], 'Must await or schedule it.']],
        'py-async')
    ],
    wrap: { recap: ['I/O-bound → asyncio or threads; CPU-bound → processes.', 'The GIL lets one thread run Python bytecode at a time.', 'await a coroutine or it never runs; gather runs many together.', 'A Semaphore caps how many tasks run at once.'], lab: 'pyx-gather' } });

  RK.add({ track: TR, id: '5.2', dom: 5, short: 'Capstone: log analyzer', title: 'Build a real command-line tool from small, tested pieces',
    goal: 'Plan a tool as small functions, read input safely, use the standard library, and deliver a working log analyzer and CSV report.',
    parts: [
      P('Design: small functions and real input', 'Break a tool into small functions and read files and arguments safely.',
        SEC('py7', [0, 1, 2]) + '<h3>The shape of a real tool</h3><p>Almost every command-line tool has the same skeleton: <code>parse_args()</code> reads options with <code>argparse</code>; <code>read_lines(path)</code> yields lines from the file; <code>parse(line)</code> turns one line into a dict or returns <code>None</code> for junk; <code>summarise(records)</code> counts with <code>collections.Counter</code>; and <code>main()</code> wires them together under the main guard. Each function is small enough to test alone, and <code>main()</code> contains no logic of its own.</p><p>Real input is messy: blank lines, a header row, a timestamp in the wrong format. Decide up front what happens to a bad line — skip it and count it — so one broken line never crashes a nightly job.</p>' +
        pro("Keep a counter of skipped lines and print it at the end. \"Processed 10,000 lines, skipped 3\" tells the reader the tool handled bad data on purpose.") + trap("Reading the whole file with <code>f.read()</code> works on a test file and fails on a 4 GB production log. Iterate line by line."),
        [["Which module reads command-line options like --top 5?", 'argparse', ['sys.stdin', 'optparse only', 'getpass'], 'Standard-library CLI parsing.'],
         ["What should parse(line) do with a malformed line?", 'Return None (or raise a specific error) so the caller can skip and count it', ['Crash the program', 'Guess the values', 'Print it and continue silently'], 'Handle bad input on purpose.']],
        'pyx-csvreport'),
      P('Build and verify the capstone', 'Assemble the pieces into a working log analyzer and verify its output.',
        SEC('py7', [3]) + '<h3>Verify like a reviewer</h3><p>Before you call it done, run the tool on three inputs: a tiny file where you know the answer by hand, an empty file, and a file with a few broken lines. Compare the output to what you expected, not to what feels plausible. Then read your own code once from top to bottom as if someone else wrote it: unclear names, magic numbers and functions doing two jobs show up immediately.</p><p>The same skeleton becomes your god-script tools: swap the parser and the summary, keep the structure.</p>' +
        pro("Put a sample input file and its expected output in a <code>tests/</code> folder. A one-line test that compares the two catches almost every regression.") + trap("\"It ran without errors\" is not \"it is correct\". Check at least one result by hand."),
        [["Which three inputs make a good quick verification set?", 'A tiny known file, an empty file, and a file with broken lines', ['Three copies of the same file', 'Only the production log', 'Random text'], 'Known answer + edges.'],
         ["Which tool counts and ranks items in one call?", 'Counter(...).most_common(n)', ['sorted(set(...))', 'len(dict)', 'max(list)'], 'collections.Counter.']],
        'py-capstone')
    ],
    wrap: { recap: ['Skeleton: parse_args → read_lines → parse → summarise → report, wired in main().', 'Stream files line by line; never read huge files whole.', 'Decide how bad lines are handled; count and report skips.', 'Verify with a known-answer file, an empty file and a broken file.'], lab: null } });

  RK.add({ track: TR, id: '5.3', dom: 5, short: 'Reading & debugging real Python', title: 'Read unfamiliar Python, read tracebacks and debug systematically',
    goal: 'Read a traceback from the bottom up, understand unfamiliar code in passes, and use logging, breakpoints and tests to find and fix bugs — including in AI-generated code.',
    parts: [
      P('Tracebacks and reading unfamiliar code', 'Read a traceback bottom-up and work through unfamiliar code in deliberate passes.',
        SEC('py8', [0, 1]) + pro("Paste the last line of a traceback into your notes before you touch anything. The exception type and message usually name the bug exactly.") + trap("The line at the bottom of a traceback is where the error surfaced, not always where the mistake is. Walk up the stack to your own code."),
        [["Where do you start reading a Python traceback?", 'The last line: exception type and message', ['The first line', 'The middle frame', 'The import list'], 'Bottom up.'],
         ["What usually comes first when reading unfamiliar code?", 'Find the entry point and what goes in and out', ['Rewrite it', 'Read every line in order', 'Run a linter only'], 'Big picture first.']],
        'pyx-fix-report'),
      P('Debugging tools and reviewing AI code', 'Use logging, breakpoint() and tests to debug, and review generated code before trusting it.',
        SEC('py8', [2]) + '<h3>Reviewing AI-generated Python</h3><p>Generated code is usually confident and often almost right. Review it like a pull request from a new teammate: does it meet <em>every</em> requirement, including the edge cases you listed? Does it swallow errors with a bare <code>except</code>? Does it build file paths or SQL from user input? Run it against a test that covers the tricky cases before it touches real data.</p>' +
        pro("Use <code>logging</code> instead of <code>print</code> for anything that runs unattended: levels, timestamps and a log file come free, and you can turn debug output on without editing code.") + trap("Leaving a <code>breakpoint()</code> in committed code freezes the program the next time it runs in production."),
        [["What does breakpoint() do?", 'Pauses execution and opens the debugger at that line', ['Stops the program permanently', 'Prints all variables', 'Skips the next line'], 'Drops into pdb.'],
         ["Why prefer logging over print in a scheduled script?", 'Levels, timestamps and files without code changes', ['print is not allowed in scripts', 'logging is faster at maths', 'print cannot show strings'], 'Operational visibility.']],
        'pyx-fix-ai')
    ],
    wrap: { recap: ['Read tracebacks from the bottom; then walk up to your own code.', 'Read unfamiliar code in passes: entry point, data in/out, then details.', 'logging for unattended code; breakpoint() for interactive debugging — never commit it.', 'Review AI code against every requirement and edge case, with a test.'], lab: null } });

  RK.extra(TR, '5.2', [
    ["Why should main() contain little logic of its own?", 'So each piece can be tested separately', ['It runs faster', 'Python requires it', 'To hide errors'], 'Wiring only.'],
    ["What does argparse give you for free?", 'A --help message and argument validation', ['A GUI', 'Faster file reading', 'Type hints'], 'Auto-generated help.']
  ]);
  RK.extra(TR, '5.3', [
    ["A KeyError: 'email' means…", "Code read dict['email'] and that key was not there", ['The email is invalid', 'A file is missing', 'A type mismatch'], 'Missing key.'],
    ["Best way to confirm a fix to a bug?", 'A test that failed before the fix and passes after', ['It runs once without errors', 'Code review only', 'Adding a comment'], 'Regression test.']
  ]);
})();
