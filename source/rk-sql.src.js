/* Code Range — SQL track converted to RangeKit parts (5 modules, 6 lessons). Replaces old stages sql1–sql6.
   Original sections via SEC() + callouts and quick checks; parts paired with the existing SQLite code-runner labs. */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, TR = 'sql';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }

  M('sqlw-m1', 'Which clause?', 'Module 1 combined',
    'Pick the clause that does each job.', ['SELECT', 'WHERE', 'ORDER BY', 'LIMIT', 'DISTINCT', 'AS', 'IS NULL', 'BETWEEN'],
    [['Choose which columns come back', 'SELECT', 'The projection.'],
     ['Keep only rows from Oklahoma', 'WHERE', 'Filters rows before anything else.'],
     ['Show the most expensive first', 'ORDER BY', 'ORDER BY price DESC.'],
     ['Return just the top 10 rows', 'LIMIT', 'Pairs with ORDER BY.'],
     ['List each city once', 'DISTINCT', 'Removes duplicate rows.'],
     ['Rename price * qty to line_total in the output', 'AS', 'Column alias.'],
     ['Find employees with no manager recorded', 'IS NULL', '= NULL is never true.'],
     ['Orders from 1 March to 31 March inclusive', 'BETWEEN', 'Inclusive on both ends.']],
    'SELECT what, FROM where, WHERE which rows, ORDER BY how, LIMIT how many.');
  M('sqlw-m2', 'Which join or aggregate?', 'Module 2 combined',
    'Pick the tool for each report.', ['INNER JOIN', 'LEFT JOIN', 'GROUP BY', 'HAVING', 'COUNT(*)', 'SUM()', 'COUNT(DISTINCT …)'],
    [['Only customers who have placed at least one order, with their orders', 'INNER JOIN', 'Rows that match on both sides.'],
     ['Every customer, including those with zero orders', 'LEFT JOIN', 'Keeps all left-side rows; NULLs where no match.'],
     ['Revenue per city', 'GROUP BY', 'One row per group.'],
     ['Only cities with more than 100 orders', 'HAVING', 'Filters groups, after aggregation.'],
     ['How many rows are in the orders table', 'COUNT(*)', 'Counts rows.'],
     ['Total value of all order lines', 'SUM()', 'Adds a column.'],
     ['How many different customers ordered this month', 'COUNT(DISTINCT …)', 'Unique values only.']],
    'WHERE filters rows, HAVING filters groups. LEFT JOIN when "every X, even with none" appears in the question.');
  M('sqlw-m3', 'Subquery, CTE or window?', 'Module 3 combined',
    'Pick the approach for each question.', ['subquery in WHERE', 'CTE (WITH)', 'window function', 'NOT EXISTS', 'index'],
    [['Customers whose total spend is above the average spend', 'subquery in WHERE', 'Compare against a single computed value.'],
     ['A three-step calculation you want to read top to bottom', 'CTE (WITH)', 'Named steps.'],
     ["Rank customers by spend but keep every customer's row", 'window function', 'RANK() OVER (ORDER BY …).'],
     ['Products a city has never bought, safely with NULLs in the data', 'NOT EXISTS', 'NOT IN breaks if the subquery returns a NULL.'],
     ['A query filtering on email is slow on 5 million rows', 'index', 'An index on the filtered column.']],
    'Subqueries compare, CTEs organise, windows rank and run totals without collapsing rows.');
  M('sqlw-m4', 'Pick the window function', 'Module 4 combined',
    'Pick the window function for each analytics question.', ['ROW_NUMBER()', 'RANK()', 'DENSE_RANK()', 'SUM() OVER (ORDER BY …)', 'LAG()', 'LEAD()', 'SUM() OVER (PARTITION BY …)'],
    [['Number orders 1, 2, 3 within each customer, no ties', 'ROW_NUMBER()', 'Unique numbers.'],
     ['Olympic-style ranking: two golds, then bronze is 3rd', 'RANK()', 'Gaps after ties.'],
     ['Ranking with ties but no gaps (1, 1, 2)', 'DENSE_RANK()', 'No gaps.'],
     ['Running total of revenue by date', 'SUM() OVER (ORDER BY …)', 'Cumulative frame.'],
     ['Compare each month with the month before', 'LAG()', 'Looks back a row.'],
     ['Show the next scheduled delivery beside each delivery', 'LEAD()', 'Looks forward a row.'],
     ["Each product's share of its category total", 'SUM() OVER (PARTITION BY …)', 'Total per group on every row.']],
    'PARTITION BY = per group; ORDER BY inside OVER = sequence; the ranking trio differs only in how ties are numbered.');
  O('sqlw-m5', 'Change production data safely', 'Module 5 combined',
    'Put the steps of a safe bulk update in order.',
    [['Write the SELECT that finds exactly the rows you mean to change', 'Prove the WHERE clause first.'],
     ['Check the row count against what you expect', 'Surprises stop here.'],
     ['BEGIN a transaction', 'Nothing is permanent yet.'],
     ['Run the UPDATE with the same WHERE clause', 'Same filter you tested.'],
     ['Verify the changed rows with a SELECT inside the transaction', 'Look before you commit.'],
     ['COMMIT if correct, ROLLBACK if not', 'All or nothing.']],
    'SELECT first, transaction always, verify before COMMIT. An UPDATE without WHERE changes every row.');
  M('sqlx-index', 'Will an index help?', '5.1 lab',
    'Decide whether an index is the right fix.', ['index helps', 'index will not help', 'composite index'],
    [['WHERE email = ? on a 5-million-row users table', 'index helps', 'Selective equality filter.'],
     ['WHERE status = \'active\' when 98% of rows are active', 'index will not help', 'Low selectivity: scanning is cheaper.'],
     ['WHERE customer_id = ? AND order_date >= ? on a big orders table', 'composite index', 'Index (customer_id, order_date) in that order.'],
     ['A 200-row lookup table', 'index will not help', 'Tiny tables are scanned instantly.'],
     ['JOIN orders ON orders.customer_id = customers.id is slow', 'index helps', 'Index the foreign key.'],
     ['WHERE LOWER(name) = \'phil\'', 'index will not help', 'A function on the column hides a plain index (unless you build an expression index).']],
    'Indexes help selective filters and joins on big tables; they cost space and slow writes, so add them where EXPLAIN shows a scan.');

  // ================= Module 1 · Querying =================
  RK.add({ track: TR, id: '1.1', dom: 1, short: 'SELECT, WHERE, ORDER BY', title: 'Query a database: choose columns, filter rows, sort and limit',
    goal: 'Write SELECT queries that choose columns, filter with WHERE, sort, limit, remove duplicates, compute columns and handle NULL correctly.',
    parts: [
      P('The shape of a query and WHERE', 'Write a SELECT with FROM and WHERE, combining conditions correctly.',
        SEC('sql1', [0, 1]) + pro("Start every unfamiliar query with <code>SELECT * FROM table LIMIT 5</code> to see real column names and sample values before you filter.") + trap("<code>AND</code> binds tighter than <code>OR</code>. <code>WHERE state = 'OK' OR state = 'TX' AND total > 100</code> is not what it looks like — add parentheses."),
        [['Which clause filters rows?', 'WHERE', ['SELECT', 'ORDER BY', 'GROUP BY'], 'Before grouping.'],
         ["How do you match text that starts with 'Tul'?", "LIKE 'Tul%'", ["= 'Tul*'", "LIKE 'Tul_'", "CONTAINS 'Tul'"], '% is any number of characters.']],
        'sq-select'),
      P('Sorting, limiting, distinct and computed columns', 'Sort and limit results, remove duplicates and compute new columns with aliases.',
        SEC('sql1', [2, 3]) + pro("Pair <code>LIMIT</code> with <code>ORDER BY</code> every time. Without an order, \"top 10\" is just whichever 10 rows the database found first.") + trap("You usually cannot use a column alias from SELECT in the WHERE clause of the same query — WHERE runs first. Repeat the expression or use a subquery/CTE."),
        [['What does ORDER BY total DESC do?', 'Sorts largest total first', ['Sorts smallest first', 'Removes duplicate totals', 'Groups by total'], 'DESC = descending.'],
         ['What does SELECT DISTINCT city return?', 'Each city once', ['Only the first city', 'Cities with one row', 'Cities sorted'], 'Removes duplicates.']],
        'sq-filter'),
      P('Filtering precisely and the NULL trap', 'Filter on missing values correctly and write precise ranges.',
        SEC('sql1', [4]) + pro("When a report's numbers look low, check for NULLs first. Filters like <code>bonus &lt; 1000</code> silently drop every row where bonus is NULL.") + trap("<code>WHERE manager = NULL</code> matches nothing, ever. Use <code>IS NULL</code> / <code>IS NOT NULL</code>."),
        [['Correct way to find rows with no phone number?', 'WHERE phone IS NULL', ['WHERE phone = NULL', "WHERE phone = ''", 'WHERE phone == NULL'], 'NULL is unknown, not a value.'],
         ['Is BETWEEN 1 AND 5 inclusive?', 'Yes, both ends', ['No, neither end', 'Only the start', 'Only the end'], 'Inclusive.']],
        'sqx-fix-null')
    ],
    wrap: { recap: ['SELECT columns FROM table WHERE filter ORDER BY sort LIMIT n.', 'AND binds before OR — use parentheses.', 'DISTINCT removes duplicates; AS names computed columns.', 'NULL needs IS NULL; comparisons with NULL are never true.'], lab: 'sqx-between' } });

  // ================= Module 2 · Aggregation & joins =================
  RK.add({ track: TR, id: '2.1', dom: 2, short: 'Aggregation & joins', title: 'Summarise with GROUP BY and combine tables with JOIN',
    goal: 'Aggregate with COUNT, SUM, AVG, MIN and MAX, group and filter groups with HAVING, join tables, and avoid the join fan-out trap.',
    parts: [
      P('Aggregates and GROUP BY', 'Summarise data with aggregate functions, GROUP BY and HAVING.',
        SEC('sql2', [0, 1]) + pro("Every column in SELECT must either be in GROUP BY or inside an aggregate. If a database lets you break that rule (SQLite and old MySQL do), the value you get is arbitrary.") + trap("<code>WHERE</code> filters rows before grouping; <code>HAVING</code> filters groups after. <code>WHERE COUNT(*) > 5</code> is an error."),
        [['Which clause keeps only groups with more than 5 orders?', 'HAVING COUNT(*) > 5', ['WHERE COUNT(*) > 5', 'GROUP BY COUNT(*) > 5', 'LIMIT 5'], 'HAVING filters groups.'],
         ['COUNT(*) vs COUNT(column)?', 'COUNT(column) skips NULLs; COUNT(*) counts every row', ['They are identical', 'COUNT(*) skips NULLs', 'COUNT(column) counts distinct values'], 'NULL handling.']],
        'sq-group'),
      P('JOIN — combine tables', 'Join two tables on a key and put joins and aggregates together.',
        SEC('sql2', [2, 3]) + pro("Always qualify columns with table aliases in a join (<code>o.total</code>, <code>c.city</code>). Ambiguous names break the moment someone adds a column.") + trap("A join without an <code>ON</code> condition (or with the wrong one) multiplies every row by every row — a cross join."),
        [['Which join returns only rows that match on both sides?', 'INNER JOIN', ['LEFT JOIN', 'FULL OUTER JOIN', 'CROSS JOIN'], 'The default JOIN.'],
         ['What usually goes in the ON clause?', 'The key that links the tables, e.g. o.customer_id = c.id', ['A filter like total > 100 only', 'The ORDER BY column', 'Nothing'], 'Foreign key = primary key.']],
        'sq-join'),
      P('Join types and the fan-out trap', 'Pick INNER versus LEFT joins and avoid double-counting when joining one-to-many tables.',
        SEC('sql2', [4]) + pro("Before trusting a joined total, compare it with the total from the base table alone. If the joined number is bigger, a one-to-many join is duplicating rows.") + trap("A <code>WHERE</code> condition on the right table of a LEFT JOIN turns it back into an INNER JOIN. Put that condition in the <code>ON</code> clause instead."),
        [['Report must include customers with zero orders. Which join?', 'LEFT JOIN from customers to orders', ['INNER JOIN', 'CROSS JOIN', 'RIGHT JOIN from customers'], 'Keep all customers.'],
         ['Revenue doubled after joining order lines to shipments. Likely cause?', 'Fan-out: one row per order line per shipment', ['A NULL in revenue', 'Wrong ORDER BY', 'Missing LIMIT'], 'One-to-many duplication.']],
        'sqx-fix-fanout')
    ],
    wrap: { recap: ['Aggregates: COUNT, SUM, AVG, MIN, MAX; non-aggregated columns belong in GROUP BY.', 'WHERE filters rows, HAVING filters groups.', 'INNER = matches only; LEFT = every left row, NULLs where no match.', 'Watch fan-out on one-to-many joins; a WHERE on the right table kills a LEFT JOIN.'], lab: 'sqx-leftjoin' } });

  // ================= Module 3 · Pro =================
  RK.add({ track: TR, id: '3.1', dom: 3, short: 'Subqueries, CTEs & windows', title: 'Write advanced queries with subqueries, CTEs and window functions',
    goal: 'Nest queries, organise multi-step logic with CTEs, rank with window functions, and use EXISTS safely instead of NOT IN.',
    parts: [
      P('Subqueries and CTEs', 'Use a subquery to compare against a computed value and break logic into named CTE steps.',
        SEC('sql3', [0, 1]) + pro("Write complex reports as a chain of CTEs, each a small, testable step: <code>WITH spend AS (...), ranked AS (...) SELECT ...</code>. Reviewers can check each step on its own.") + trap("A subquery used with <code>=</code> must return exactly one value. If it can return several rows, use <code>IN</code> or <code>EXISTS</code>."),
        [['What does WITH name AS (...) create?', 'A named temporary result (CTE) for this query', ['A permanent table', 'An index', 'A stored procedure'], 'Common table expression.'],
         ['A subquery compared with = returns 3 rows. What happens?', 'An error (or undefined behaviour) — = needs one value', ['It uses the first row', 'It averages them', 'It returns 3 result sets'], 'Use IN.']],
        'sq-cte'),
      P('Window functions, modeling and performance', 'Rank rows with window functions without collapsing them, and note the basics of performance.',
        SEC('sql3', [2, 3]) + pro("Window functions replace a lot of self-joins and correlated subqueries: shorter, faster and much easier to read.") + trap("You cannot filter on a window function in WHERE of the same query. Compute it in a CTE, then filter in the outer query."),
        [['Key difference between GROUP BY and a window function?', 'A window function keeps every row', ['Window functions cannot sum', 'GROUP BY keeps every row', 'There is none'], 'OVER () adds a value per row.'],
         ['How do you keep only rank 1 from RANK() OVER (...)?', 'Compute it in a CTE, then WHERE rnk = 1 outside', ['WHERE RANK() = 1', 'HAVING RANK() = 1', 'LIMIT 1 always'], 'Windows run after WHERE.']],
        'sq-window'),
      P('EXISTS and the NOT IN trap', 'Use EXISTS and NOT EXISTS correctly and avoid NOT IN with NULLs.',
        SEC('sql3', [4]) + pro("Default to <code>NOT EXISTS</code> for \"never did X\" questions. It is NULL-safe and usually at least as fast.") + trap("If the subquery in <code>NOT IN (...)</code> returns even one NULL, the whole condition becomes unknown and the query returns no rows."),
        [['Why can NOT IN return zero rows unexpectedly?', 'A NULL in the subquery makes every comparison unknown', ['NOT IN is not valid SQL', 'It only works on numbers', 'It needs an index'], 'Three-valued logic.'],
         ['Safer pattern for "customers who never ordered"?', 'NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)', ['NOT IN with SELECT NULL', 'INNER JOIN orders', 'GROUP BY customer'], 'Or LEFT JOIN ... WHERE o.id IS NULL.']],
        'sqx-not-exists')
    ],
    wrap: { recap: ['Subqueries compare against computed values; = needs exactly one row.', 'CTEs name each step of a long query.', 'Window functions add per-row values without collapsing rows; filter them in an outer query.', 'Prefer NOT EXISTS over NOT IN when NULLs are possible.'], lab: 'sqx-above-avg' } });

  // ================= Module 4 · Advanced analytics =================
  RK.add({ track: TR, id: '4.1', dom: 4, short: 'Window functions in depth', title: 'Do analytics with partitions, rankings, running totals and LAG/LEAD',
    goal: 'Partition windows, use ROW_NUMBER, RANK and DENSE_RANK, build running and moving totals with frames, compare periods with LAG and LEAD, and solve top-N per group.',
    parts: [
      P('Partitions and the ranking family', 'Partition a window and choose between ROW_NUMBER, RANK and DENSE_RANK.',
        SEC('sql4', [0, 1]) + pro("\"Top 3 products per category\" is the classic analytics interview question: ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC), then keep rn &lt;= 3.") + trap("RANK leaves gaps after ties (1, 1, 3); DENSE_RANK does not (1, 1, 2); ROW_NUMBER never ties (1, 2, 3)."),
        [['Scores 90, 90, 80 — what does RANK() give the 80?', '3', ['2', '1', '4'], 'Gap after the tie.'],
         ['What does PARTITION BY city do in a window?', 'Restarts the calculation for each city', ['Filters to one city', 'Sorts by city', 'Groups rows into one per city'], 'Per-group windows.']],
        'sq-partition'),
      P('Running totals, moving windows and LAG/LEAD', 'Build running totals and moving averages and compare each row with the previous one.',
        SEC('sql4', [2, 3]) + pro("Month-over-month growth is <code>(revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month)</code> — a one-line answer to a question managers ask weekly.") + trap("LAG returns NULL for the first row because there is no previous row. Decide whether that should show as NULL, 0 or be filtered out."),
        [['What does LAG(revenue) return for each row?', "The previous row's revenue in the window order", ['The next row', 'The average', 'The first row'], 'Look back one row.'],
         ['Which frame gives a 3-row moving average?', 'ROWS BETWEEN 2 PRECEDING AND CURRENT ROW', ['RANGE UNBOUNDED', 'ROWS 3 FOLLOWING', 'PARTITION BY 3'], 'Current + 2 before.']],
        'sq-running'),
      P('Top-N per group, shares and frames', 'Solve top-N per group and share-of-total problems, and control the frame.',
        SEC('sql4', [4]) + pro("Share of total is <code>value * 1.0 / SUM(value) OVER (PARTITION BY group)</code>. Multiply by 1.0 so integer division does not turn every share into 0.") + trap("With ORDER BY inside OVER and no frame, many databases use RANGE … CURRENT ROW, so tied rows get the same running total. Specify ROWS if you need row-by-row."),
        [['Why multiply by 1.0 in a share-of-total calculation?', 'To avoid integer division returning 0', ['To round the result', 'To sort it', 'It is required syntax'], 'Integer ÷ integer = integer.'],
         ['Best way to get each customer\'s single largest order?', 'ROW_NUMBER() partitioned by customer, ordered by total DESC, keep 1', ['MAX(total) with every column', 'LIMIT 1', 'DISTINCT customer'], 'Top-1 per group.']],
        'sqx-top-per-group')
    ],
    wrap: { recap: ['PARTITION BY restarts the window per group; ORDER BY inside OVER sets the sequence.', 'ROW_NUMBER (no ties), RANK (gaps), DENSE_RANK (no gaps).', 'SUM() OVER (ORDER BY …) = running total; frames control moving windows.', 'LAG/LEAD compare with previous/next rows; first row LAG is NULL.'], lab: 'sqx-share' } });

  // ================= Module 5 · Performance & real-world =================
  RK.add({ track: TR, id: '5.1', dom: 5, short: 'Performance & modeling', title: 'Make queries fast and schemas sound',
    goal: 'Read a query plan, add the right index, use transactions and ACID correctly, normalise a schema, and write conditional logic with CASE.',
    parts: [
      P('Indexes and query plans', 'Explain what an index does, read EXPLAIN output, and decide when an index helps.',
        SEC('sql5', [0, 4]) + pro("When a query is slow, run <code>EXPLAIN QUERY PLAN</code> (SQLite) or <code>EXPLAIN ANALYZE</code> (PostgreSQL) before changing anything. A \"SCAN\" of a big table is the usual culprit.") + trap("Every index speeds up some reads and slows down every insert and update. Add indexes for real, measured problems."),
        [['What does a SCAN on a large table in a query plan usually mean?', 'Every row is read — an index may help', ['The query is cached', 'The table is empty', 'The index is being used'], 'Full table scan.'],
         ['Cost of adding many indexes?', 'Slower writes and more storage', ['Slower SELECTs', 'Lost data', 'None'], 'Indexes are maintained on every write.']],
        'sqlx-index'),
      P('Transactions, ACID and normalization', 'Use transactions for multi-step changes and normalise a schema to remove duplication.',
        SEC('sql5', [1, 2]) + pro("Money movements always go in one transaction: debit and credit succeed together or not at all.") + trap("Normalising removes duplicated facts, but reporting queries may then need several joins. Denormalise deliberately (for reporting), never by accident."),
        [['What does the A in ACID mean?', 'Atomicity: all of the transaction happens or none of it', ['Availability', 'Accuracy', 'Asynchronous'], 'All or nothing.'],
         ["Storing a customer's address on every order row breaks which idea?", 'Normalization — the same fact is stored in many places', ['Atomicity', 'Indexing', 'Isolation'], 'Update anomalies.']],
        'sqx-selfjoin'),
      P('CASE and conditional aggregation', 'Bucket values with CASE and pivot data with conditional aggregation.',
        SEC('sql5', [3]) + '<p>CASE is SQL\'s if/else: <code>CASE WHEN total >= 500 THEN \'large\' WHEN total >= 100 THEN \'medium\' ELSE \'small\' END</code>. Inside an aggregate it becomes a pivot: <code>SUM(CASE WHEN city = \'Tulsa\' THEN qty ELSE 0 END) AS tulsa_qty</code> turns rows into one column per city.</p>' +
        pro("Conditional aggregation answers \"compare A vs B in one row\" questions without running two queries or exporting to a spreadsheet.") + trap("A CASE with no ELSE returns NULL for unmatched rows. Inside SUM that is harmless; inside COUNT it changes what you count."),
        [['What does a CASE expression return when no WHEN matches and there is no ELSE?', 'NULL', ['0', 'An error', 'The first WHEN value'], 'Add ELSE explicitly.'],
         ['SUM(CASE WHEN status = \'paid\' THEN amount ELSE 0 END) gives…', 'The total of paid amounts only', ['The count of paid rows', 'All amounts', 'An error'], 'Conditional aggregation.']],
        'sq-case')
    ],
    wrap: { recap: ['EXPLAIN first; a SCAN on a big table points to a missing index.', 'Indexes speed reads and cost writes.', 'Transactions are atomic: COMMIT all or ROLLBACK all.', 'CASE buckets values; SUM(CASE …) pivots rows into columns.'], lab: 'sqx-pivot' } });

  RK.add({ track: TR, id: '5.2', dom: 5, short: 'Real-world SQL', title: 'Design tables with constraints, change data safely, handle messy data and stop SQL injection',
    goal: 'Create tables with keys and constraints, run updates and upserts inside transactions, clean dates and text, and always use parameterised queries.',
    parts: [
      P('Constraints and changing data safely', 'Define tables with keys and constraints and change data inside transactions.',
        SEC('sql6', [0, 1]) + pro("Let the database enforce the rules: NOT NULL, UNIQUE, CHECK and FOREIGN KEY catch bad data no matter which app or script inserts it.") + trap("<code>UPDATE products SET price = 0</code> with no WHERE clause changes every row. Write and run the SELECT with the same WHERE first."),
        [['Which constraint stops two users registering the same email?', 'UNIQUE', ['NOT NULL', 'CHECK', 'DEFAULT'], 'No duplicates.'],
         ['Safest way to run a risky UPDATE?', 'Test the WHERE with a SELECT, then BEGIN, UPDATE, verify, COMMIT', ['Run it and check later', 'Drop the table first', 'Use DELETE instead'], 'Transaction + verify.']],
        'sqx-ddl'),
      P('Messy data and SQL injection', 'Clean dates and text, and build queries with parameters instead of string concatenation.',
        SEC('sql6', [2, 3]) + pro("Store dates as ISO 8601 text (<code>2026-12-07</code>) or a real date type. ISO dates sort correctly as text, and every tool understands them.") + trap("Building SQL with f-strings or <code>+</code> from user input is SQL injection, even for \"internal\" tools. Use placeholders: <code>cur.execute('SELECT * FROM users WHERE email = ?', (email,))</code>."),
        [['How should user input reach a SQL query?', 'Through parameter placeholders (?, %s, :name)', ['Concatenated into the string', 'Escaped by hand with replace()', 'Through an f-string'], 'Parameterised queries.'],
         ['Why store dates as YYYY-MM-DD?', 'They sort and compare correctly, and parse everywhere', ['They use less space than numbers', 'SQL requires it', 'Time zones disappear'], 'ISO 8601.']],
        'sqx-funnel')
    ],
    wrap: { recap: ['Constraints (NOT NULL, UNIQUE, CHECK, FK) protect data at the source.', 'SELECT the WHERE first; change data inside a transaction; verify; COMMIT.', 'Upsert = INSERT … ON CONFLICT DO UPDATE.', 'Never build SQL from user input — use placeholders.'], lab: 'sqx-upsert' } });

  RK.extra(TR, '5.2', [
    ['What does INSERT … ON CONFLICT (sku) DO UPDATE do?', 'Inserts a new row, or updates the existing row with that sku', ['Always fails on duplicates', 'Deletes the old row', 'Creates an index'], 'Upsert.'],
    ['Which constraint links orders.customer_id to customers.id?', 'FOREIGN KEY', ['PRIMARY KEY on orders', 'UNIQUE', 'CHECK'], 'Referential integrity.']
  ]);
})();
