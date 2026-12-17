/* English: Module 1 extra practice tasks */
(function () {
  const py = (s, ...v) => String.raw(s, ...v).replace(/^\n/, "").replace(/\s+$/, "");
  EPI18N.content("en", "m1", { tasks: [
    { id: "e1", title: "Product, sum and average",
      statement: `<p>Two integers a and b are given (each on its own line; the numbers may have many digits). Print, on separate lines, their product, their sum and their arithmetic mean.</p>`,
      hint: `<p>The mean is <code>(a + b) / 2</code>; division <code>/</code> gives a float, so for 2 and 3 you get 2.5, and for 2 and 4 you get 3.0.</p>` },
    { id: "g1", title: "Sum of the digits of a four-digit number",
      statement: `<p>A four-digit natural number is given. Print the sum of its digits (arithmetic only: <code>//</code> and <code>%</code>).</p>` },
    { id: "g2", title: "Seconds to hours, minutes and seconds",
      statement: `<p>A number of seconds n is given. Print, separated by spaces, how many full hours that is, the remaining full minutes and the remaining seconds.</p>` },
    { id: "g3", title: "Rectangle",
      statement: `<p>The length and width of a rectangle are given (integers, on one line). Print its area and perimeter separated by a space.</p>` },
    { id: "g4", title: "Circle",
      statement: `<p>The radius of a circle r is given. Print the area of the circle and its circumference with two digits after the point, each on a new line. Use <code>math.pi</code>.</p>` },
    { id: "g5", title: "Right triangle",
      statement: `<p>The legs a and b are given. Print the hypotenuse, the perimeter and the area of the triangle — each with two digits after the point and on a new line.</p>` },
    { id: "g6", title: "Distance between points",
      statement: `<p>The coordinates of two points x1 y1 x2 y2 are given (on one line). Print the distance between them with three digits after the point.</p>` },
    { id: "g7", title: "Units and tens",
      statement: `<p>A natural number n ≥ 10 is given. Print, separated by a space, its last digit and its tens digit (the second digit from the right).</p>` },
    { id: "g8", title: "Swapping values",
      statement: `<p>Two numbers a and b are given (on one line). Swap the values of the variables (without a third variable) and print a and b separated by a space.</p>` },
    { id: "g9", title: "Celsius and Fahrenheit",
      statement: `<p>A temperature in degrees Celsius C is given. Print it in degrees Fahrenheit (<code>F = C · 9 / 5 + 32</code>) and in kelvins (<code>K = C + 273.15</code>) — with one digit after the point, each on a new line.</p>` },
    { id: "g10", title: "Sharing apples",
      statement: `<p>n students share k apples equally; the remainder stays in the basket. n and k are given (each on its own line). Print how many apples each student gets and how many stay in the basket (two lines).</p>` },
    { id: "g11", title: "What time will it be",
      statement: `<p>It is now h hours m minutes. h, m and t — the number of minutes that pass — are given (each on its own line). Print the new time in the format <code>H:MM</code> (24-hour format, 23:59 is followed by 0:00). Solve it without an if statement.</p>`,
      hint: `<p>Convert everything to minutes since the start of the day and take the remainder of division by 1440. Minutes with two digits: <code>print(h, ":", m // 10, m % 10, sep="")</code>.</p>` },
    { id: "g12", title: "Average of three numbers",
      statement: `<p>Three integers are given on one line. Print their arithmetic mean with two digits after the point.</p>` },
    { id: "g13", title: "Cube",
      statement: `<p>The edge of a cube a is given (an integer). Print the volume of the cube, its surface area and the length of its diagonal (<code>a·√3</code>, two digits after the point) — each on a new line.</p>` },
    { id: "g14", title: "Neighbouring numbers",
      statement: `<p>An integer n is given. Print two lines exactly in this form (substituting the numbers):</p>
          <pre>The number after 179 is: 180
The number before 179 is: 178</pre>`,
      solution: py`
n = int(input())
print("The number after", n, "is:", n + 1)
print("The number before", n, "is:", n - 1)` },
    { id: "g15", title: "Desks in classrooms",
      statement: `<p>A school opens three classes with a, b and c students (on one line). Two students sit at one desk. How many desks must be bought? Solve it without an if statement.</p>`,
      hint: `<p>A class of x students needs <code>(x + 1) // 2</code> desks: we add 1 to an odd number, and integer division then rounds up.</p>` },
    { id: "g16", title: "Four ways to round",
      statement: `<p>A real number x is given. Print, separated by spaces: <code>math.floor(x)</code>, <code>math.ceil(x)</code>, <code>round(x)</code> and <code>int(x)</code>. Compare the results for positive and negative numbers.</p>` },
    { id: "g17", title: "Age in units of time",
      statement: `<p>An age in full years is given. Assuming a year has 365 days, print the age in days, hours and minutes (three lines).</p>` },
    { id: "g18", title: "Powers and roots",
      statement: `<p>A non-negative number x is given. Print x², x³, the square root and the cube root of x (roots with two digits after the point), each on a new line.</p>`,
      hint: `<p>The cube root is the power 1/3: <code>x ** (1 / 3)</code>.</p>` },
    { id: "g19", title: "Cyclic shift of digits",
      statement: `<p>A three-digit number with digits abc is given. Print the number bca — the first digit moves to the end (120 gives 201, 102 gives 21). Arithmetic only.</p>` },
  ] });
})();
