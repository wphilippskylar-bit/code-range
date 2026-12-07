/* Code Range — Code from Zero track converted to RangeKit parts (5 modules, 6 lessons). Replaces old stages z1–z6.
   Plain-language original sections via SEC() + callouts and quick checks; parts paired with the existing beginner Python labs. */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, TR = 'zero';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }

  M('zw-m1', 'What does this line do?', 'Module 1 combined',
    'Match each line of Python to what it does.', ['shows text on screen', 'stores a value in a variable', 'joins two pieces of text', 'causes a NameError', 'causes a SyntaxError'],
    [["print('Hello')", 'shows text on screen', 'print displays whatever is inside the brackets.'],
     ["name = 'Phil'", 'stores a value in a variable', 'The box called name now holds Phil.'],
     ["'Hi ' + name", 'joins two pieces of text', '+ glues text together.'],
     ["print(nmae)", 'causes a NameError', 'Python does not know a box called nmae — a typo.'],
     ["print('Hello)", 'causes a SyntaxError', 'The closing quote is missing.'],
     ["total = 3 + 4", 'stores a value in a variable', 'Python works out 7 and puts it in total.']],
    'Every program is built from these: show, store, combine. And every beginner error message is a clue, not a judgement.');
  M('zw-m2', 'Choose or repeat?', 'Module 2 combined',
    'Pick the tool for each job.', ['if / else', 'if / elif / else', 'for loop', 'while loop', 'indent the line'],
    [['Say "adult" or "minor" depending on age', 'if / else', 'Two possible paths.'],
     ['Give a letter grade A, B, C, D or F', 'if / elif / else', 'More than two paths.'],
     ['Print every number from 1 to 10', 'for loop', 'A known number of repeats.'],
     ['Keep counting down until you reach zero', 'while loop', 'Repeat while a condition is true.'],
     ['A line should only run when the if is true', 'indent the line', 'Indented lines belong to the if.']],
    'if chooses, loops repeat, and indentation decides which lines belong to which.');
  M('zw-m3', 'List, loop or function?', 'Module 3 combined',
    'Pick what each job needs.', ['a list', 'a for loop over the list', 'a function', 'return', 'len()'],
    [['Keep five test scores together', 'a list', 'One name, many values.'],
     ['Do something with every score', 'a for loop over the list', 'for score in scores:'],
     ['Reuse the same calculation in many places', 'a function', 'Build the machine once.'],
     ['Hand the answer back from a function', 'return', 'print only shows it; return gives it back.'],
     ['Find out how many items a list has', 'len()', 'len(scores)']],
    'Lists hold, loops visit, functions package. Those three carry most programs.');
  M('zw-m4', 'Text and labelled boxes', 'Module 4 combined',
    'Pick the tool for each job.', ['input()', 'int()', '.strip()', '.lower()', 'a dictionary', "dict.get(key, 0)"],
    [['Ask the user to type their name', 'input()', 'Waits for typing and gives back text.'],
     ['Turn the typed text "25" into the number 25', 'int()', 'input always gives text.'],
     ['Remove spaces the user typed by accident at the start or end', '.strip()', 'Cleans the edges.'],
     ['Make "PHIL@Mail.com" all small letters', '.lower()', 'Easier to compare.'],
     ['Look up a price by the item name', 'a dictionary', 'Labelled drawers: name → price.'],
     ['Count votes, starting at 0 for a new name', "dict.get(key, 0)", 'Gives 0 if the name is not there yet.']],
    'Input is always text until you convert it; dictionaries are the right box whenever you look things up by name.');
  O('zw-m5', 'Build a program the calm way', 'Module 5 combined',
    'Put the steps of building your first real program in order.',
    [['Write in plain words what the program should do', 'A clear goal.'],
     ['List the inputs and the output you expect', 'What goes in, what comes out.'],
     ['Write the smallest piece and run it', 'Prove one step works.'],
     ['Add the next piece and run it again', 'Grow it in small steps.'],
     ['Test with normal, edge and silly inputs', 'Try 0, empty, huge, and typos.'],
     ['Fix what broke, then tidy the names', 'Readable for next time.']],
    'Plan, build a little, run, test the edges, then tidy. Professionals work exactly this way.');

  // ================= Module 1 · First lines =================
  RK.add({ track: TR, id: '1.1', dom: 1, short: 'Your very first lines', title: 'Write your first lines of code: print, variables and reading errors',
    goal: 'Understand what code is, make the computer show text with print, store values in variables, join text, and read your first error messages calmly.',
    parts: [
      P('What code is and print', 'Explain what code is and make the computer show a message.',
        SEC('z1', [0, 1]) + pro("Every programmer uses print to check what a program is doing. It is not a beginner thing — it is the oldest debugging tool there is.") + trap("Text needs quotes: <code>print('Hello')</code>. Without them, Python thinks Hello is the name of a box and complains it does not exist."),
        [["What does print('Hi') do?", 'Shows Hi on the screen', ['Prints on paper', 'Stores Hi', 'Deletes Hi'], 'print displays it.'],
         ['Why does text go inside quotes?', 'So Python knows it is text, not a name', ['To make it bold', 'Python ignores quotes', 'To make it a number'], 'Quotes mark text.']],
        'z-hello'),
      P('Variables and joining text', 'Store a value in a variable and join pieces of text together.',
        SEC('z1', [2, 3]) + pro("Give boxes names that say what is inside: <code>first_name</code>, <code>price</code>. Future-you will thank present-you.") + trap("You cannot join text and a number with +: <code>'Age: ' + 30</code> is an error. Use <code>'Age: ' + str(30)</code> or an f-string."),
        [["After name = 'Sam', what does print(name) show?", 'Sam', ['name', "'Sam'", 'Nothing'], 'The value in the box.'],
         ["What does 'Hello ' + 'there' give?", 'Hello there', ['Hellothere', 'An error', "'Hello' 'there'"], 'Text is glued together.']],
        'z-box'),
      P('Reading your first errors', 'Read an error message and use it to fix the line.',
        SEC('z1', [4]) + pro("Read the last line of the error first. It names the kind of problem — NameError, SyntaxError, TypeError — and that is usually enough to fix it.") + trap("A NameError on a line that \"looks fine\" is almost always a typo: one letter different, or a capital letter where there should not be one."),
        [['What does a NameError usually mean?', 'You used a name Python does not know — often a typo', ['The computer is broken', 'Your file is too long', 'You need to restart'], 'Check spelling.'],
         ['Where should you start reading an error?', 'The last line', ['The first line', 'The middle', 'You should not read it'], 'It names the problem.']],
        'z-fix-typos')
    ],
    wrap: { recap: ['Code is exact instructions; the computer does exactly what it says.', 'print shows things; text needs quotes.', 'A variable is a labelled box: name = value.', 'Errors are clues: read the last line first.'], lab: 'z-receipt' } });

  // ================= Module 2 · Choices & repeats =================
  RK.add({ track: TR, id: '2.1', dom: 2, short: 'Choices and repeats', title: 'Make the computer decide and repeat',
    goal: 'Do simple maths, make decisions with if/elif/else, repeat work with for and while loops, and understand why indentation matters.',
    parts: [
      P('Numbers and making choices', 'Do simple maths and choose between paths with if and else.',
        SEC('z2', [0, 1]) + pro("Programs make thousands of tiny decisions like this every second: is the password right, is the stock above zero, is the user logged in.") + trap("One <code>=</code> stores a value; two <code>==</code> asks \"are these equal?\". <code>if age = 18:</code> is an error."),
        [['Which symbol asks whether two things are equal?', '==', ['=', '=>', '!='], 'Double equals compares.'],
         ['What is 10 / 4 in Python?', '2.5', ['2', '3', '2.0'], '/ gives a decimal answer.']],
        'z-choose'),
      P('Loops and the indent', 'Repeat code with a for loop and indent lines correctly.',
        SEC('z2', [2, 3]) + pro("When you find yourself copying the same line three times, that is the moment to write a loop.") + trap("A missing colon at the end of <code>for</code> or <code>if</code> lines is the most common beginner SyntaxError."),
        [['How many times does for i in range(5): run?', '5', ['4', '6', 'Forever'], '0, 1, 2, 3, 4.'],
         ['What decides which lines are inside a loop?', 'Indentation', ['Brackets', 'Line numbers', 'Colours'], 'Indented lines belong to it.']],
        'z-count'),
      P('More choices and the while loop', 'Chain several choices with elif and repeat with while until a condition changes.',
        SEC('z2', [4]) + pro("A while loop is perfect for \"keep asking until they type a valid answer\" — that pattern is in almost every program that talks to people.") + trap("If nothing inside a while loop changes the condition, it runs forever. Make sure the loop moves toward its finish."),
        [['When does a while loop stop?', 'When its condition becomes false', ['After 10 times', 'Never', 'When it reaches the end of the file'], 'Checked every time round.'],
         ['In if/elif/else, how many branches run?', 'Only the first one that is true', ['All the true ones', 'All of them', 'Two'], 'Then it skips the rest.']],
        'z-grade')
    ],
    wrap: { recap: ['= stores, == compares.', 'if/elif/else picks one path.', 'for repeats a known number of times; while repeats until a condition is false.', 'Colons and indentation decide which lines belong where.'], lab: 'z-countdown' } });

  // ================= Module 3 · Lists & functions =================
  RK.add({ track: TR, id: '3.1', dom: 3, short: 'Lists and little machines', title: 'Hold many values in lists and build reusable functions',
    goal: 'Store many values in a list, loop over it, write functions that take inputs and return answers, and use the patterns behind most programs.',
    parts: [
      P('Lists and walking through them', 'Create a list, read items by position, and loop over every item.',
        SEC('z3', [0, 1]) + pro("Real data almost always comes as lists: rows in a spreadsheet, lines in a log, results from a search. Looping over a list is the bread and butter of coding.") + trap("The first item is at position 0, not 1. <code>scores[0]</code> is the first score."),
        [["For scores = [7, 9, 4], what is scores[0]?", '7', ['9', '4', 'An error'], 'Counting starts at 0.'],
         ['Which loop visits every item in a list called names?', 'for name in names:', ['for names:', 'loop names', 'while names in name'], 'One item per turn.']],
        'z-sum'),
      P('Functions: your own machines', 'Write a function with inputs and use return to hand back an answer.',
        SEC('z3', [2, 3]) + pro("Good functions do one job and have a name that says what that job is: <code>average(scores)</code>, <code>is_adult(age)</code>.") + trap("Defining a function does not run it. Nothing happens until you call it: <code>greet('Sam')</code>."),
        [['What keyword starts a function definition?', 'def', ['function', 'make', 'func'], 'def name(inputs):'],
         ['What does return do?', 'Hands a value back to whoever called the function', ['Prints the value', 'Stops Python', 'Restarts the function'], 'print only shows it.']],
        'z-greet'),
      P('Three patterns you will use forever', 'Use the total, find-the-biggest and filter patterns.',
        SEC('z3', [4]) + pro("Total, biggest and filter show up in every job: total sales, highest temperature, only the unpaid invoices. Learn them once, use them for life.") + trap("When finding the biggest, start with the first item, not 0. If every number is negative, starting at 0 gives the wrong answer."),
        [['Finding the biggest number — what should the starting \"best so far\" be?', 'The first item in the list', ['0', '-1', 'The last item'], 'Works for negatives too.'],
         ['To keep only the even numbers, you loop and…', 'add a number to a new list only if it is even', ['delete the whole list', 'sort the list', 'print every number'], 'The filter pattern.']],
        'z-biggest')
    ],
    wrap: { recap: ['A list holds many values; positions start at 0.', 'for item in list visits every item.', 'def builds a function; return hands back the answer.', 'Total, biggest-so-far and filter are the core patterns.'], lab: 'z-evens' } });

  // ================= Module 4 · Talking to people & labelled data =================
  RK.add({ track: TR, id: '4.1', dom: 4, short: 'Talking to the user & text', title: 'Ask the user questions and work with text',
    goal: 'Ask for input, turn typed text into numbers, and clean up, search and change text with string tools.',
    parts: [
      P('Asking questions with input()', 'Ask the user for information and convert what they type into a number.',
        SEC('z4', [0]) + '<h3>Text in, number out</h3><p>Whatever the user types comes back as <b>text</b>, even if it looks like a number. <code>age = input("Age? ")</code> gives you the text <code>"25"</code>, not the number 25. To do maths, convert it: <code>age = int(age)</code> for whole numbers, <code>float()</code> for numbers with a decimal point like <code>4.50</code>.</p><p>People type unexpected things: spaces, words, nothing at all. If someone types <code>abc</code>, <code>int()</code> raises a ValueError. Later you will catch that properly; for now, remember that input is never guaranteed to be what you asked for.</p>' +
        pro("Every login form, search box and checkout page starts with this exact step: take what the person typed, clean it, and convert it.") + trap("<code>input()</code> always returns text, so <code>input() + 5</code> is an error. Convert first."),
        [["What type does input() give back?", 'Text (a string)', ['A number', 'Whatever the user meant', 'True or False'], 'Always text.'],
         ['Which turns "4.50" into a number with a decimal point?', 'float()', ['int()', 'str()', 'number()'], 'float keeps decimals.']],
        'z-ask'),
      P('Text tools', 'Clean, search and change text with string methods.',
        SEC('z4', [1]) + '<h3>The text toolbox</h3><p><code>.strip()</code> removes spaces from both ends. <code>.lower()</code> and <code>.upper()</code> change case, which makes comparisons fair. <code>.replace("a", "b")</code> swaps text. <code>"@" in email</code> asks whether a piece of text appears. <code>.split()</code> breaks a sentence into a list of words, and <code>len()</code> counts characters.</p><p>These tools return a <b>new</b> piece of text — the original does not change. Store the result: <code>email = email.strip().lower()</code>.</p>' +
        pro("Cleaning an email address with <code>.strip().lower()</code> before saving it prevents duplicate accounts like \" Phil@Mail.com\" and \"phil@mail.com\".") + trap("<code>email.strip()</code> on its own does nothing useful — the cleaned text is thrown away unless you store it."),
        [["What does '  Hi  '.strip() give?", "'Hi'", ["'  Hi'", "'Hi  '", "'HI'"], 'Both ends trimmed.'],
         ["What does 'a b c'.split() give?", "['a', 'b', 'c']", ["'abc'", "['a b c']", '3'], 'A list of words.']],
        'z-words')
    ],
    wrap: { recap: ['input() always returns text.', 'int() for whole numbers, float() for decimals.', 'strip, lower, replace, split, len, and the in keyword.', 'Text methods return new text — store the result.'], lab: 'z-clean-email' } });

  RK.add({ track: TR, id: '4.2', dom: 4, short: 'Dictionaries', title: 'Store labelled data in dictionaries and count things',
    goal: 'Create dictionaries, look up and change values by key, loop over keys and values, and count things.',
    parts: [
      P('A dictionary is a set of labelled drawers', 'Create a dictionary and look up, add and change values by key.',
        SEC('z5', [0]) + '<h3>Working with the drawers</h3><p>Read a value with its label: <code>prices["coffee"]</code>. Add or change one the same way: <code>prices["tea"] = 2.50</code>. Ask whether a label exists with <code>"tea" in prices</code>. If you ask for a label that is not there, Python raises a KeyError — so when you are not sure, use <code>prices.get("cocoa", 0)</code>, which gives 0 instead of crashing.</p>' +
        pro("Dictionaries are everywhere: settings files, the data an app gets from a website (JSON), user profiles. Learning them early pays off in every language.") + trap("Labels must match exactly: <code>prices['Coffee']</code> and <code>prices['coffee']</code> are different drawers."),
        [["prices = {'tea': 2}. What is prices['tea']?", '2', ["'tea'", 'An error', '1'], 'Look up by label.'],
         ['What does prices.get("cocoa", 0) give if there is no cocoa?', '0', ['An error', 'None always', '"cocoa"'], 'The default you chose.']],
        'z-order'),
      P('Counting with a dictionary', 'Loop over a dictionary and count how often things appear.',
        SEC('z5', [1]) + '<h3>Looping over keys and values</h3><p><code>for name, votes in tally.items():</code> gives you each label and its value together, one pair per turn. The counting pattern is: start with an empty dictionary, and for each item do <code>tally[item] = tally.get(item, 0) + 1</code>. The first time a name appears it starts at 0 and becomes 1; after that it just goes up.</p>' +
        pro("This exact counting pattern finds the most common error in a log file, the top-selling product, or the most frequent visitor — real analyst work.") + trap("<code>tally[item] += 1</code> fails the first time an item appears, because the drawer does not exist yet. Use <code>.get(item, 0) + 1</code>."),
        [['Which line counts an item safely?', 'tally[item] = tally.get(item, 0) + 1', ['tally[item] += 1 (first time)', 'tally.add(item)', 'tally = item + 1'], 'Start at 0 if missing.'],
         ['What does .items() give in a loop?', 'Each key and its value together', ['Only the keys', 'Only the values', 'The number of items'], 'Pairs.']],
        'z-votes')
    ],
    wrap: { recap: ['A dictionary maps labels (keys) to values.', 'd[key] reads or sets; key in d checks; d.get(key, 0) avoids KeyError.', 'for key, value in d.items() visits every pair.', 'Count with d[x] = d.get(x, 0) + 1.'], lab: null } });

  // ================= Module 5 · First real programs =================
  RK.add({ track: TR, id: '5.1', dom: 5, short: 'Your first real programs', title: 'Plan, build and test your first real programs',
    goal: 'Plan a program in plain words, build it one small piece at a time, and test it with normal, edge and silly inputs.',
    parts: [
      P('Plan in plain words first', 'Turn an idea into steps before writing any code.',
        SEC('z6', [0]) + '<h3>From idea to steps</h3><p>Take a tip calculator. In plain words: <i>ask for the bill, ask for the tip percent, work out the tip, add it to the bill, show both.</i> Each sentence becomes a few lines of code. This plan is sometimes called <b>pseudocode</b> — code-shaped English. When you get stuck, you are usually stuck on a step you have not described clearly yet, not on Python.</p><p>Build one step, run it, and only then add the next. If something breaks you know it was the last thing you added.</p>' +
        pro("Professional developers sketch steps (in comments, on a whiteboard, in a ticket) before coding anything larger than a few lines.") + trap("Writing the whole program at once and running it at the end means ten bugs at the same time. Run after every small step."),
        [['What is pseudocode?', 'A plan written in plain, code-shaped words', ['A secret code', 'A broken program', 'A kind of Python error'], 'Plan before code.'],
         ['Why run the program after each small step?', 'So you know the last change caused any new problem', ['Python requires it', 'It makes the program faster', 'To save the file'], 'Small steps, quick feedback.']],
        'z-tip'),
      P('Test like you mean it', 'Test a program with normal, edge and unexpected inputs.',
        SEC('z6', [1]) + '<h3>Three kinds of test</h3><p><b>Normal:</b> the everyday case — a $40 bill, 20% tip. <b>Edge:</b> the boundaries — a $0 bill, 0% tip, a huge number. <b>Silly:</b> what a tired or curious person might type — letters, a blank, a negative number. A program that survives all three is one you can trust and share.</p><p>Write down what you expect <i>before</i> you run each test. Then compare. \"It printed something\" is not the same as \"it printed the right thing\".</p>' +
        pro("Testers are paid to think of the inputs nobody else thought of. Getting into that habit now makes you the person on a team who catches bugs before customers do.") + trap("Only testing the happy path is how bugs reach real users. Always try zero, empty and nonsense."),
        [['A $0 bill is which kind of test?', 'Edge case', ['Normal case', 'Silly case', 'Not a test'], 'A boundary value.'],
         ['When should you write down the expected answer?', 'Before you run the test', ['After it prints', 'Never', 'Only if it fails'], 'Otherwise you just accept whatever appears.']],
        'z-budget')
    ],
    wrap: { recap: ['Plan in plain words (pseudocode) first.', 'Build one small step at a time and run it.', 'Test normal, edge and silly inputs.', 'Write the expected answer before running a test.'], lab: 'z-quiz' } });

  RK.extra(TR, '5.1', [
    ['You type "abc" when a program asks for a number and it crashes. What kind of test found that?', 'A silly-input test', ['A normal test', 'A speed test', 'A design test'], 'Unexpected input.'],
    ['Your tip calculator shows $8 tip on a $40 bill at 20%. Is that right?', 'Yes — 20% of 40 is 8', ['No — it should be $20', 'No — it should be $0.80', 'Cannot tell'], 'Check one answer by hand.']
  ]);
})();
