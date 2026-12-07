/* Code Range — C++ track converted to RangeKit parts (5 modules, 6 lessons). Replaces old stages cpp1–cpp6.
   Original sections via SEC() + callouts and quick checks; parts paired with the existing C++ code-runner labs. */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, TR = 'cpp';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }

  M('cppw-m1', 'C++ basics', 'Module 1 combined',
    'Pick the C++ feature for each job.', ['#include <iostream>', 'int', 'double', 'std::cin >>', 'std::getline', 'static_cast<double>', 'const'],
    [['Use std::cout in your program', '#include <iostream>', 'Bring in the I/O library.'],
     ['Count items: whole numbers only', 'int', 'Integer type.'],
     ['Store a price like 4.99', 'double', 'Floating point.'],
     ['Read one number the user types', 'std::cin >>', 'Stops at whitespace.'],
     ['Read a whole line including spaces', 'std::getline', 'cin >> stops at the first space.'],
     ['Get 2.5 from 5 / 2 when both are ints', 'static_cast<double>', '5 / 2 is 2 in integer maths.'],
     ['A value that must never change', 'const', 'The compiler enforces it.']],
    'Types are checked at compile time; integer division and cin vs getline are the two classic surprises.');
  M('cppw-m2', 'Value, reference or pointer?', 'Module 2 combined',
    'Pick how each parameter or variable should be passed or stored.', ['pass by value', 'pass by const reference', 'pass by reference', 'pointer (may be null)', 'std::vector'],
    [['A function needs a small int and will not change it', 'pass by value', 'Cheap copy.'],
     ['A function reads a large vector but must not change it', 'pass by const reference', 'No copy, no modification.'],
     ['A function must change the caller\'s variable', 'pass by reference', 'Edits go to the original.'],
     ['A parameter that may legitimately be "nothing"', 'pointer (may be null)', 'Or std::optional in modern code.'],
     ['A list of scores whose size you do not know in advance', 'std::vector', 'Grows as needed; manages its memory.']],
    'Default to const& for big objects, & when you must modify, value for small types. Raw pointers mean "maybe nothing" or "not mine".');
  M('cppw-m3', 'Pick the container or algorithm', 'Module 3 combined',
    'Pick the STL tool for each job.', ['std::vector', 'std::map', 'std::unordered_map', 'std::set', 'std::sort with a lambda', 'std::find_if', 'std::accumulate'],
    [['Ordered list you mostly append to and loop over', 'std::vector', 'The default container.'],
     ['Word counts that must print in alphabetical order', 'std::map', 'Sorted keys.'],
     ['Fast lookup of a user by ID, order irrelevant', 'std::unordered_map', 'Hash table, average O(1).'],
     ['Keep only unique tags', 'std::set', 'Unique, sorted.'],
     ['Order players by score descending', 'std::sort with a lambda', '[](auto& a, auto& b){ return a.score > b.score; }'],
     ['First employee older than 60', 'std::find_if', 'Returns an iterator.'],
     ['Total of all prices', 'std::accumulate', 'From <numeric>.']],
    'vector first; map when you need order, unordered_map when you need speed; algorithms instead of hand-written loops.');
  M('cppw-m4', 'Ownership in modern C++', 'Module 4 combined',
    'Pick the modern C++ tool for each ownership problem.', ['std::unique_ptr', 'std::shared_ptr', 'RAII class', 'std::move', 'Rule of Zero', 'template', 'virtual function'],
    [['One owner of a heap object, deleted automatically', 'std::unique_ptr', 'Exclusive ownership.'],
     ['Several parts of the program share an object until the last one is done', 'std::shared_ptr', 'Reference counted.'],
     ['A file handle that must close even when an exception is thrown', 'RAII class', 'Destructor releases it.'],
     ['Hand a big vector to a new owner without copying it', 'std::move', 'Transfers the guts.'],
     ['A class with only string and vector members — which special members to write?', 'Rule of Zero', 'Let the members manage themselves.'],
     ['One max() that works for int, double and string', 'template', 'Generic code.'],
     ['Call the right area() for each shape through a base pointer', 'virtual function', 'Runtime polymorphism.']],
    'Never write new/delete by hand: owners are smart pointers and RAII types, and most classes need no special members at all.');
  M('cppw-m5', 'Spot the undefined behaviour', 'Module 5 combined',
    'Match each snippet description to the problem.', ['out-of-bounds access', 'dangling reference', 'signed overflow', 'uninitialised variable', 'use after free', 'no problem'],
    [['v[v.size()] on a vector', 'out-of-bounds access', 'Last valid index is size() - 1.'],
     ['Returning a reference to a local variable', 'dangling reference', 'The local dies at the end of the function.'],
     ['INT_MAX + 1 in an int', 'signed overflow', 'Undefined in C++.'],
     ['int total; total += 5;', 'uninitialised variable', 'Garbage starting value.'],
     ['delete p; then std::cout << *p;', 'use after free', 'The memory is gone.'],
     ['v.at(i) inside a try/catch for std::out_of_range', 'no problem', 'at() checks bounds and throws.']],
    'UB means the program can do anything — including appearing to work. Sanitizers (-fsanitize=address,undefined) catch most of these.');

  // ================= Module 1 · Foundations =================
  RK.add({ track: TR, id: '1.1', dom: 1, short: 'Types, I/O & control flow', title: 'Write a C++ program with types, input/output, control flow and functions',
    goal: 'Structure a C++ program, use static types, read and write with streams, write control flow and functions, and avoid arithmetic and I/O traps.',
    parts: [
      P('Anatomy of a program and I/O', 'Explain the parts of a C++ program and read and write with cin and cout.',
        SEC('cpp1', [0, 2]) + pro("Compile with warnings on: <code>g++ -Wall -Wextra -std=c++20 main.cpp</code>. The compiler catches many bugs for free if you let it talk.") + trap("<code>std::cin >> name</code> stops at the first space. Use <code>std::getline(std::cin, name)</code> to read a full line."),
        [['Where does a C++ program start running?', 'int main()', ['The first #include', 'class Program', 'start()'], 'The entry point.'],
         ['Which reads a whole line including spaces?', 'std::getline(std::cin, s)', ['std::cin >> s', 'std::cout << s', 'scanf("%s")'], 'cin >> stops at whitespace.']],
        'cp-hello'),
      P('Static typing, control flow and functions', 'Declare typed variables, branch and loop, and write functions with typed parameters.',
        SEC('cpp1', [1, 3]) + pro("Static types are documentation the compiler checks. A function signature like <code>double average(const std::vector&lt;int&gt;&amp; v)</code> tells a reviewer almost everything.") + trap("A variable's type is fixed at compile time. Assigning 3.7 to an <code>int</code> silently drops the .7."),
        [['What happens when you assign 3.7 to an int?', 'It is truncated to 3', ['It rounds to 4', 'Compile error always', 'It becomes a double'], 'Narrowing conversion.'],
         ['When are C++ types checked?', 'At compile time', ['At run time only', 'Never', 'When the program crashes'], 'Static typing.']],
        'cp-sum'),
      P('The arithmetic and I/O traps', 'Avoid integer division, overflow and stream-state traps.',
        SEC('cpp1', [4]) + pro("When reading numbers, check the stream: <code>if (!(std::cin >> n)) { /* bad input */ }</code>. A failed read leaves the stream in a fail state and every later read fails silently.") + trap("<code>5 / 2</code> is 2 because both operands are ints. Write <code>5.0 / 2</code> or <code>static_cast&lt;double&gt;(a) / b</code>."),
        [['What is 7 / 2 when both are int?', '3', ['3.5', '4', '3.0'], 'Integer division truncates.'],
         ['What happens after cin >> n fails on "abc"?', 'The stream enters a fail state and later reads fail until cleared', ['n becomes 0 and all is fine', 'The program exits', 'It reads "abc" as 0 forever'], 'Check and clear.']],
        'cpx-fix-temps')
    ],
    wrap: { recap: ['Programs start at int main(); compile with -Wall -Wextra.', 'cin >> reads a word; getline reads a line; check the stream after reading.', 'Types are fixed at compile time; narrowing loses data.', 'int / int truncates — cast to double for decimals.'], lab: 'cpx-grades' } });

  // ================= Module 2 · Memory & objects =================
  RK.add({ track: TR, id: '2.1', dom: 2, short: 'Memory, pointers & objects', title: 'Understand memory, pointers, references, vectors and classes',
    goal: 'Explain stack memory and object lifetime, use pointers and references, store data in vectors, and write classes with constructors and methods.',
    parts: [
      P('The stack, pointers and references', 'Explain where variables live and use pointers and references correctly.',
        SEC('cpp2', [0, 1]) + pro("Prefer references for parameters that must exist and pointers only when \"no object\" is a valid value. That rule alone makes signatures self-explanatory.") + trap("A reference must be bound when it is created and can never be re-seated to another object. Assigning to it changes the original object."),
        [['What does int& r = x; create?', 'Another name for x', ['A copy of x', 'A pointer to a new int', 'A constant'], 'Reference = alias.'],
         ['What does *p do when p is a pointer?', 'Accesses the object p points to', ['Multiplies p', 'Deletes p', 'Gets p\'s address'], 'Dereference.']],
        'cpx-refs'),
      P('Vectors and classes', 'Store data in std::vector and model objects with classes, constructors and member functions.',
        SEC('cpp2', [2, 3]) + pro("Use <code>std::vector</code> instead of raw arrays everywhere you can. It knows its size, grows as needed and frees its memory automatically.") + trap("Class members are private by default; struct members are public by default. That is the only difference between the two keywords."),
        [['Default access level of class members?', 'private', ['public', 'protected', 'internal'], 'struct defaults to public.'],
         ['How do you add an element to the end of a vector?', 'v.push_back(x)', ['v.add(x)', 'v.append(x)', 'v += x'], 'Or emplace_back.']],
        'cp-vector'),
      P('Values, references, pointers and lifetimes', 'Choose how to pass objects and spot lifetime bugs.',
        SEC('cpp2', [4]) + pro("Pass big objects as <code>const T&amp;</code>. Passing a 100,000-element vector by value copies every element on every call.") + trap("A function that takes <code>std::vector&lt;int&gt; v</code> (by value) and modifies it changes only its own copy — the caller sees nothing."),
        [['A function must update the caller\'s vector. Parameter type?', 'std::vector<int>&', ['std::vector<int>', 'const std::vector<int>&', 'std::vector<int>*const&&'], 'Non-const reference.'],
         ['Why pass a large object by const reference?', 'No copy, and the function cannot change it', ['It is faster to type', 'It makes a copy', 'It allows null'], 'Efficient and safe.']],
        'cpx-fix-copies')
    ],
    wrap: { recap: ['Locals live on the stack and die at the end of their scope.', 'References are aliases; pointers may be null and can be re-pointed.', 'std::vector over raw arrays; class = private by default.', 'Pass big objects by const&, modify via &; by-value changes a copy.'], lab: null } });

  // ================= Module 3 · The STL =================
  RK.add({ track: TR, id: '3.1', dom: 3, short: 'The STL', title: 'Use STL containers, strings, algorithms and lambdas',
    goal: 'Pick the right container, use map and unordered_map, work with strings and string streams, and replace loops with algorithms, iterators and lambdas.',
    parts: [
      P('Containers, map and unordered_map', 'Pick the right container and count and look up data with maps.',
        SEC('cpp3', [0, 1]) + pro("Reach for <code>std::unordered_map</code> for lookups and counts, and switch to <code>std::map</code> only when you need the keys in sorted order.") + trap("<code>m[key]</code> inserts a default value if the key is missing. Use <code>m.find(key)</code> or <code>m.contains(key)</code> (C++20) to check without inserting."),
        [['What does m["new"] do if "new" is not in the map?', 'Inserts it with a default value', ['Throws an exception', 'Returns null', 'Does nothing'], 'Use find/contains to check.'],
         ['Which container keeps keys sorted?', 'std::map', ['std::unordered_map', 'std::vector', 'std::unordered_set'], 'Tree-based.']],
        'cp-wordfreq'),
      P('Strings, string streams and modern loops', 'Split and parse text with string streams and write range-for loops with auto and const&.',
        SEC('cpp3', [2, 4]) + pro("Parsing a line with <code>std::istringstream</code> and <code>&gt;&gt;</code> is the quickest robust way to split whitespace-separated fields in C++.") + trap("<code>for (auto s : names)</code> copies every string. Write <code>for (const auto&amp; s : names)</code> unless you need a copy."),
        [['Which loop avoids copying each string?', 'for (const auto& s : names)', ['for (auto s : names)', 'for (string s : names)', 'for (auto* s : names)'], 'Reference, not copy.'],
         ['Which class splits a string into words with >>?', 'std::istringstream', ['std::cout', 'std::vector', 'std::regex only'], 'String stream.']],
        'cpx-anagrams'),
      P('Algorithms, iterators and lambdas', 'Sort, search and transform with STL algorithms and custom lambdas.',
        SEC('cpp3', [3, 5]) + pro("A named algorithm (<code>std::sort</code>, <code>std::find_if</code>, <code>std::count_if</code>) tells the reader the intent instantly; a hand-written loop has to be read line by line.") + trap("A sort comparator must be a strict \"less than\": return <code>a.score &gt; b.score</code>, never <code>&gt;=</code>. A non-strict comparator is undefined behaviour."),
        [['What does a lambda passed to std::sort return?', 'true if a should come before b', ['The larger element', 'An index', 'void'], 'Strict weak ordering.'],
         ['Which algorithm finds the first element matching a condition?', 'std::find_if', ['std::sort', 'std::accumulate', 'std::copy'], 'Returns an iterator.']],
        'cp-leader')
    ],
    wrap: { recap: ['vector by default; map for sorted keys; unordered_map for fast lookups.', 'm[key] inserts — use find/contains to test.', 'istringstream splits text; range-for with const auto& avoids copies.', 'Algorithms + lambdas over hand loops; comparators must be strict.'], lab: 'cpx-records' } });

  // ================= Module 4 · Modern C++ =================
  RK.add({ track: TR, id: '4.1', dom: 4, short: 'Modern C++', title: 'Write safe, fast modern C++: RAII, smart pointers, move semantics and templates',
    goal: 'Tie resources to object lifetime with RAII, own heap objects with smart pointers, use move semantics, apply the Rule of Zero/Three/Five, write templates, and use polymorphism.',
    parts: [
      P('RAII and smart pointers', 'Tie resources to object lifetime and own heap objects with unique_ptr and shared_ptr.',
        SEC('cpp4', [0, 1]) + pro("In modern code review, a raw <code>new</code> or <code>delete</code> is a red flag. Use <code>std::make_unique</code> and let destructors clean up.") + trap("<code>std::unique_ptr</code> cannot be copied, only moved. Copy errors at compile time are the type system protecting single ownership."),
        [['Which creates a uniquely owned heap object?', 'std::make_unique<T>()', ['new T without delete', 'std::make_shared<T>() only', 'malloc'], 'Exclusive owner.'],
         ['What does RAII guarantee?', 'Resources are released in the destructor when the object goes out of scope', ['Faster compilation', 'Garbage collection', 'Thread safety'], 'Lifetime = ownership.']],
        'cp-raii'),
      P('Move semantics and the Rule of Zero/Three/Five', 'Explain moves and decide which special member functions a class needs.',
        SEC('cpp4', [2, 3]) + pro("Design classes so they need none of the five special members (Rule of Zero): hold resources in vectors, strings and smart pointers and the compiler-generated versions are correct.") + trap("After <code>std::move(x)</code>, x is valid but unspecified. Do not read its value again; only assign to it or destroy it."),
        [['After auto b = std::move(a);, what can you safely do with a?', 'Assign a new value to it or let it be destroyed', ['Read its old contents', 'Assume it is unchanged', 'Delete it manually'], 'Moved-from state.'],
         ['A class holds only std::string and std::vector members. Rule?', 'Rule of Zero — write no special members', ['Rule of Three', 'Rule of Five', 'Write a destructor always'], 'Members manage themselves.']],
        'cpx-stack'),
      P('Templates and const-correctness', 'Write function templates and mark what does not change as const.',
        SEC('cpp4', [4]) + pro("Mark member functions that do not modify the object as <code>const</code>. Without it, they cannot be called on const objects or through const references.") + trap("Template errors often appear at the call site with pages of output. Read the first error line; it usually names the missing operator or type requirement."),
        [['Why mark a member function const?', 'So it can be called on const objects and promises not to modify', ['It runs faster always', 'It makes it static', 'It hides it'], 'Const-correctness.'],
         ['What does template <typename T> enable?', 'One definition that works for many types', ['Runtime type checks', 'Inheritance', 'Dynamic memory'], 'Generic code.']],
        'cp-template'),
      P('Polymorphism, ownership and generic code', 'Use virtual functions through base-class pointers and own polymorphic objects safely.',
        SEC('cpp4', [5]) + pro("Store polymorphic objects as <code>std::vector&lt;std::unique_ptr&lt;Shape&gt;&gt;</code>: every shape is owned, cleaned up automatically, and called through its virtual functions.") + trap("A base class used polymorphically needs a <code>virtual</code> destructor. Deleting a derived object through a base pointer without one is undefined behaviour."),
        [['Which base-class member must be virtual for safe polymorphic deletion?', 'The destructor', ['The constructor', 'operator=', 'Every getter'], 'virtual ~Shape() = default;'],
         ['How should a vector own polymorphic shapes?', 'std::vector<std::unique_ptr<Shape>>', ['std::vector<Shape>', 'std::vector<Shape*> with manual delete', 'std::vector<void*>'], 'Owned, no slicing.']],
        'cpx-shapes')
    ],
    wrap: { recap: ['RAII: resources released in destructors; no raw new/delete.', 'unique_ptr = one owner (move-only); shared_ptr = shared ownership.', 'Moved-from objects are valid but unspecified; prefer the Rule of Zero.', 'const member functions; templates for generic code; virtual destructor for polymorphic bases.'], lab: null } });

  // ================= Module 5 · Expert =================
  RK.add({ track: TR, id: '5.1', dom: 5, short: 'Undefined behavior & code review', title: 'Review C++ like a senior: undefined behaviour, numeric traps, lifetimes and tools',
    goal: 'Recognise undefined behaviour, use sanitizers and warnings, avoid numeric and lifetime bugs, and apply a reviewer\'s checklist.',
    parts: [
      P('Undefined behaviour: a field guide', 'Recognise the common kinds of undefined behaviour and why "it works on my machine" is not proof.',
        SEC('cpp5', [0, 5]) + pro("Security vulnerabilities in C and C++ software are mostly memory-safety bugs: out-of-bounds writes, use-after-free and dangling pointers. Recognising them is a career skill in both development and security.") + trap("Undefined behaviour can appear to work in testing and fail in production, or change behaviour when you turn on optimisation. Passing tests do not prove absence of UB."),
        [['Which is undefined behaviour?', 'Reading v[v.size()]', ['Calling v.at(0) on a non-empty vector', 'Pushing to a vector', 'Sorting a vector'], 'Out of bounds.'],
         ['Why is "it works on my machine" weak evidence with UB?', 'UB can behave differently with other compilers, flags or inputs', ['It is strong evidence', 'Only Windows has UB', 'UB always crashes'], 'Anything can happen.']],
        'cpx-fix-ub'),
      P('Tools and numeric traps', 'Use warnings and sanitizers, and avoid overflow, signed/unsigned and floating-point traps.',
        SEC('cpp5', [1, 2]) + pro("Add <code>-fsanitize=address,undefined</code> to debug builds and CI. It turns silent memory corruption into a clear report with the exact line.") + trap("Comparing a signed int with <code>v.size()</code> (unsigned) converts the int: <code>-1 &lt; v.size()</code> can be false. Use <code>std::ssize(v)</code> or matching types."),
        [['Which flag catches out-of-bounds and use-after-free at run time?', '-fsanitize=address', ['-O3', '-Wall only', '-static'], 'AddressSanitizer.'],
         ['Is signed integer overflow defined in C++?', 'No — it is undefined behaviour', ['Yes, it wraps around', 'Yes, it saturates', 'Only on 64-bit'], 'Unsigned wraps; signed is UB.']],
        'cp-fixstats'),
      P('Lifetime bugs and a reviewer\'s checklist', 'Find dangling references and apply a structured review checklist.',
        SEC('cpp5', [3, 4]) + pro("Review in passes: ownership and lifetimes first, then bounds and arithmetic, then error handling, then style. Mixing them all into one pass misses the dangerous bugs.") + trap("Storing a reference or iterator into a vector, then calling push_back, can invalidate it when the vector reallocates."),
        [['Returning a reference to a local variable causes…', 'A dangling reference', ['A copy', 'A compile error always', 'A memory leak only'], 'The local is destroyed.'],
         ['What can push_back do to existing iterators into a vector?', 'Invalidate them if the vector reallocates', ['Nothing, ever', 'Sort them', 'Make them const'], 'Reallocation moves elements.']],
        'cp-inventory')
    ],
    wrap: { recap: ['UB (out-of-bounds, overflow, use-after-free, dangling) can look like it works.', 'Warnings + -fsanitize=address,undefined in debug and CI.', 'Watch signed/unsigned comparisons and integer overflow.', 'Review in passes: lifetimes, bounds, errors, style; push_back can invalidate iterators.'], lab: null } });

  RK.add({ track: TR, id: '5.2', dom: 5, short: 'Systems C++', title: 'Write C++ the way real tools are written: parsing, errors and builds',
    goal: 'Parse input defensively, handle errors with exceptions, std::optional and invariants, and organise multi-file programs with a build system.',
    parts: [
      P('Parse input defensively and handle errors', 'Parse lines robustly and choose between exceptions, std::optional and invariants.',
        SEC('cpp6', [0, 1]) + pro("Return <code>std::optional&lt;Record&gt;</code> from a line parser: a bad line gives <code>std::nullopt</code>, the caller counts and skips it, and one corrupt line never kills the run.") + trap("<code>std::stoi(\"12abc\")</code> returns 12 without complaint, and <code>std::stoi(\"abc\")</code> throws. Check how much of the string was consumed if you need strict parsing."),
        [['Good return type for a parser that may fail on a line?', 'std::optional<Record>', ['Record& to a static', 'int error codes only', 'void'], 'Value or nothing.'],
         ['What does std::stoi("abc") do?', 'Throws std::invalid_argument', ['Returns 0', 'Returns -1', 'Crashes silently'], 'Catch it or validate first.']],
        'cpx-logparse'),
      P('Multi-file programs and builds', 'Split code into headers and source files and build it with a build system.',
        SEC('cpp6', [2]) + '<h3>From g++ to CMake</h3><p>Small programs compile with one command: <code>g++ -std=c++20 -Wall main.cpp parser.cpp -o tool</code>. As files multiply, a build system tracks what needs recompiling. A minimal <code>CMakeLists.txt</code> declares the project, the C++ standard and an executable with its sources; <code>cmake -B build</code> then <code>cmake --build build</code> produce it on Linux, macOS or Windows.</p><p>Keep declarations in headers (<code>.hpp</code>) with include guards or <code>#pragma once</code>, definitions in <code>.cpp</code> files, and never put non-inline function definitions in headers — they cause \"multiple definition\" link errors.</p>' +
        pro("Turn warnings into errors in CI (<code>-Werror</code>) so new warnings cannot sneak in. Teams that do this ship noticeably fewer crashes.") + trap("A function declared in a header but never defined in any .cpp compiles fine and then fails at the link step with \"undefined reference\"."),
        [['"undefined reference to parse()" at link time usually means…', 'parse was declared but its definition was not compiled or linked', ['A syntax error', 'A missing semicolon', 'The header is too long'], 'Linker error.'],
         ['What does #pragma once prevent?', 'A header being included twice in one translation unit', ['Linking', 'Warnings', 'Optimisation'], 'Include guard.']],
        'cpx-bank')
    ],
    wrap: { recap: ['Parse defensively; std::optional for "maybe a record".', 'Exceptions for exceptional failures; invariants checked in constructors.', 'Headers declare, .cpp files define; #pragma once.', 'CMake builds multi-file projects; -Werror in CI.'], lab: null } });

  RK.extra(TR, '5.2', [
    ['Which two commands configure and build a CMake project?', 'cmake -B build, then cmake --build build', ['make install, then run', 'g++ CMakeLists.txt', 'cmake --run'], 'Out-of-source build.'],
    ['Where should a class invariant (e.g. balance >= 0) be enforced?', 'In the constructor and every member function that changes state', ['Only in main()', 'In comments', 'Nowhere — trust callers'], 'Objects stay valid.']
  ]);
})();
