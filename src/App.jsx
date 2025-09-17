import React, { useState } from "react";

// Q&A Data
const qaData = [
  {
    question: "1. What are React Hooks?",
    answer: (
      <div>
        <p className="font-semibold">🔹 Definition</p>
        <p>
          Hooks are special functions in React (introduced in v16.8) that let you
          use <b>state</b> and <b>lifecycle features</b> in functional
          components without writing class components.
        </p>

        <p className="font-semibold mt-2">🔹 Benefits</p>
        <ul className="list-disc ml-6">
          <li>Makes functional components stateful.</li>
          <li>Reusable logic with custom hooks.</li>
          <li>Avoids “wrapper hell”.</li>
          <li>Easier to test and maintain.</li>
        </ul>

        <p className="font-semibold mt-2">🔹 Example</p>
        <pre className="bg-gray-900 text-white p-2 rounded text-sm">
{`import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(\`Count updated: \${count}\`);
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`}
        </pre>
      </div>
    ),
  },
  {
    question: "2. What is Virtual DOM?",
    answer: (
      <div>
        <p className="font-semibold">🔹 Definition</p>
        <p>
          The Virtual DOM (VDOM) is a lightweight copy of the real DOM that
          React uses to optimize rendering.
        </p>

        <p className="font-semibold mt-2">🔹 Benefits</p>
        <ul className="list-disc ml-6">
          <li>Faster UI updates using diffing.</li>
          <li>Minimizes costly DOM operations.</li>
          <li>Declarative programming style.</li>
        </ul>

        <p className="font-semibold mt-2">🔹 Example</p>
        <pre className="bg-gray-900 text-white p-2 rounded text-sm">
{`<p>Count: 1</p>
--> User clicks button
<p>Count: 2</p>
// React updates only the changed part ("1" → "2")`}
        </pre>
      </div>
    ),
  },
  {
    question: "3. What is Stored Procedure?",
    answer: (
      <div>
        <p className="font-semibold">🔹 Definition</p>
        <p>
          A stored procedure is a precompiled set of SQL statements stored in
          the database.
        </p>

        <p className="font-semibold mt-2">🔹 Benefits</p>
        <ul className="list-disc ml-6">
          <li>Faster execution (precompiled & cached).</li>
          <li>Encapsulates business logic at DB level.</li>
          <li>Improves security.</li>
          <li>Reduces duplication.</li>
        </ul>

        <p className="font-semibold mt-2">🔹 Example</p>
        <pre className="bg-gray-900 text-white p-2 rounded text-sm">
{`CREATE PROCEDURE GetCustomerOrders @CustomerID INT
AS
BEGIN
   SELECT * FROM Orders WHERE CustomerID = @CustomerID;
END;

EXEC GetCustomerOrders 5;`}
        </pre>
      </div>
    ),
  },
  {
    question: "4. Explain Inner Join, Left Join, Full Join",
    answer: (
      <div>
        <p className="font-semibold">🔹 Inner Join</p>
        <pre className="bg-gray-900 text-white p-2 rounded text-sm">
{`SELECT Customers.FirstName, Orders.OrderID
FROM Customers
INNER JOIN Orders ON Customers.CustomerID = Orders.CustomerID;`}
        </pre>

        <p className="font-semibold mt-2">🔹 Left Join</p>
        <pre className="bg-gray-900 text-white p-2 rounded text-sm">
{`SELECT Customers.FirstName, Orders.OrderID
FROM Customers
LEFT JOIN Orders ON Customers.CustomerID = Orders.CustomerID;`}
        </pre>

        <p className="font-semibold mt-2">🔹 Full Join</p>
        <pre className="bg-gray-900 text-white p-2 rounded text-sm">
{`SELECT Customers.FirstName, Orders.OrderID
FROM Customers
FULL OUTER JOIN Orders ON Customers.CustomerID = Orders.CustomerID;`}
        </pre>
      </div>
    ),
  },
  {
    question: "5. What are the Clouds Used?",
    answer: (
      <div>
        <p className="font-semibold">🔹 Major Providers</p>
        <ul className="list-disc ml-6">
          <li>AWS → EC2, S3, Lambda</li>
          <li>Azure → Functions, Blob Storage</li>
          <li>GCP → BigQuery, Compute Engine</li>
        </ul>

        <p className="font-semibold mt-2">🔹 Benefits</p>
        <ul className="list-disc ml-6">
          <li>Scalability</li>
          <li>Cost efficiency</li>
          <li>High availability</li>
          <li>Security</li>
        </ul>
      </div>
    ),
  },
  {
    question: "6. How to Find Duplicates in Array (Java)?",
    answer: (
      <div>
        <pre className="bg-gray-900 text-white p-2 rounded text-sm">
{`int[] arr = {1,2,3,4,2,5,1};
Set<Integer> set = new HashSet<>();
for (int num : arr) {
   if (!set.add(num)) {
      System.out.println("Duplicate: " + num);
   }
}`}</pre>
        <p className="mt-2">Output → Duplicate: 2, Duplicate: 1</p>
      </div>
    ),
  },
  {
    question: "7. How to Reverse String (Data Structures)?",
    answer: (
      <div>
        <pre className="bg-gray-900 text-white p-2 rounded text-sm">
{`String str = "hello";
Stack<Character> stack = new Stack<>();
for (char c : str.toCharArray()) {
    stack.push(c);
}
StringBuilder reversed = new StringBuilder();
while (!stack.isEmpty()) {
    reversed.append(stack.pop());
}
System.out.println("Reversed: " + reversed.toString());`}
        </pre>
        <p className="mt-2">Output → "olleh"</p>
      </div>
    ),
  },
];

// Accordion Component
function Accordion({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border rounded-lg mb-3 shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-4 py-3 bg-gray-100 font-semibold flex justify-between"
      >
        {question}
        <span>{open ? "−" : "+"}</span>
      </button>
      {open && <div className="p-4 bg-black">{answer}</div>}
    </div>
  );
}

// Main Page
export default function InterviewQA() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">📘 Interview Q&A</h1>
      {qaData.map((item, idx) => (
        <Accordion key={idx} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
}
