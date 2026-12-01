# Teaching JavaScript async functions

**Monday, 30 November 2026 · 60 minutes · Instructor guide**

This lesson assumes students know how to call a function, use `return`, and read an `if` statement. Introduce Promises from scratch. By the end, students should be able to explain what an async function returns, predict which code runs while it waits, and handle a rejected Promise with `try/catch`.

## Set up before class

1. Download **async-functions-live-demo.js** into a folder for the lesson. Open that folder in VS Code, then choose **Terminal → New Terminal**. Run `node -v` to confirm Node is available. Use Node 18 or newer for all sections, including the optional `fetch` demo.
2. Create an empty `live.js` alongside the downloaded file. Type into `live.js` while sharing your VS Code window. Save with **Cmd+S** and run `node live.js` after each demo. Replace the contents between demos. Each complete demo in these notes includes its own setup.
3. Rehearse these commands once from the folder that contains the file. Keep the finished examples open in a separate tab so you can switch to them if you hit a typo or run short on time.

```sh
node async-functions-live-demo.js returns
node async-functions-live-demo.js order
node async-functions-live-demo.js lookup
node async-functions-live-demo.js practice
```

Keep these notes on another screen or on your tablet. Increase the editor and terminal font, and check that students can see both before the first run. Rehearse your opening and the output-order question aloud once. During class, give students about five seconds to answer before prompting them again.

## Run of show

| Elapsed time | What you do | What students do |
| --- | --- | --- |
| 00:00–00:05 | Open with a student portal waiting for a profile | Suggest what the portal could show while it waits |
| 00:05–00:12 | Review normal returns and introduce Promise states | Identify what success and failure would look like |
| 00:12–00:22 | Demo 1. Compare regular and async return values | Predict what the caller receives |
| 00:22–00:34 | Demo 2. Observe what runs during `await` | Predict the order before you run the code |
| 00:34–00:46 | Demo 3. Look up a student and handle a missing ID | Trace the success and failure paths |
| 00:46–00:55 | Practice. Submit an assignment | Complete two functions and test both outcomes |
| 00:55–01:00 | Recap and take questions | Explain `async`, `await`, and `catch` in their own words |

## 00:00–00:12 · Open and build the mental model

**Say:** “Good evening, everyone. I’m Azeez. Today we’ll use JavaScript to handle something that takes time. Imagine you open a student portal and your profile is still loading. What could the page display while it waits?”

If the class is earlier in the day, open with “Hello, everyone.” Take one or two answers. If nobody speaks, ask “Would you display a loading message or leave the page blank?” Then say “We’ll build the JavaScript behind that loading message, then see what happens when the profile comes back or the lookup fails.”

**Explain:** In ordinary synchronous code, one statement finishes before the next runs. A request for a profile may take time. Many JavaScript APIs give us a **Promise**, an object representing the eventual outcome.

| Promise state | Student portal example |
| --- | --- |
| Pending | The lookup is in progress |
| Fulfilled | The lookup succeeded and produced a student record |
| Rejected | The lookup failed and produced an error in our example |

**Ask:** “If we’re showing ‘Loading…’ while we wait for the lookup, which state are we showing?” Expected answer: **Pending**. If students know `.then()`, tell them `await` is another way to read a Promise's fulfilled value. Move to the first demo without building a Promise chain.

## 00:12–00:22 · Demo 1 — What does an async function return?

Type the two small functions first. Ask students what each call returns. Then add `showReturnValues()` and its call.

```js
function getSchoolName() {
  return "Vephla";
}

async function getSchoolNameAsync() {
  return "Vephla";
}

async function showReturnValues() {
  console.log("Regular function:", getSchoolName());

  const schoolPromise = getSchoolNameAsync();
  console.log("Async function returned a Promise:", schoolPromise instanceof Promise);

  const schoolName = await schoolPromise;
  console.log("After await:", schoolName);
}

showReturnValues();
```

Expected terminal output:

```text
Regular function: Vephla
Async function returned a Promise: true
After await: Vephla
```

- `getSchoolName()` gives its caller a string.
- `getSchoolNameAsync()` gives its caller a Promise fulfilled with the string, even though the function body contains no `await`.
- `await schoolPromise` lets `showReturnValues()` read the fulfilled value. The assignment stores that string in `schoolName`.
- The last line calls `showReturnValues()`. Defining a function prepares it for use. Calling it runs it.

**Ask:** “What would `schoolName` hold if I removed the word `await`?” Let someone predict. Delete it, save, and run again. The final line now logs a Promise object. Restore `await` before moving on.

## 00:22–00:34 · Demo 2 — What keeps running during await?

Paste or type `wait(ms)` first. Then type `loadPage()` and the caller. Ask students to predict the order of A, B, C, and D **before** running it.

```js
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(), ms);
  });
}

async function loadPage() {
  console.log("B. Loading student page...");
  await wait(1000);
  console.log("D. Student page is ready");
}

console.log("A. Class demo starts");
loadPage();
console.log("C. The caller keeps running");
```

Expected terminal output:

```text
A. Class demo starts
B. Loading student page...
C. The caller keeps running
D. Student page is ready
```

1. **A** prints in the caller. The call to `loadPage()` starts immediately and prints **B**.
2. `wait(1000)` makes a Promise. `setTimeout` schedules the callback. When the callback runs about one second later, calling `resolve()` fulfills that Promise. Here the Promise serves as a signal, so it does not need a value.
3. At `await`, `loadPage()` pauses. The caller continues and prints **C**.
4. After the Promise fulfills, `loadPage()` resumes and prints **D**.

**Say:** “`await` pauses this function at this line. The caller can keep running while the timer is pending.”

**Try it live:** Change `wait(1000)` to `wait(2000)`. Ask which lines will change places. Run it again. The order is the same and **D** takes longer to appear. If someone asks whether `setTimeout` itself returns a Promise, point to `new Promise(...)` in the helper and then to the callback where it calls `resolve()`.

## 00:34–00:46 · Demo 3 — Test a successful and a rejected lookup

Paste the familiar `wait()` helper and the sample records to save time. Type `getStudent()` and `showStudent()` in front of the class. In `runLookupTests()`, add only the call with ID `101` for the first run. Add the call with ID `999` for the second run.

```js
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(), ms);
  });
}

const students = {
  101: { id: 101, name: "Ada", course: "Frontend" },
  102: { id: 102, name: "Tunde", course: "Software Engineering" },
};

async function getStudent(id) {
  await wait(700);

  const student = students[id];
  if (!student) {
    throw new Error(`No student found with ID ${id}.`);
  }

  return student;
}

async function showStudent(id) {
  console.log(`Looking up student ${id}...`);

  try {
    const student = await getStudent(id);
    console.log(`Found ${student.name} (${student.course}).`);
  } catch (error) {
    console.log(`Lookup failed: ${error.message}`);
  }
}

async function runLookupTests() {
  await showStudent(101);
  await showStudent(999);
}

runLookupTests();
```

Expected terminal output with both calls:

```text
Looking up student 101...
Found Ada (Frontend).
Looking up student 999...
Lookup failed: No student found with ID 999.
```

| Code | Explain it this way |
| --- | --- |
| `await wait(700)` | This simulates the time an API might take. The example reads sample data held in the file. |
| `const student = students[id]` | Use the supplied ID as the key. There is a record for `101` and no record for `999`. |
| `return student` | On success, the Promise returned by `getStudent()` fulfills with the student object. |
| `throw new Error(...)` | When the record is missing, the Promise returned by `getStudent()` rejects with this error. |
| `await getStudent(id)` | On success, the next line can read the object's name and course. On failure, `await` throws inside the `try` block and execution moves to `catch`. |
| `await showStudent(...)` | The test runner lets the first lookup finish before it starts the second, which makes the two outputs easy to follow. |

**Ask:** “Which exact line sends execution to `catch` when the ID is missing?” Trace both sides. `getStudent()` throws to reject its Promise, and the caller observes that rejection on `await getStudent(id)`. For one more test, have a student choose ID `102`. Expected result: `Found Tunde (Software Engineering).`

## 00:46–00:55 · Student practice — Submit an assignment

**Say:** “You’re adding a submit button to the student portal. It should show a submission message while it waits, confirm when it succeeds, and show an error when the upload fails.”

Give students one minute to read the task, about four minutes to work, and four minutes to discuss and run the answer. Share the starter below. Ask them to use the same `wait(ms)` helper from Demo 2 in the same file.

```js
async function submitAssignment(title, uploadSucceeds) {
  // Wait 500 ms.
  // If uploadSucceeds is false, throw an Error.
  // Otherwise, return a confirmation containing the title.
}

async function showSubmission(title, uploadSucceeds) {
  // Log a submitting message.
  // Await submitAssignment in try, then log its result.
  // In catch, log the error message.
}

async function runSubmissionTests() {
  await showSubmission("Async Functions", true);
  await showSubmission("Async Functions", false);
}

runSubmissionTests();
```

**Hint to give after a pause:** “Compare `submitAssignment()` with `getStudent()`. Which function produces the value or error? Which function handles it?”

Show the answer using `node async-functions-live-demo.js practice`, or paste the solution below if students want to see the full implementation.

```js
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(), ms);
  });
}

async function submitAssignment(title, uploadSucceeds) {
  await wait(500);

  if (!uploadSucceeds) {
    throw new Error("Upload failed. Please try again.");
  }

  return `Submitted: ${title}`;
}

async function showSubmission(title, uploadSucceeds) {
  console.log(`Submitting ${title}...`);

  try {
    const confirmation = await submitAssignment(title, uploadSucceeds);
    console.log(confirmation);
  } catch (error) {
    console.log(error.message);
  }
}

async function runSubmissionTests() {
  await showSubmission("Async Functions", true);
  await showSubmission("Async Functions", false);
}

runSubmissionTests();
```

Expected terminal output:

```text
Submitting Async Functions...
Submitted: Async Functions
Submitting Async Functions...
Upload failed. Please try again.
```

## 00:55–01:00 · Close the class

**Ask these as quick exit questions:**

1. “If an async function says `return 5`, what does its caller get?” A Promise fulfilled with `5`.
2. “While an async function is paused at `await`, can its caller continue?” Yes. In Demo 2, **C** printed while the function waited.
3. “How can we show a message when an awaited Promise rejects?” Put the `await` in a `try` block and handle the error in `catch`.

**Say:** “Today you saw what an async function returns, what runs while it waits, and how to handle both outcomes. When you call an API in a project, look for those same three moments: loading, success, and failure.”

## If you have extra time · Read JSON with fetch

Run `node async-functions-live-demo.js fetch`. It prints `Student from JSON: Ada`. The example uses a data URL so `fetch` can read sample JSON without an internet connection. Point to `fetchStudentName()` in the file.

- The first `await` gets the `Response`.
- `response.ok` checks the response status. With an HTTP API, a status such as 404 can still produce a `Response`, so the code checks the status and throws if it indicates failure.
- The second `await` reads and parses the JSON body into a JavaScript value. In a project, the URL would point to an actual API endpoint.

## If you get stuck while teaching

| What happens | What to do |
| --- | --- |
| The class is quiet | Give a few seconds, then offer two choices. “Which comes first, C or D?” Ask one person to explain their choice. |
| You make a typo | Say “Let’s read the first error and check the line it points to.” Fix it once in front of the class. Switch to the finished file if you’re still diagnosing the error after about a minute. |
| A function appears to do nothing | Check that you saved the file and added the call at the bottom. Verify the terminal is in the folder where you saved it. |
| The class is running behind | Use the finished lookup demo, keep both IDs, and make the exercise a group walkthrough. Reserve the last five minutes for the recap. |
| Someone asks about top-level `await` | Say “Modules can use top-level `await`. For these examples, our `await` expressions live inside async functions so the setup stays the same.” |
| Someone asks a question you can’t answer on the spot | Say “Let’s write that down. I’ll verify it after class.” Continue from the last code line everyone understood. |

## References for rehearsal

- [MDN — async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [MDN — await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)
- [MDN — Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
