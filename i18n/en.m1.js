/* English: Module 1. Basics and linear algorithms */
(function () {
  const py = (s, ...v) => String.raw(s, ...v).replace(/^\n/, "").replace(/\s+$/, "");
  EPI18N.content("en", "m1", {
    title: "Basics and linear algorithms",
    summary: "Variables and data types, input and output, arithmetic (//, %, **), the math module.",
    lessons: [
      {
        id: "l1",
        title: "First program: print()",
        blocks: [
          { html: `
              <p>A Python program is a sequence of commands executed <b>from top to bottom</b>, one line at a time. An algorithm whose commands go strictly one after another, with no branching or repetition, is called <b>linear</b>.</p>
              <p>The <code>print()</code> function displays data on the screen. You can pass it several values separated by commas — they are printed with spaces between them, followed by a line break.</p>` },
          { code: py`
print("Hello, world!")
print("Sum:", 2 + 3)
print(10, 20, 30)
print()            # empty line
print("The end")` },
          { html: `
              <h3>The sep and end parameters</h3>
              <p><code>sep</code> (separator) — what goes <b>between</b> the values (a space by default).<br>
              <code>end</code> — what goes <b>at the end</b> of the output (the newline character <code>\\n</code> by default).</p>` },
          null,
          { html: `
              <h3>Comments</h3>
              <p>Everything after the <code>#</code> symbol is ignored by the interpreter. Comments are written for people: to explain the code or to temporarily “switch off” a line.</p>` },
          { title: "Typical UNT question", html: `<p>What does <code>print("A", "B", sep="", end="*")</code> output? Answer: <code>AB*</code> — an empty string between the values, an asterisk at the end, and no line break.</p>` },
          { title: "Code style: PEP 8", html: `<p>PEP 8 is the official style guide for Python code. The essentials to start with: indentation is 4 spaces; spaces around <code>=</code>, <code>+</code>, <code>==</code> and after a comma (<code>a = b + 1</code>, <code>print(x, y)</code>); but <b>no</b> spaces around <code>=</code> for keyword arguments (<code>sep="-"</code>); clear lowercase variable names with underscores (<code>total_sum</code>, not <code>TS</code>); lines no longer than 79 characters.</p>` },
        ],
      },
      {
        id: "l2",
        title: "Variables and data types",
        blocks: [
          { html: `
              <p>A <b>variable</b> is a name that refers to a value in memory. A value is assigned with the <code>=</code> operator.</p>
              <p><b>Naming rules:</b> Latin letters, digits and <code>_</code>; cannot start with a digit; keywords (<code>if</code>, <code>for</code>, <code>class</code>…) are not allowed. Case matters: <code>sum</code> and <code>Sum</code> are different variables.</p>
              <h3>Basic types</h3>
              <table>
                <tr><th>Type</th><th>What it stores</th><th>Example</th></tr>
                <tr><td><code>int</code></td><td>an integer of any size</td><td><code>42</code>, <code>-7</code>, <code>10**100</code></td></tr>
                <tr><td><code>float</code></td><td>a real (floating-point) number</td><td><code>3.14</code>, <code>2.0</code>, <code>1e-3</code></td></tr>
                <tr><td><code>str</code></td><td>a string (text)</td><td><code>"Hello"</code>, <code>'5'</code></td></tr>
                <tr><td><code>bool</code></td><td>a boolean value</td><td><code>True</code>, <code>False</code></td></tr>
              </table>
              <h3>Dynamic typing</h3>
              <p>In Python the type belongs to the <b>value</b>, not to the variable. The same variable can hold a number first and a string later. You can find out the type with the <code>type()</code> function.</p>` },
          { code: py`
x = 5
print(x, type(x))
x = 5 / 2
print(x, type(x))
x = "five"
print(x, type(x))
x = 3 > 2
print(x, type(x))` },
          { html: `<h3>Type conversion</h3><p>The functions <code>int()</code>, <code>float()</code>, <code>str()</code>, <code>bool()</code> create a value of the required type. <code>int()</code> of a real number <b>drops</b> the fractional part (it does not round!).</p>` },
          { code: py`
print(int("42") + 1)     # string -> number
print(float("3.5") * 2)
print(str(10) + "5")     # string concatenation
print(int(3.99), int(-3.99))
print(bool(0), bool(7), bool(""))` },
          { title: "Careful", html: `<p><code>int("3.5")</code> raises a <code>ValueError</code>: a string with a decimal point must first be turned into a <code>float</code>: <code>int(float("3.5"))</code>.</p>` },
          { html: `<h3>Precision of real numbers</h3><p>A computer stores a <code>float</code> in binary, and many decimal fractions (such as 0.1) are infinite in binary — so they are stored with a tiny error. Real numbers must not be compared with <code>==</code>: compare them with a tolerance or round them.</p>` },
          { code: py`
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 10) == 0.3)
print(abs((0.1 + 0.2) - 0.3) < 1e-9)    # comparison with a tolerance
print(10 ** 20, 1e20)                   # int is exact, float is approximate` },
          { html: `<h3>Multiple assignment</h3><p>Python lets you assign several values at once and swap variables without a third variable.</p>` },
          { code: py`
a, b, c = 1, 2, 3
print(a, b, c)
a, b = b, a        # swap the values
print(a, b)
x = y = 0          # one value for two variables
print(x, y)` },
        ],
      },
      {
        id: "l3",
        title: "Reading input: input()",
        blocks: [
          { html: `
              <p>The <code>input()</code> function reads <b>one line</b> typed by the user and <b>always returns a string</b> (<code>str</code>). To work with a number, the result has to be converted.</p>
              <div class="note"><div class="note-title">How to enter data on this site</div><p>Before running, type the data into the “Input (stdin)” field: each line of the field is the result of one <code>input()</code> call. In the examples below the data is already filled in.</p></div>` },
          { code: py`
a = int(input())
b = int(input())
print("Sum:", a + b)` },
          { html: `<p>And here is what happens if you forget <code>int()</code>: strings are not added, they are <b>concatenated</b>.</p>` },
          null,
          { html: `<h3>Several numbers on one line</h3><p>If numbers are entered on one line separated by spaces, use <code>split()</code> (split the string by spaces) and <code>map(int, ...)</code> (apply <code>int</code> to each part).</p>` },
          null,
          { html: `<p>You can put a prompt inside <code>input()</code>: <code>name = input("Enter your name: ")</code>. Prompts are not printed when tasks are checked automatically, so you can leave them in.</p>` },
        ],
      },
      {
        id: "l4",
        title: "Arithmetic operations",
        blocks: [
          { html: `
              <table>
                <tr><th>Operation</th><th>Meaning</th><th>Example</th><th>Result</th></tr>
                <tr><td><code>+ - *</code></td><td>addition, subtraction, multiplication</td><td><code>7 * 3</code></td><td><code>21</code></td></tr>
                <tr><td><code>/</code></td><td>division (always <code>float</code>)</td><td><code>6 / 2</code></td><td><code>3.0</code></td></tr>
                <tr><td><code>//</code></td><td>integer division (rounds <b>down</b>)</td><td><code>7 // 2</code></td><td><code>3</code></td></tr>
                <tr><td><code>%</code></td><td>remainder of division</td><td><code>7 % 2</code></td><td><code>1</code></td></tr>
                <tr><td><code>**</code></td><td>exponentiation</td><td><code>2 ** 10</code></td><td><code>1024</code></td></tr>
              </table>` },
          { code: py`
print(7 / 2, 7 // 2, 7 % 2, 2 ** 10)
print(6 / 2)           # division / always gives a float
print(2 ** 0.5)        # a root via a power` },
          { html: `
              <h3>Operator precedence</h3>
              <ol><li><code>**</code> (evaluated <b>right to left</b>: <code>2 ** 3 ** 2 = 2 ** 9</code>)</li>
              <li>unary minus <code>-x</code></li>
              <li><code>* / // %</code> (left to right)</li>
              <li><code>+ -</code></li></ol>
              <p>Parentheses change the order. Note: <code>-2 ** 2</code> equals <code>-4</code>, because the power is evaluated before the minus.</p>` },
          null,
          { html: `<h3>Dividing negative numbers</h3><p><code>//</code> rounds the result <b>down</b> (towards minus infinity), and the sign of the remainder <code>%</code> matches the sign of the divisor. The equality <code>a == (a // b) * b + a % b</code> always holds.</p>` },
          { code: py`
print(-7 // 2, -7 % 2)    # -4 and 1, because -4 * 2 + 1 = -7
print(7 // -2, 7 % -2)    # -4 and -1` },
          { html: `<h3>The key UNT trick: digits of a number</h3><p><code>n % 10</code> is the last digit, <code>n // 10</code> is the number without its last digit, <code>n % 100</code> is the last two digits.</p>` },
          { code: py`
n = 472
a = n // 100        # hundreds
b = n // 10 % 10    # tens
c = n % 10          # units
print(a, b, c)
print("Sum of digits:", a + b + c)` },
          { html: `<h3>Compound assignment operators</h3><p><code>x += 5</code> is the same as <code>x = x + 5</code>. <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>, <code>**=</code> work the same way.</p>` },
        ],
      },
      {
        id: "l5",
        title: "The math module and rounding",
        blocks: [
          { html: `
              <p>The <code>math</code> module contains mathematical functions. It is loaded with <code>import math</code>, and functions are called with a dot.</p>
              <table>
                <tr><th>Function</th><th>What it does</th><th>Example</th></tr>
                <tr><td><code>math.sqrt(x)</code></td><td>square root (float)</td><td><code>math.sqrt(16)</code> → <code>4.0</code></td></tr>
                <tr><td><code>math.ceil(x)</code></td><td>round up</td><td><code>math.ceil(4.1)</code> → <code>5</code></td></tr>
                <tr><td><code>math.floor(x)</code></td><td>round down</td><td><code>math.floor(-4.1)</code> → <code>-5</code></td></tr>
                <tr><td><code>math.trunc(x)</code></td><td>drop the fractional part</td><td><code>math.trunc(-4.7)</code> → <code>-4</code></td></tr>
                <tr><td><code>math.gcd(a, b)</code></td><td>GCD</td><td><code>math.gcd(12, 18)</code> → <code>6</code></td></tr>
                <tr><td><code>math.pi</code>, <code>math.e</code></td><td>the constants π and e</td><td><code>3.14159…</code></td></tr>
              </table>` },
          null,
          { html: `<p>You can import only the functions you need: <code>from math import sqrt, pi</code> — then they are called without <code>math.</code>.</p>
              <h3>Built-in round() and abs()</h3>
              <p><code>abs(x)</code> is the absolute value. <code>round(x, n)</code> rounds to <code>n</code> digits. An important detail: at exactly <code>.5</code> Python rounds to the <b>nearest even number</b> (“banker's rounding”).</p>` },
          null,
          { html: `<h3>Example: the hypotenuse</h3>` },
          { code: py`
from math import sqrt
a = float(input())
b = float(input())
c = sqrt(a ** 2 + b ** 2)
print("Hypotenuse:", c)` },
          { title: "Remember", html: `<p><code>int()</code> and <code>math.trunc()</code> drop the fractional part, <code>math.floor()</code> rounds down, <code>math.ceil()</code> rounds up. For positive numbers <code>int</code> and <code>floor</code> agree, for negative ones they do not: <code>int(-2.5) = -2</code>, <code>floor(-2.5) = -3</code>.</p>` },
        ],
      },
    ],
    tasks: [
      {
        id: "t1",
        title: "Calculator",
        statement: `<p>Two integers <code>a</code> and <code>b</code> are given (each on its own line, <code>b ≠ 0</code>).</p>
            <p>On the first line print, separated by spaces, their sum, the difference <code>a − b</code> and the product. On the second line — the integer quotient <code>a // b</code> and the remainder <code>a % b</code>.</p>`,
        starter: py`
a = int(input())
b = int(input())
# your code
`,
        hint: `<p>For the first line one <code>print()</code> with three expressions separated by commas is enough.</p>`,
      },
      {
        id: "t2",
        title: "Digits of a three-digit number",
        statement: `<p>A three-digit natural number <code>n</code> is given.</p>
            <p>On the first line print the sum of its digits. On the second line — the number written with the same digits in reverse order (leading zeros are not printed: for <code>120</code> the answer is <code>21</code>).</p>
            <p>Solve the task <b>without strings or loops</b>, using arithmetic only.</p>`,
        hint: `<p>The digits are <code>n // 100</code>, <code>n // 10 % 10</code>, <code>n % 10</code>. Build the reversed number as <code>c * 100 + b * 10 + a</code> — then the leading zero disappears by itself.</p>`,
      },
      {
        id: "t3",
        title: "Digital clock",
        statement: `<p><code>n</code> seconds have passed since the start of the day (<code>0 ≤ n ≤ 10<sup>7</sup></code>; if more than a day has passed, the clock wraps around).</p>
            <p>Print what the clock shows in the format <code>H:MM:SS</code>: hours without a leading zero (0 to 23), minutes and seconds always with two digits.</p>`,
        hint: `<p>First take <code>n % 86400</code> (seconds in a day). Hours — <code>n // 3600</code>, minutes — <code>n % 3600 // 60</code>, seconds — <code>n % 60</code>. To print minutes with two digits, print <code>m // 10</code> and <code>m % 10</code> separately with <code>sep=""</code>.</p>`,
      },
    ],
    quiz: [
      { q: "What does the program output?", explain: "<code>//</code> is integer division: 7 // 2 = 3. <code>%</code> is the remainder: 7 = 3·2 + 1. Both results are integers because both operands are integers." },
      { q: "The user entered the number 25. What does the program output?", options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "Error"], explain: "<code>input()</code> always returns a string, even if digits were entered. To get a number you need <code>int(input())</code>." },
      { q: "What is the value of the expression?", explain: "Exponentiation is evaluated <b>right to left</b>: first 3 ** 2 = 9, then 2 ** 9 = 512." },
      { q: "What does the program output?", explain: "<code>sep</code> is placed only <b>between</b> the values (A-B-C), and <code>end</code> once at the end (!)." },
      { q: "Which of these are valid variable names in Python?", explain: "A name cannot start with a digit (<code>2var</code>), contain a hyphen (<code>my-var</code> is read as subtraction) or be a keyword (<code>class</code>). A leading underscore is allowed." },
      { q: "Which expressions evaluate to the real number 2.0 (type float)? Assume the math module is imported.", explain: "Division <code>/</code> always gives a float. <code>math.sqrt</code> returns a float. <code>//</code> gives a float if at least one operand is a float (8.0 // 4 = 2.0). But <code>4 // 2</code> and <code>2 ** 1</code> with integer operands give the int 2." },
      { q: "Match each expression with its value.", explain: "<code>//</code> rounds down: −3.5 → −4; remainder: −7 − (−4·2) = 1. <code>round</code> rounds .5 to even: 2. <code>int</code> drops the fractional part: 3. <code>abs</code> is the absolute value: 5.5." },
      { q: "Match each value with its data type.", explain: "A number without a point is <code>int</code>, with a point — <code>float</code>, in quotes — <code>str</code>, the result of a comparison — <code>bool</code> (True)." },
      { q: "What does the program output? Type the output exactly.", explain: "<code>a, b = b, a</code> swaps the values simultaneously: a = 3, b = 5. <code>print</code> outputs them separated by a space." },
      { q: "Which operator should fill the blank to get the last digit of the number n?", explain: "The last digit is the remainder of division by 10: <code>n % 10</code>." },
      { q: "What is the value of <code>math.ceil(-2.5)</code>?", explain: "<code>ceil</code> rounds <b>up</b>, i.e. towards the larger number. On the number line −2 is to the right of −2.5, so the answer is −2." },
      { q: "What does the command output?", explain: "The <code>/</code> operator performs ordinary division and returns a float: 10 / 4 = 2.5." },
      { q: "What does the program output?", options: ["7", "34", "3 4", "TypeError"], explain: "Both variables are strings, so <code>+</code> concatenates them: \"3\" + \"4\" = \"34\"." },
    ],
  });
})();
