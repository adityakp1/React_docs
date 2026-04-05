import { CB, Note, FAQ, Mindmap, Flow } from "./UI";

// ============================================================
// DOC: WELCOME
// ============================================================
export const DocWelcome = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">Start Here</div>
      <h1 className="doc-title">Welcome to <span className="hl">ReactDocs</span> 🚀</h1>
      <p className="doc-desc">Your complete guide to mastering React — from hooks to state management. Written like your best teacher's notes: clear, practical, and doubt-free.</p>
    </div>
    <div className="toc">
      <div className="toc-title">📚 What's Inside</div>
      <a href="#">⚛️ React Hooks — useState, useEffect, useRef, useMemo, useCallback, useReducer</a>
      <a href="#">🪝 Custom Hooks — Build your own reusable hooks</a>
      <a href="#">🌐 Context API — Global state without prop drilling</a>
      <a href="#">🏪 Redux — Predictable state for large apps</a>
      <a href="#">⚡ Redux Toolkit — Modern Redux, the right way</a>
    </div>
    <div className="callout info">
      <div className="callout-title">💡 How to Use These Docs</div>
      Each topic has: <strong>Theory → Flow → Code Examples → Common Doubts (FAQ)</strong>. Read top-to-bottom the first time. Use the sidebar to jump back anytime.
    </div>
    <h2 className="sec-h2"><span className="num">1</span> Prerequisites</h2>
    <p>Before diving in, make sure you know:</p>
    <ul>
      <li><strong>JavaScript ES6+</strong> — arrow functions, destructuring, spread/rest, modules</li>
      <li><strong>Basic React</strong> — JSX, components, props</li>
      <li><strong>npm/yarn</strong> — installing packages</li>
    </ul>
    <Note type="tip">If you know how to create a React component and pass props, you're ready. Everything else will be taught here from scratch.</Note>
    <h2 className="sec-h2"><span className="num">2</span> Learning Path</h2>
    <Flow title="Recommended Learning Order" steps={[
      { label: "useState & useEffect", desc: "The two most-used hooks. Master these first." },
      { label: "useRef, useMemo, useCallback", desc: "Performance and DOM access hooks." },
      { label: "useReducer", desc: "Complex state management inside components." },
      { label: "Custom Hooks", desc: "Combine hooks into reusable logic." },
      { label: "Context API", desc: "Share state across the component tree." },
      { label: "Redux & Redux Toolkit", desc: "Enterprise-level global state management." },
    ]} />
  </div>
);

// ============================================================
// DOC: USE STATE
// ============================================================
export const DocUseState = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">React Hooks</div>
      <h1 className="doc-title"><span className="hl">useState</span> Hook</h1>
      <p className="doc-desc">The most fundamental React hook. Gives your component memory — the ability to remember values between renders.</p>
    </div>
    <div className="toc">
      <div className="toc-title">On This Page</div>
      <a href="#">What is State?</a>
      <a href="#">Syntax</a>
      <a href="#">How Rendering Works</a>
      <a href="#">Object & Array State</a>
      <a href="#">Functional Updates</a>
      <a href="#">Common Doubts</a>
    </div>
    <h2 className="sec-h2"><span className="num">1</span> What is State?</h2>
    <p>Imagine a light switch. It can be either <strong>ON</strong> or <strong>OFF</strong>. That's state — <em>data that changes over time</em>, causing your UI to update.</p>
    <p>In React, a regular variable like <code>let count = 0</code> won't cause re-renders when changed. That's why we use <code>useState</code> — it tells React: <em>"When this value changes, please re-draw the component."</em></p>
    <Mindmap center="useState" branches={[
      { title: "What it does", items: ["Stores a value", "Triggers re-render", "Persists across renders"] },
      { title: "Returns", items: ["[value, setter]", "Initial state", "Setter function"] },
      { title: "Setter behavior", items: ["Async (batched)", "Replaces state", "Functional update"] },
      { title: "Use cases", items: ["Form inputs", "Toggle flags", "Counters", "API data"] },
    ]} />
    <h2 className="sec-h2"><span className="num">2</span> Syntax</h2>
    <CB lang="jsx" file="Counter.jsx">{`<span class="cm">// Import useState from React</span>
<span class="kw">import</span> { useState } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">function</span> <span class="fn">Counter</span>() {
  <span class="cm">// Declare state variable</span>
  <span class="cm">// [current value, function to update it]</span>
  <span class="kw">const</span> [<span class="var">count</span>, <span class="var">setCount</span>] = <span class="fn">useState</span>(<span class="num">0</span>); <span class="cm">// 0 is the initial value</span>

  <span class="kw">return</span> (
    <span class="tag-c">&lt;div&gt;</span>
      <span class="tag-c">&lt;p&gt;</span>Count: {<span class="var">count</span>}<span class="tag-c">&lt;/p&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() =&gt; <span class="fn">setCount</span>(<span class="var">count</span> + <span class="num">1</span>)}<span class="tag-c">&gt;</span>
        Increment
      <span class="tag-c">&lt;/button&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() =&gt; <span class="fn">setCount</span>(<span class="num">0</span>)}<span class="tag-c">&gt;</span>
        Reset
      <span class="tag-c">&lt;/button&gt;</span>
    <span class="tag-c">&lt;/div&gt;</span>
  );
}`}</CB>
    <Note type="info">The convention is to name the setter <code>setXxx</code> where <code>xxx</code> is the state variable name. Example: <code>[name, setName]</code>, <code>[isOpen, setIsOpen]</code>.</Note>
    <h2 className="sec-h2"><span className="num">3</span> How Rendering Works</h2>
    <Flow title="useState Render Cycle" steps={[
      { label: "Initial Render", desc: "Component renders with the initial state value (e.g., 0)." },
      { label: "User Action / Event", desc: "User clicks a button → event handler fires → calls setCount(1)." },
      { label: "State Queued", desc: "React doesn't immediately change count. It schedules an update." },
      { label: "Re-render Triggered", desc: "React re-calls your component function with the new state (count = 1)." },
      { label: "DOM Updated", desc: "React efficiently updates only the changed parts of the UI." },
    ]} />
    <Note type="warn">State updates are <strong>asynchronous</strong> — calling <code>setCount(5)</code> doesn't immediately change <code>count</code>. The new value is available on the <em>next</em> render.</Note>
    <h2 className="sec-h2"><span className="num">4</span> Object & Array State</h2>
    <p>When your state is an object or array, you must <strong>never mutate it directly</strong>. Always create a new copy.</p>
    <CB lang="jsx" file="FormState.jsx">{`<span class="kw">function</span> <span class="fn">ProfileForm</span>() {
  <span class="kw">const</span> [<span class="var">user</span>, <span class="var">setUser</span>] = <span class="fn">useState</span>({
    name: <span class="str">''</span>,
    email: <span class="str">''</span>,
    age: <span class="num">0</span>
  });

  <span class="cm">// ✅ CORRECT: Spread operator creates a new object</span>
  <span class="kw">const</span> <span class="fn">handleNameChange</span> = (<span class="var">e</span>) => {
    <span class="fn">setUser</span>({ ...<span class="var">user</span>, name: <span class="var">e</span>.target.value });
  };

  <span class="cm">// ❌ WRONG: Never mutate state directly!</span>
  <span class="cm">// user.name = e.target.value;  ← React won't detect this change</span>

  <span class="kw">return</span> (
    <span class="tag-c">&lt;input</span>
      <span class="attr">value</span>={<span class="var">user</span>.name}
      <span class="attr">onChange</span>={<span class="var">handleNameChange</span>}
      <span class="attr">placeholder</span>=<span class="str">"Your name"</span>
    <span class="tag-c">/&gt;</span>
  );
}

<span class="cm">// ---- Array State ----</span>
<span class="kw">function</span> <span class="fn">TodoList</span>() {
  <span class="kw">const</span> [<span class="var">todos</span>, <span class="var">setTodos</span>] = <span class="fn">useState</span>([]);

  <span class="cm">// ✅ Add item: use spread to create new array</span>
  <span class="kw">const</span> <span class="fn">addTodo</span> = (<span class="var">text</span>) => {
    <span class="fn">setTodos</span>([...<span class="var">todos</span>, { id: <span class="fn">Date</span>.now(), text }]);
  };

  <span class="cm">// ✅ Remove item: use filter to create new array</span>
  <span class="kw">const</span> <span class="fn">removeTodo</span> = (<span class="var">id</span>) => {
    <span class="fn">setTodos</span>(<span class="var">todos</span>.<span class="fn">filter</span>(<span class="var">t</span> => <span class="var">t</span>.id !== <span class="var">id</span>));
  };

  <span class="cm">// ✅ Update item: use map to create new array</span>
  <span class="kw">const</span> <span class="fn">toggleTodo</span> = (<span class="var">id</span>) => {
    <span class="fn">setTodos</span>(<span class="var">todos</span>.<span class="fn">map</span>(<span class="var">t</span> =>
      <span class="var">t</span>.id === <span class="var">id</span> ? { ...<span class="var">t</span>, done: !<span class="var">t</span>.done } : <span class="var">t</span>
    ));
  };
}`}</CB>
    <h2 className="sec-h2"><span className="num">5</span> Functional Updates</h2>
    <p>When the new state depends on the <strong>previous state</strong>, always use the functional form to avoid stale state bugs.</p>
    <CB lang="jsx">{`<span class="cm">// ❌ Potential bug — count might be stale</span>
<span class="fn">setCount</span>(<span class="var">count</span> + <span class="num">1</span>);

<span class="cm">// ✅ Safe — React gives you the latest prev value</span>
<span class="fn">setCount</span>(<span class="var">prev</span> => <span class="var">prev</span> + <span class="num">1</span>);

<span class="cm">// Why this matters — rapid fire updates:</span>
<span class="kw">function</span> <span class="fn">addThree</span>() {
  <span class="cm">// ❌ All three read the SAME stale count</span>
  <span class="fn">setCount</span>(<span class="var">count</span> + <span class="num">1</span>);
  <span class="fn">setCount</span>(<span class="var">count</span> + <span class="num">1</span>);
  <span class="fn">setCount</span>(<span class="var">count</span> + <span class="num">1</span>); <span class="cm">// Result: count + 1 (not count + 3!)</span>

  <span class="cm">// ✅ Each reads the updated previous value</span>
  <span class="fn">setCount</span>(<span class="var">p</span> => <span class="var">p</span> + <span class="num">1</span>);
  <span class="fn">setCount</span>(<span class="var">p</span> => <span class="var">p</span> + <span class="num">1</span>);
  <span class="fn">setCount</span>(<span class="var">p</span> => <span class="var">p</span> + <span class="num">1</span>); <span class="cm">// Result: count + 3 ✅</span>
}`}</CB>
    <h2 className="sec-h2"><span className="num">6</span> Common Doubts</h2>
    <FAQ items={[
      { q: "Why doesn't my state update immediately after calling setState?", a: "State updates are <strong>batched and asynchronous</strong>. React schedules the update and re-renders the component. The new value is available after the re-render. To access the new value right away, use a <code>useEffect</code> that watches the state variable." },
      { q: "Can I have multiple useState hooks in one component?", a: "Yes! You can (and should) have as many as you need:<br/><code>const [name, setName] = useState('');</code><br/><code>const [age, setAge] = useState(0);</code><br/><code>const [isLoading, setIsLoading] = useState(false);</code>" },
      { q: "Should I use one big state object or multiple useState calls?", a: "Generally: use <strong>separate</strong> useState calls for unrelated data. Group related data (like form fields) into an object. This makes updates cleaner and avoids unnecessary re-renders." },
      { q: "What happens if I call setState with the same value?", a: "React uses <strong>Object.is</strong> comparison. If the new value is identical to the current one, React bails out and skips the re-render — this is an optimization!" },
      { q: "Can useState store any type of value?", a: "Yes — numbers, strings, booleans, arrays, objects, null, undefined, even functions. The only rule: <strong>never mutate objects/arrays</strong> — always create new copies." },
    ]} />
  </div>
);

// ============================================================
// DOC: USE EFFECT
// ============================================================
export const DocUseEffect = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">React Hooks</div>
      <h1 className="doc-title"><span className="hl">useEffect</span> Hook</h1>
      <p className="doc-desc">Lets you synchronize your component with external systems — API calls, timers, subscriptions, DOM manipulation.</p>
    </div>
    <h2 className="sec-h2"><span className="num">1</span> What is a Side Effect?</h2>
    <p>A <strong>side effect</strong> is anything that happens <em>outside</em> of rendering — like fetching data, setting a timer, or directly modifying the DOM. React components should be <em>pure</em> (same input → same output), so side effects live in <code>useEffect</code>.</p>
    <Mindmap center="useEffect" branches={[
      { title: "When it runs", items: ["After every render (default)", "Once on mount (empty [])", "When deps change"] },
      { title: "Common uses", items: ["Fetch API data", "Set up subscriptions", "DOM manipulation", "Timers / intervals"] },
      { title: "Cleanup", items: ["Return a function", "Cancel subscriptions", "Clear timers", "Runs before unmount"] },
      { title: "Dependency Array", items: ["[] = mount only", "[x,y] = when x or y change", "No array = every render"] },
    ]} />
    <h2 className="sec-h2"><span className="num">2</span> Syntax & The 3 Forms</h2>
    <CB lang="jsx" file="EffectExamples.jsx">{`<span class="kw">import</span> { useState, useEffect } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="cm">// ── FORM 1: Runs after EVERY render ──────────────────────</span>
<span class="fn">useEffect</span>(() => {
  console.<span class="fn">log</span>(<span class="str">'Component rendered or updated'</span>);
}); <span class="cm">// No dependency array</span>

<span class="cm">// ── FORM 2: Runs ONCE on mount (component first appears) ──</span>
<span class="fn">useEffect</span>(() => {
  console.<span class="fn">log</span>(<span class="str">'Component mounted — like componentDidMount'</span>);
  <span class="cm">// Perfect for: initial API calls, subscriptions</span>
}, []); <span class="cm">// Empty array = "no dependencies"</span>

<span class="cm">// ── FORM 3: Runs when specific values change ──────────────</span>
<span class="fn">useEffect</span>(() => {
  console.<span class="fn">log</span>(<span class="str">'userId changed! Fetch new profile...'</span>);
}, [<span class="var">userId</span>]); <span class="cm">// Re-runs whenever userId changes</span>`}</CB>
    <h2 className="sec-h2"><span className="num">3</span> Real Example: Fetching Data</h2>
    <CB lang="jsx" file="UserProfile.jsx">{`<span class="kw">function</span> <span class="fn">UserProfile</span>({ <span class="var">userId</span> }) {
  <span class="kw">const</span> [<span class="var">user</span>, <span class="var">setUser</span>]           = <span class="fn">useState</span>(<span class="kw">null</span>);
  <span class="kw">const</span> [<span class="var">loading</span>, <span class="var">setLoading</span>]   = <span class="fn">useState</span>(<span class="kw">true</span>);
  <span class="kw">const</span> [<span class="var">error</span>, <span class="var">setError</span>]       = <span class="fn">useState</span>(<span class="kw">null</span>);

  <span class="fn">useEffect</span>(() => {
    <span class="fn">setLoading</span>(<span class="kw">true</span>);
    <span class="fn">setError</span>(<span class="kw">null</span>);
    <span class="kw">const</span> <span class="var">controller</span> = <span class="kw">new</span> <span class="fn">AbortController</span>();

    <span class="fn">fetch</span>(<span class="str">\`https://api.example.com/users/\${userId}\`</span>, {
      signal: <span class="var">controller</span>.signal
    })
      .<span class="fn">then</span>(<span class="var">res</span> => <span class="var">res</span>.<span class="fn">json</span>())
      .<span class="fn">then</span>(<span class="var">data</span> => { <span class="fn">setUser</span>(<span class="var">data</span>); <span class="fn">setLoading</span>(<span class="kw">false</span>); })
      .<span class="fn">catch</span>(<span class="var">err</span> => {
        <span class="kw">if</span> (<span class="var">err</span>.name !== <span class="str">'AbortError'</span>) {
          <span class="fn">setError</span>(<span class="var">err</span>.message); <span class="fn">setLoading</span>(<span class="kw">false</span>);
        }
      });

    <span class="kw">return</span> () => { <span class="var">controller</span>.<span class="fn">abort</span>(); };
  }, [<span class="var">userId</span>]);

  <span class="kw">if</span> (<span class="var">loading</span>) <span class="kw">return</span> <span class="tag-c">&lt;p&gt;</span>Loading...<span class="tag-c">&lt;/p&gt;</span>;
  <span class="kw">if</span> (<span class="var">error</span>)   <span class="kw">return</span> <span class="tag-c">&lt;p&gt;</span>Error: {<span class="var">error</span>}<span class="tag-c">&lt;/p&gt;</span>;
  <span class="kw">return</span> <span class="tag-c">&lt;div&gt;</span>Hello, {<span class="var">user</span>?.name}!<span class="tag-c">&lt;/div&gt;</span>;
}`}</CB>
    <h2 className="sec-h2"><span className="num">4</span> Cleanup Function</h2>
    <Flow title="useEffect Cleanup Lifecycle" steps={[
      { label: "Component Mounts", desc: "useEffect callback runs. Subscriptions/timers start." },
      { label: "Deps Change (re-render)", desc: "BEFORE running effect again → cleanup function runs first. Clears old subscription/timer." },
      { label: "New Effect Runs", desc: "Fresh subscription/timer starts with new values." },
      { label: "Component Unmounts", desc: "Cleanup function runs one final time. All resources released." },
    ]} />
    <CB lang="jsx" file="Timer.jsx">{`<span class="fn">useEffect</span>(() => {
  <span class="kw">const</span> <span class="var">interval</span> = <span class="fn">setInterval</span>(() => {
    <span class="fn">setTime</span>(<span class="var">t</span> => <span class="var">t</span> + <span class="num">1</span>);
  }, <span class="num">1000</span>);

  <span class="kw">return</span> () => <span class="fn">clearInterval</span>(<span class="var">interval</span>);
}, []);`}</CB>
    <Note type="danger" title="Memory Leak Alert">Forgetting to clean up subscriptions, timers, or event listeners causes <strong>memory leaks</strong>. Always return a cleanup function when you start something that needs to stop.</Note>
    <h2 className="sec-h2"><span className="num">5</span> Common Doubts</h2>
    <FAQ items={[
      { q: "My useEffect runs twice on mount — is that a bug?", a: "In <strong>React 18 Strict Mode</strong> (development only), effects run twice intentionally to help detect side effects that aren't properly cleaned up. This does NOT happen in production. It's React testing your cleanup function." },
      { q: "Can I use async/await inside useEffect?", a: "You can't make the useEffect callback async directly. Instead, define an async function inside:<br/><br/><code>useEffect(() => { async function fetchData() { const data = await fetch(...); } fetchData(); }, []);</code>" },
      { q: "What goes in the dependency array?", a: "Every <strong>reactive value</strong> used inside the effect — state variables, props, context values, and functions defined inside the component. React's ESLint plugin (<code>eslint-plugin-react-hooks</code>) will warn you if you miss something." },
      { q: "What if I get an infinite loop?", a: "Infinite loops happen when: (1) you update state inside useEffect without a dependency array, or (2) your dependency is an object/array created during render. Fix: add proper dependencies, or use useMemo/useCallback to stabilize references." },
      { q: "Is useEffect a replacement for componentDidMount?", a: "Mostly yes — <code>useEffect(() => {...}, [])</code> is similar. But it runs <em>after</em> the browser has painted (not synchronously like componentDidMount). For synchronous DOM mutations, use <code>useLayoutEffect</code>." },
    ]} />
  </div>
);

// ============================================================
// DOC: USE REF
// ============================================================
export const DocUseRef = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">React Hooks</div>
      <h1 className="doc-title"><span className="hl">useRef</span> Hook</h1>
      <p className="doc-desc">A "box" to hold mutable values that <em>don't trigger re-renders</em>. Perfect for DOM access and storing previous values.</p>
    </div>
    <h2 className="sec-h2"><span className="num">1</span> Two Use Cases</h2>
    <div className="table-wrap">
      <table>
        <thead><tr><th>Use Case</th><th>What you do</th><th>Example</th></tr></thead>
        <tbody>
          <tr><td><strong>DOM Access</strong></td><td>Attach ref to JSX element</td><td>Focus an input, measure a div</td></tr>
          <tr className="hl-row"><td><strong>Mutable Value</strong></td><td>Store data that shouldn't cause re-render</td><td>Timer ID, previous value</td></tr>
        </tbody>
      </table>
    </div>
    <Mindmap center="useRef" branches={[
      { title: "DOM Access", items: ["ref.current = DOM node", "Focus/blur input", "Get measurements", "Play/pause video"] },
      { title: "Mutable Storage", items: ["No re-render on change", "Persist across renders", "Store timer IDs", "Store prev state"] },
      { title: "Key Fact", items: ["ref.current is mutable", "Changing it ≠ re-render", "Initialized once", "Lives entire lifecycle"] },
    ]} />
    <h2 className="sec-h2"><span className="num">2</span> DOM Access Example</h2>
    <CB lang="jsx" file="AutoFocus.jsx">{`<span class="kw">import</span> { useRef, useEffect } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">function</span> <span class="fn">SearchBar</span>() {
  <span class="kw">const</span> <span class="var">inputRef</span> = <span class="fn">useRef</span>(<span class="kw">null</span>);

  <span class="fn">useEffect</span>(() => {
    <span class="var">inputRef</span>.current.<span class="fn">focus</span>();
  }, []);

  <span class="kw">const</span> <span class="fn">handleClear</span> = () => {
    <span class="var">inputRef</span>.current.value = <span class="str">''</span>;
    <span class="var">inputRef</span>.current.<span class="fn">focus</span>();
  };

  <span class="kw">return</span> (
    <span class="tag-c">&lt;div&gt;</span>
      <span class="tag-c">&lt;input</span> <span class="attr">ref</span>={<span class="var">inputRef</span>} <span class="attr">placeholder</span>=<span class="str">"Search..."</span> <span class="tag-c">/&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={<span class="var">handleClear</span>}<span class="tag-c">&gt;</span>Clear<span class="tag-c">&lt;/button&gt;</span>
    <span class="tag-c">&lt;/div&gt;</span>
  );
}`}</CB>
    <h2 className="sec-h2"><span className="num">3</span> Storing Previous Value</h2>
    <CB lang="jsx" file="PreviousValue.jsx">{`<span class="kw">function</span> <span class="fn">usePrevious</span>(<span class="var">value</span>) {
  <span class="kw">const</span> <span class="var">prevRef</span> = <span class="fn">useRef</span>(<span class="var">value</span>);

  <span class="fn">useEffect</span>(() => {
    prevRef.current = <span class="var">value</span>;
  });

  <span class="kw">return</span> <span class="var">prevRef</span>.current;
}

<span class="kw">function</span> <span class="fn">Counter</span>() {
  <span class="kw">const</span> [<span class="var">count</span>, <span class="var">setCount</span>] = <span class="fn">useState</span>(<span class="num">0</span>);
  <span class="kw">const</span> <span class="var">prevCount</span> = <span class="fn">usePrevious</span>(<span class="var">count</span>);

  <span class="kw">return</span> (
    <span class="tag-c">&lt;p&gt;</span>Now: {<span class="var">count</span>} | Before: {<span class="var">prevCount</span>}<span class="tag-c">&lt;/p&gt;</span>
  );
}`}</CB>
    <Note type="tip">useRef is like a secret pocket in your component — you can put things in it, change them, and React won't care (won't re-render). It's completely separate from the render cycle.</Note>
    <FAQ items={[
      { q: "What's the difference between useRef and useState?", a: "<strong>useState</strong>: changing the value triggers a re-render. <strong>useRef</strong>: changing <code>ref.current</code> does NOT trigger a re-render. Use refs for values that need to persist but don't affect the UI." },
      { q: "Can I use useRef on a custom component?", a: "Not directly. Custom components don't expose a DOM node. You need <code>React.forwardRef</code> to pass a ref through to a DOM element inside the custom component." },
      { q: "Why is ref.current null on first render?", a: "Refs are attached after the DOM is painted. That's why you access <code>ref.current</code> inside a <code>useEffect</code> or event handler — never during the render itself." },
    ]} />
  </div>
);

// ============================================================
// DOC: USE MEMO
// ============================================================
export const DocUseMemo = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">React Hooks</div>
      <h1 className="doc-title"><span className="hl">useMemo</span> & <span className="hl">useCallback</span></h1>
      <p className="doc-desc">Performance optimization hooks — memoize expensive calculations and stable function references to prevent unnecessary re-renders.</p>
    </div>
    <Note type="warn" title="Before You Optimize">Don't reach for these hooks on day one. Use them only when you <em>measure</em> a performance problem. Premature optimization adds complexity without benefit.</Note>
    <h2 className="sec-h2"><span className="num">1</span> useMemo — Cache Expensive Calculations</h2>
    <p><code>useMemo</code> caches the <strong>result</strong> of a function. It only recalculates when dependencies change.</p>
    <CB lang="jsx" file="ExpensiveList.jsx">{`<span class="kw">import</span> { useMemo, useState } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">function</span> <span class="fn">ProductList</span>({ <span class="var">products</span>, <span class="var">filter</span> }) {
  <span class="cm">// ❌ Without useMemo: filters ALL products on EVERY render</span>
  <span class="cm">// const filtered = products.filter(p => p.name.includes(filter));</span>

  <span class="cm">// ✅ With useMemo: only re-filters when products or filter changes</span>
  <span class="kw">const</span> <span class="var">filteredProducts</span> = <span class="fn">useMemo</span>(() => {
    console.<span class="fn">log</span>(<span class="str">'Filtering products...'</span>);
    <span class="kw">return</span> <span class="var">products</span>.<span class="fn">filter</span>(<span class="var">p</span> =>
      <span class="var">p</span>.name.<span class="fn">toLowerCase</span>().<span class="fn">includes</span>(<span class="var">filter</span>.<span class="fn">toLowerCase</span>())
    );
  }, [<span class="var">products</span>, <span class="var">filter</span>]);

  <span class="kw">return</span> (
    <span class="tag-c">&lt;ul&gt;</span>
      {<span class="var">filteredProducts</span>.<span class="fn">map</span>(<span class="var">p</span> => <span class="tag-c">&lt;li</span> <span class="attr">key</span>={<span class="var">p</span>.id}<span class="tag-c">&gt;</span>{<span class="var">p</span>.name}<span class="tag-c">&lt;/li&gt;</span>)}
    <span class="tag-c">&lt;/ul&gt;</span>
  );
}`}</CB>
    <h2 className="sec-h2"><span className="num">2</span> useCallback — Stable Function References</h2>
    <p><code>useCallback</code> caches the <strong>function itself</strong>. Without it, every render creates a brand new function — breaking child component memoization.</p>
    <CB lang="jsx" file="ParentChild.jsx">{`<span class="kw">import</span> { useCallback, useState, memo } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">const</span> <span class="var">Button</span> = <span class="fn">memo</span>(({ <span class="var">onClick</span>, <span class="var">label</span> }) => {
  console.<span class="fn">log</span>(<span class="str">\`Button "\${label}" rendered\`</span>);
  <span class="kw">return</span> <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={<span class="var">onClick</span>}<span class="tag-c">&gt;</span>{<span class="var">label</span>}<span class="tag-c">&lt;/button&gt;</span>;
});

<span class="kw">function</span> <span class="fn">Parent</span>() {
  <span class="kw">const</span> [<span class="var">count</span>, <span class="var">setCount</span>] = <span class="fn">useState</span>(<span class="num">0</span>);
  <span class="kw">const</span> [<span class="var">text</span>, <span class="var">setText</span>]   = <span class="fn">useState</span>(<span class="str">''</span>);

  <span class="kw">const</span> <span class="var">handleIncrement</span> = <span class="fn">useCallback</span>(() => {
    <span class="fn">setCount</span>(<span class="var">c</span> => <span class="var">c</span> + <span class="num">1</span>);
  }, []);

  <span class="kw">return</span> (
    <span class="tag-c">&lt;div&gt;</span>
      <span class="tag-c">&lt;input</span> <span class="attr">value</span>={<span class="var">text</span>} <span class="attr">onChange</span>={<span class="var">e</span> => <span class="fn">setText</span>(<span class="var">e</span>.target.value)} <span class="tag-c">/&gt;</span>
      <span class="tag-c">&lt;p&gt;</span>Count: {<span class="var">count</span>}<span class="tag-c">&lt;/p&gt;</span>
      <span class="tag-c">&lt;Button</span> <span class="attr">onClick</span>={<span class="var">handleIncrement</span>} <span class="attr">label</span>=<span class="str">"Increment"</span> <span class="tag-c">/&gt;</span>
    <span class="tag-c">&lt;/div&gt;</span>
  );
}`}</CB>
    <div className="table-wrap">
      <table>
        <thead><tr><th>Hook</th><th>Caches</th><th>Returns</th><th>Use when</th></tr></thead>
        <tbody>
          <tr><td><code>useMemo</code></td><td>Computed value</td><td>The result</td><td>Expensive calculation</td></tr>
          <tr className="hl-row"><td><code>useCallback</code></td><td>Function</td><td>The function</td><td>Passing handlers to memo children</td></tr>
        </tbody>
      </table>
    </div>
    <FAQ items={[
      { q: "useMemo vs useCallback — I keep confusing them!", a: "<strong>useMemo</strong> = cache a VALUE. Think: 'memo-ize the result.' <strong>useCallback</strong> = cache a FUNCTION. Think: 'call-back later with the same function.' In fact, <code>useCallback(fn, deps)</code> is just <code>useMemo(() => fn, deps)</code> under the hood." },
      { q: "Should I wrap every function in useCallback?", a: "No! That would actually make performance <em>worse</em> by adding overhead. Only use it when passing callbacks to memoized child components (<code>React.memo</code>) or as dependencies in other hooks." },
      { q: "Can useMemo replace useEffect for data fetching?", a: "No. <code>useMemo</code> is synchronous and runs during render. Never do async operations (fetch, subscriptions) inside <code>useMemo</code> — use <code>useEffect</code> for that." },
    ]} />
  </div>
);

// ============================================================
// DOC: USE REDUCER
// ============================================================
export const DocUseReducer = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">React Hooks</div>
      <h1 className="doc-title"><span className="hl">useReducer</span> Hook</h1>
      <p className="doc-desc">A powerful alternative to useState for complex state logic. Think of it as a mini Redux inside your component.</p>
    </div>
    <h2 className="sec-h2"><span className="num">1</span> The Big Idea</h2>
    <p>Instead of calling <code>setState</code> directly, you <strong>dispatch actions</strong> — plain objects that describe <em>what happened</em>. A <strong>reducer function</strong> then decides <em>how state changes</em> based on that action.</p>
    <Mindmap center="useReducer" branches={[
      { title: "Parts", items: ["state — current data", "dispatch — send actions", "reducer — pure function", "action — {type, payload}"] },
      { title: "When to use", items: ["Multiple sub-values", "Next state depends on prev", "Complex transitions", "Several actions on same state"] },
      { title: "Reducer rules", items: ["Pure function", "No mutations", "Return new state", "Handle all action types"] },
      { title: "vs useState", items: ["useState = simple", "useReducer = complex", "Both trigger re-render", "Reducers are testable"] },
    ]} />
    <h2 className="sec-h2"><span className="num">2</span> Counter with useReducer</h2>
    <CB lang="jsx" file="CounterReducer.jsx">{`<span class="kw">import</span> { useReducer } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">function</span> <span class="fn">counterReducer</span>(<span class="var">state</span>, <span class="var">action</span>) {
  <span class="kw">switch</span> (<span class="var">action</span>.type) {
    <span class="kw">case</span> <span class="str">'INCREMENT'</span>:
      <span class="kw">return</span> { ...<span class="var">state</span>, count: <span class="var">state</span>.count + <span class="num">1</span> };
    <span class="kw">case</span> <span class="str">'DECREMENT'</span>:
      <span class="kw">return</span> { ...<span class="var">state</span>, count: <span class="var">state</span>.count - <span class="num">1</span> };
    <span class="kw">case</span> <span class="str">'RESET'</span>:
      <span class="kw">return</span> { ...<span class="var">state</span>, count: <span class="num">0</span> };
    <span class="kw">case</span> <span class="str">'SET'</span>:
      <span class="kw">return</span> { ...<span class="var">state</span>, count: <span class="var">action</span>.payload };
    <span class="kw">default</span>:
      <span class="kw">return</span> <span class="var">state</span>;
  }
}

<span class="kw">function</span> <span class="fn">Counter</span>() {
  <span class="kw">const</span> [<span class="var">state</span>, <span class="var">dispatch</span>] = <span class="fn">useReducer</span>(<span class="var">counterReducer</span>, { count: <span class="num">0</span> });

  <span class="kw">return</span> (
    <span class="tag-c">&lt;div&gt;</span>
      <span class="tag-c">&lt;p&gt;</span>Count: {<span class="var">state</span>.count}<span class="tag-c">&lt;/p&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() => <span class="fn">dispatch</span>({ type: <span class="str">'INCREMENT'</span> })}<span class="tag-c">&gt;</span>+<span class="tag-c">&lt;/button&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() => <span class="fn">dispatch</span>({ type: <span class="str">'DECREMENT'</span> })}<span class="tag-c">&gt;</span>-<span class="tag-c">&lt;/button&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() => <span class="fn">dispatch</span>({ type: <span class="str">'SET'</span>, payload: <span class="num">100</span> })}<span class="tag-c">&gt;</span>Set 100<span class="tag-c">&lt;/button&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() => <span class="fn">dispatch</span>({ type: <span class="str">'RESET'</span> })}<span class="tag-c">&gt;</span>Reset<span class="tag-c">&lt;/button&gt;</span>
    <span class="tag-c">&lt;/div&gt;</span>
  );
}`}</CB>
    <h2 className="sec-h2"><span className="num">3</span> Real Example: Shopping Cart</h2>
    <CB lang="jsx" file="ShoppingCart.jsx">{`<span class="kw">const</span> <span class="var">initialState</span> = { items: [], total: <span class="num">0</span> };

<span class="kw">function</span> <span class="fn">cartReducer</span>(<span class="var">state</span>, <span class="var">action</span>) {
  <span class="kw">switch</span> (<span class="var">action</span>.type) {
    <span class="kw">case</span> <span class="str">'ADD_ITEM'</span>: {
      <span class="kw">const</span> <span class="var">exists</span> = <span class="var">state</span>.items.<span class="fn">find</span>(<span class="var">i</span> => <span class="var">i</span>.id === <span class="var">action</span>.payload.id);
      <span class="kw">const</span> <span class="var">items</span> = <span class="var">exists</span>
        ? <span class="var">state</span>.items.<span class="fn">map</span>(<span class="var">i</span> =>
            <span class="var">i</span>.id === <span class="var">action</span>.payload.id ? { ...<span class="var">i</span>, qty: <span class="var">i</span>.qty + <span class="num">1</span> } : <span class="var">i</span>
          )
        : [...<span class="var">state</span>.items, { ...<span class="var">action</span>.payload, qty: <span class="num">1</span> }];
      <span class="kw">return</span> { items, total: <span class="var">items</span>.<span class="fn">reduce</span>((<span class="var">s</span>, <span class="var">i</span>) => <span class="var">s</span> + <span class="var">i</span>.price * <span class="var">i</span>.qty, <span class="num">0</span>) };
    }
    <span class="kw">case</span> <span class="str">'REMOVE_ITEM'</span>: {
      <span class="kw">const</span> <span class="var">items</span> = <span class="var">state</span>.items.<span class="fn">filter</span>(<span class="var">i</span> => <span class="var">i</span>.id !== <span class="var">action</span>.payload);
      <span class="kw">return</span> { items, total: <span class="var">items</span>.<span class="fn">reduce</span>((<span class="var">s</span>, <span class="var">i</span>) => <span class="var">s</span> + <span class="var">i</span>.price * <span class="var">i</span>.qty, <span class="num">0</span>) };
    }
    <span class="kw">case</span> <span class="str">'CLEAR_CART'</span>:
      <span class="kw">return</span> <span class="var">initialState</span>;
    <span class="kw">default</span>:
      <span class="kw">return</span> <span class="var">state</span>;
  }
}

<span class="kw">function</span> <span class="fn">Cart</span>() {
  <span class="kw">const</span> [<span class="var">cart</span>, <span class="var">dispatch</span>] = <span class="fn">useReducer</span>(<span class="var">cartReducer</span>, <span class="var">initialState</span>);
  <span class="kw">return</span> (
    <span class="tag-c">&lt;div&gt;</span>
      <span class="tag-c">&lt;h2&gt;</span>Cart ({<span class="var">cart</span>.items.length})<span class="tag-c">&lt;/h2&gt;</span>
      <span class="tag-c">&lt;p&gt;</span>Total: ₹{<span class="var">cart</span>.total}<span class="tag-c">&lt;/p&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() => <span class="fn">dispatch</span>({ type: <span class="str">'ADD_ITEM'</span>, payload: { id: <span class="num">1</span>, name: <span class="str">'Chai'</span>, price: <span class="num">20</span> } })}<span class="tag-c">&gt;</span>
        Add Chai
      <span class="tag-c">&lt;/button&gt;</span>
    <span class="tag-c">&lt;/div&gt;</span>
  );
}`}</CB>
    <FAQ items={[
      { q: "When should I use useReducer instead of useState?", a: "Use <code>useReducer</code> when: (1) state has multiple sub-values that update together, (2) the next state depends on previous state in complex ways, (3) you have 4+ different state transitions, (4) you want to move state logic out of the component for testing." },
      { q: "What's the difference between useReducer and Redux?", a: "<code>useReducer</code> is <em>local</em> — state lives in one component. Redux is <em>global</em> — state is shared across the entire app. useReducer + Context API is a common pattern that provides Redux-like global state without the Redux library." },
      { q: "Should action types be strings or constants?", a: "Both work, but constants (or TypeScript enums) are safer — no typos! Create an actions file: <code>export const INCREMENT = 'INCREMENT';</code> and import it in both the reducer and the dispatching component." },
    ]} />
  </div>
);

// ============================================================
// DOC: CUSTOM HOOKS
// ============================================================
export const DocCustomHooks = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">Custom Hooks</div>
      <h1 className="doc-title">Building <span className="hl">Custom Hooks</span></h1>
      <p className="doc-desc">Extract and reuse stateful logic across components. Custom hooks are how React developers share patterns without duplicating code.</p>
    </div>
    <h2 className="sec-h2"><span className="num">1</span> The Golden Rule</h2>
    <p>A custom hook is just a <strong>JavaScript function whose name starts with "use"</strong> and calls other hooks inside. That's it. No magic.</p>
    <Note type="info">The <code>use</code> prefix tells React's linter to enforce hooks rules (can't call inside conditions, loops, etc.). It also signals to other developers: "this function contains hook logic."</Note>
    <Mindmap center="Custom Hooks" branches={[
      { title: "What they are", items: ["JS function starting with 'use'", "Calls other hooks", "Returns values/functions", "Not a component"] },
      { title: "Benefits", items: ["DRY (Don't Repeat Yourself)", "Separation of concerns", "Testable in isolation", "Composable"] },
      { title: "Common patterns", items: ["useFetch — API calls", "useLocalStorage", "useDebounce", "useForm", "useToggle"] },
      { title: "Rules", items: ["Name MUST start with 'use'", "Only call hooks at top level", "Each component gets its own state instance", "Can accept params & return anything"] },
    ]} />
    <h2 className="sec-h2"><span className="num">2</span> useFetch — Data Fetching Hook</h2>
    <CB lang="jsx" file="useFetch.js">{`<span class="kw">import</span> { useState, useEffect } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">export function</span> <span class="fn">useFetch</span>(<span class="var">url</span>) {
  <span class="kw">const</span> [<span class="var">data</span>, <span class="var">setData</span>]       = <span class="fn">useState</span>(<span class="kw">null</span>);
  <span class="kw">const</span> [<span class="var">loading</span>, <span class="var">setLoading</span>] = <span class="fn">useState</span>(<span class="kw">true</span>);
  <span class="kw">const</span> [<span class="var">error</span>, <span class="var">setError</span>]     = <span class="fn">useState</span>(<span class="kw">null</span>);

  <span class="fn">useEffect</span>(() => {
    <span class="fn">setLoading</span>(<span class="kw">true</span>);
    <span class="fn">setError</span>(<span class="kw">null</span>);
    <span class="kw">const</span> <span class="var">controller</span> = <span class="kw">new</span> <span class="fn">AbortController</span>();

    <span class="fn">fetch</span>(<span class="var">url</span>, { signal: <span class="var">controller</span>.signal })
      .<span class="fn">then</span>(<span class="var">res</span> => {
        <span class="kw">if</span> (!<span class="var">res</span>.ok) <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">\`HTTP error! status: \${res.status}\`</span>);
        <span class="kw">return</span> <span class="var">res</span>.<span class="fn">json</span>();
      })
      .<span class="fn">then</span>(<span class="var">data</span> => { <span class="fn">setData</span>(<span class="var">data</span>); <span class="fn">setLoading</span>(<span class="kw">false</span>); })
      .<span class="fn">catch</span>(<span class="var">err</span> => {
        <span class="kw">if</span> (<span class="var">err</span>.name !== <span class="str">'AbortError'</span>) {
          <span class="fn">setError</span>(<span class="var">err</span>.message); <span class="fn">setLoading</span>(<span class="kw">false</span>);
        }
      });

    <span class="kw">return</span> () => <span class="var">controller</span>.<span class="fn">abort</span>();
  }, [<span class="var">url</span>]);

  <span class="kw">return</span> { <span class="var">data</span>, <span class="var">loading</span>, <span class="var">error</span> };
}

<span class="kw">function</span> <span class="fn">PostList</span>() {
  <span class="kw">const</span> { <span class="var">data</span>: <span class="var">posts</span>, <span class="var">loading</span>, <span class="var">error</span> } = <span class="fn">useFetch</span>(
    <span class="str">'https://jsonplaceholder.typicode.com/posts'</span>
  );
  <span class="kw">if</span> (<span class="var">loading</span>) <span class="kw">return</span> <span class="tag-c">&lt;p&gt;</span>Loading...<span class="tag-c">&lt;/p&gt;</span>;
  <span class="kw">if</span> (<span class="var">error</span>)   <span class="kw">return</span> <span class="tag-c">&lt;p&gt;</span>Error: {<span class="var">error</span>}<span class="tag-c">&lt;/p&gt;</span>;
  <span class="kw">return</span> <span class="tag-c">&lt;ul&gt;</span>{<span class="var">posts</span>.<span class="fn">map</span>(<span class="var">p</span> => <span class="tag-c">&lt;li</span> <span class="attr">key</span>={<span class="var">p</span>.id}<span class="tag-c">&gt;</span>{<span class="var">p</span>.title}<span class="tag-c">&lt;/li&gt;</span>)}<span class="tag-c">&lt;/ul&gt;</span>;
}`}</CB>
    <h2 className="sec-h2"><span className="num">3</span> useLocalStorage</h2>
    <CB lang="jsx" file="useLocalStorage.js">{`<span class="kw">export function</span> <span class="fn">useLocalStorage</span>(<span class="var">key</span>, <span class="var">initialValue</span>) {
  <span class="kw">const</span> [<span class="var">value</span>, <span class="var">setValue</span>] = <span class="fn">useState</span>(() => {
    <span class="kw">try</span> {
      <span class="kw">const</span> <span class="var">item</span> = window.localStorage.<span class="fn">getItem</span>(<span class="var">key</span>);
      <span class="kw">return</span> <span class="var">item</span> ? <span class="fn">JSON</span>.<span class="fn">parse</span>(<span class="var">item</span>) : <span class="var">initialValue</span>;
    } <span class="kw">catch</span> { <span class="kw">return</span> <span class="var">initialValue</span>; }
  });

  <span class="fn">useEffect</span>(() => {
    <span class="kw">try</span> { window.localStorage.<span class="fn">setItem</span>(<span class="var">key</span>, <span class="fn">JSON</span>.<span class="fn">stringify</span>(<span class="var">value</span>)); }
    <span class="kw">catch</span> (<span class="var">err</span>) { console.<span class="fn">error</span>(<span class="str">'localStorage error:'</span>, <span class="var">err</span>); }
  }, [<span class="var">key</span>, <span class="var">value</span>]);

  <span class="kw">return</span> [<span class="var">value</span>, <span class="var">setValue</span>];
}

<span class="kw">function</span> <span class="fn">Settings</span>() {
  <span class="kw">const</span> [<span class="var">theme</span>, <span class="var">setTheme</span>] = <span class="fn">useLocalStorage</span>(<span class="str">'theme'</span>, <span class="str">'dark'</span>);
  <span class="kw">return</span> <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() => <span class="fn">setTheme</span>(<span class="var">t</span> => <span class="var">t</span> === <span class="str">'dark'</span> ? <span class="str">'light'</span> : <span class="str">'dark'</span>)}<span class="tag-c">&gt;</span>
    Theme: {<span class="var">theme</span>}
  <span class="tag-c">&lt;/button&gt;</span>;
}`}</CB>
    <h2 className="sec-h2"><span className="num">4</span> useDebounce</h2>
    <CB lang="jsx" file="useDebounce.js">{`<span class="kw">export function</span> <span class="fn">useDebounce</span>(<span class="var">value</span>, <span class="var">delay</span> = <span class="num">500</span>) {
  <span class="kw">const</span> [<span class="var">debounced</span>, <span class="var">setDebounced</span>] = <span class="fn">useState</span>(<span class="var">value</span>);

  <span class="fn">useEffect</span>(() => {
    <span class="kw">const</span> <span class="var">timer</span> = <span class="fn">setTimeout</span>(() => { <span class="fn">setDebounced</span>(<span class="var">value</span>); }, <span class="var">delay</span>);
    <span class="kw">return</span> () => <span class="fn">clearTimeout</span>(<span class="var">timer</span>);
  }, [<span class="var">value</span>, <span class="var">delay</span>]);

  <span class="kw">return</span> <span class="var">debounced</span>;
}`}</CB>
    <FAQ items={[
      { q: "Does each component get its own state when using a custom hook?", a: "Yes! State in hooks is tied to the <em>component instance</em>, not the hook itself. If 10 components use <code>useLocalStorage('theme')</code>, each has its own independent state. The hook is just reusable <em>logic</em>." },
      { q: "Can custom hooks call other custom hooks?", a: "Absolutely! This is the power of composition. Your <code>useUserData</code> hook can call <code>useFetch</code>, which calls <code>useState</code> and <code>useEffect</code>. Chain them however you need." },
      { q: "Where should I put my custom hooks?", a: "Common patterns: <code>src/hooks/useFetch.js</code> (one file per hook) or <code>src/hooks/index.js</code> (all hooks in one file). Export them as named exports and import wherever needed." },
    ]} />
  </div>
);

// ============================================================
// DOC: CONTEXT API
// ============================================================
export const DocContextAPI = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">Context API</div>
      <h1 className="doc-title">React <span className="hl">Context API</span></h1>
      <p className="doc-desc">Share data across your component tree without passing props at every level. The solution to "prop drilling."</p>
    </div>
    <h2 className="sec-h2"><span className="num">1</span> The Prop Drilling Problem</h2>
    <p>Imagine your user's name is needed by a deeply nested component. Without Context, you'd pass it through every level:</p>
    <CB lang="jsx">{`<span class="cm">// ❌ Prop Drilling — user passed through every layer</span>
<span class="fn">App</span>           <span class="cm">// has user data</span>
  └── <span class="fn">Layout</span>   { <span class="var">user</span> }       <span class="cm">// doesn't need user, just passes it</span>
        └── <span class="fn">Sidebar</span>  { <span class="var">user</span> }   <span class="cm">// doesn't need user, just passes it</span>
              └── <span class="fn">Avatar</span>  { <span class="var">user</span> } <span class="cm">// finally uses user!</span>

<span class="cm">// ✅ With Context — Avatar reads user directly</span>
<span class="fn">App</span> <span class="cm">← provides user via Context</span>
  └── <span class="fn">Layout</span>   <span class="cm">// no user prop</span>
        └── <span class="fn">Sidebar</span>   <span class="cm">// no user prop</span>
              └── <span class="fn">Avatar</span>   <span class="cm">// reads from context ✅</span>`}</CB>
    <Mindmap center="Context API" branches={[
      { title: "3 Steps", items: ["1. createContext()", "2. Provider wraps tree", "3. useContext() to read"] },
      { title: "Good uses", items: ["Auth/user data", "Theme (dark/light)", "Language/locale", "Feature flags"] },
      { title: "Limitations", items: ["All consumers re-render", "Not for fast-changing data", "Debugging harder", "Not a Redux replacement"] },
      { title: "Pattern", items: ["Context + useReducer", "Custom context hook", "Multiple contexts", "Default values"] },
    ]} />
    <h2 className="sec-h2"><span className="num">2</span> Creating & Using Context</h2>
    <CB lang="jsx" file="ThemeContext.jsx">{`<span class="kw">import</span> { createContext, useContext, useState } <span class="kw">from</span> <span class="str">'react'</span>;

<span class="kw">const</span> <span class="var">ThemeContext</span> = <span class="fn">createContext</span>({ theme: <span class="str">'dark'</span>, toggleTheme: () => {} });

<span class="kw">export function</span> <span class="fn">ThemeProvider</span>({ <span class="var">children</span> }) {
  <span class="kw">const</span> [<span class="var">theme</span>, <span class="var">setTheme</span>] = <span class="fn">useState</span>(<span class="str">'dark'</span>);
  <span class="kw">const</span> <span class="fn">toggleTheme</span> = () => <span class="fn">setTheme</span>(<span class="var">t</span> => <span class="var">t</span> === <span class="str">'dark'</span> ? <span class="str">'light'</span> : <span class="str">'dark'</span>);
  <span class="kw">return</span> (
    <span class="tag-c">&lt;ThemeContext.Provider</span> <span class="attr">value</span>={{ <span class="var">theme</span>, <span class="var">toggleTheme</span> }}<span class="tag-c">&gt;</span>
      {<span class="var">children</span>}
    <span class="tag-c">&lt;/ThemeContext.Provider&gt;</span>
  );
}

<span class="kw">export function</span> <span class="fn">useTheme</span>() {
  <span class="kw">const</span> <span class="var">context</span> = <span class="fn">useContext</span>(<span class="var">ThemeContext</span>);
  <span class="kw">if</span> (!<span class="var">context</span>) <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">'useTheme must be inside ThemeProvider'</span>);
  <span class="kw">return</span> <span class="var">context</span>;
}

<span class="kw">function</span> <span class="fn">ThemeToggleButton</span>() {
  <span class="kw">const</span> { <span class="var">theme</span>, <span class="var">toggleTheme</span> } = <span class="fn">useTheme</span>();
  <span class="kw">return</span> <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={<span class="var">toggleTheme</span>}<span class="tag-c">&gt;</span>Mode: {<span class="var">theme</span>}<span class="tag-c">&lt;/button&gt;</span>;
}`}</CB>
    <h2 className="sec-h2"><span className="num">3</span> Auth Context — Real World Pattern</h2>
    <CB lang="jsx" file="AuthContext.jsx">{`<span class="kw">const</span> <span class="var">AuthContext</span> = <span class="fn">createContext</span>(<span class="kw">null</span>);

<span class="kw">export function</span> <span class="fn">AuthProvider</span>({ <span class="var">children</span> }) {
  <span class="kw">const</span> [<span class="var">user</span>, <span class="var">setUser</span>]       = <span class="fn">useState</span>(<span class="kw">null</span>);
  <span class="kw">const</span> [<span class="var">loading</span>, <span class="var">setLoading</span>] = <span class="fn">useState</span>(<span class="kw">true</span>);

  <span class="fn">useEffect</span>(() => {
    <span class="kw">const</span> <span class="var">savedUser</span> = localStorage.<span class="fn">getItem</span>(<span class="str">'user'</span>);
    <span class="kw">if</span> (<span class="var">savedUser</span>) <span class="fn">setUser</span>(<span class="fn">JSON</span>.<span class="fn">parse</span>(<span class="var">savedUser</span>));
    <span class="fn">setLoading</span>(<span class="kw">false</span>);
  }, []);

  <span class="kw">const</span> <span class="fn">login</span> = <span class="kw">async</span> (<span class="var">email</span>, <span class="var">password</span>) => {
    <span class="kw">const</span> <span class="var">data</span> = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'/api/login'</span>, {
      method: <span class="str">'POST'</span>, body: <span class="fn">JSON</span>.<span class="fn">stringify</span>({ <span class="var">email</span>, <span class="var">password</span> })
    }).<span class="fn">then</span>(<span class="var">r</span> => <span class="var">r</span>.<span class="fn">json</span>());
    <span class="fn">setUser</span>(<span class="var">data</span>.user);
    localStorage.<span class="fn">setItem</span>(<span class="str">'user'</span>, <span class="fn">JSON</span>.<span class="fn">stringify</span>(<span class="var">data</span>.user));
  };

  <span class="kw">const</span> <span class="fn">logout</span> = () => { <span class="fn">setUser</span>(<span class="kw">null</span>); localStorage.<span class="fn">removeItem</span>(<span class="str">'user'</span>); };

  <span class="kw">return</span> (
    <span class="tag-c">&lt;AuthContext.Provider</span> <span class="attr">value</span>={{ <span class="var">user</span>, <span class="var">loading</span>, <span class="var">login</span>, <span class="var">logout</span> }}<span class="tag-c">&gt;</span>
      {!<span class="var">loading</span> && <span class="var">children</span>}
    <span class="tag-c">&lt;/AuthContext.Provider&gt;</span>
  );
}

<span class="kw">export const</span> <span class="fn">useAuth</span> = () => <span class="fn">useContext</span>(<span class="var">AuthContext</span>);`}</CB>
    <h2 className="sec-h2"><span className="num">4</span> Context vs Redux</h2>
    <div className="table-wrap">
      <table>
        <thead><tr><th>Feature</th><th>Context API</th><th>Redux / RTK</th></tr></thead>
        <tbody>
          <tr><td>Setup</td><td>Minimal (built-in)</td><td>More boilerplate</td></tr>
          <tr><td>Performance</td><td>All consumers re-render</td><td>Fine-grained subscriptions</td></tr>
          <tr><td>DevTools</td><td>No dedicated tools</td><td>Excellent Redux DevTools</td></tr>
          <tr className="hl-row"><td>Best for</td><td>Low-frequency data (theme, auth)</td><td>Complex, high-frequency state</td></tr>
          <tr><td>Learning curve</td><td>Low</td><td>Medium-High</td></tr>
        </tbody>
      </table>
    </div>
    <FAQ items={[
      { q: "Can I have multiple Context providers?", a: "Yes, and it's actually a best practice! One for auth, one for theme, one for cart, etc. Nest them in your App component. Each context is independent." },
      { q: "Does Context replace Redux?", a: "For small-medium apps, Context + useReducer can replace Redux. But Redux shines when you need: time-travel debugging, complex middleware (thunks), highly optimized subscriptions, or very large state. Don't see them as competitors — use the right tool." },
      { q: "Why do all my components re-render when Context changes?", a: "Every component that calls <code>useContext(MyContext)</code> re-renders whenever the context value changes, even if they only use part of it. Solutions: (1) split into smaller contexts, (2) memoize context value with <code>useMemo</code>, (3) use state management libraries with selector support (like Redux)." },
      { q: "What's the difference between createContext default value and Provider value?", a: "The default value (in <code>createContext(defaultValue)</code>) is only used when a component has no matching Provider above it. The <code>value</code> prop on Provider is what's actually provided. Always use a Provider in practice." },
    ]} />
  </div>
);

// ============================================================
// DOC: REDUX
// ============================================================
export const DocRedux = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">Redux</div>
      <h1 className="doc-title">Understanding <span className="hl">Redux</span></h1>
      <p className="doc-desc">A predictable state container for large applications. One store, one source of truth, zero surprises.</p>
    </div>
    <h2 className="sec-h2"><span className="num">1</span> Why Redux?</h2>
    <p>As apps grow, state becomes scattered across many components. Passing data around becomes a nightmare. Redux solves this by putting <em>all state in one central store</em> that any component can read from and write to — in a controlled, predictable way.</p>
    <Mindmap center="Redux Core" branches={[
      { title: "3 Principles", items: ["Single source of truth", "State is read-only", "Pure reducer functions"] },
      { title: "Core pieces", items: ["Store — holds state", "Action — what happened", "Reducer — how it changes", "Dispatch — sends actions"] },
      { title: "React-Redux", items: ["Provider wraps app", "useSelector reads state", "useDispatch sends actions", "connect() (old way)"] },
      { title: "Middleware", items: ["Sits between dispatch & reducer", "redux-thunk (async)", "redux-saga", "Logging, crash reports"] },
    ]} />
    <h2 className="sec-h2"><span className="num">2</span> Redux Data Flow</h2>
    <Flow title="Redux Unidirectional Data Flow" steps={[
      { label: "UI Event", desc: "User clicks 'Add to Cart'. Component calls dispatch({ type: 'ADD_ITEM', payload: item })." },
      { label: "Action Created", desc: "An action object is created: { type: 'ADD_ITEM', payload: { id: 1, name: 'Chai', price: 20 } }" },
      { label: "Middleware (optional)", desc: "Action passes through middleware. Thunks can handle async before sending the real action." },
      { label: "Reducer Called", desc: "Redux calls your reducer with (currentState, action). Reducer returns the NEW state." },
      { label: "Store Updated", desc: "Redux replaces the old state with the new one returned by the reducer." },
      { label: "Subscribers Notified", desc: "All components using useSelector re-render IF their selected data changed." },
    ]} />
    <h2 className="sec-h2"><span className="num">3</span> Classic Redux (Vanilla)</h2>
    <CB lang="jsx" file="store.js">{`<span class="kw">import</span> { createStore } <span class="kw">from</span> <span class="str">'redux'</span>;

<span class="kw">const</span> <span class="var">ADD_TODO</span>    = <span class="str">'ADD_TODO'</span>;
<span class="kw">const</span> <span class="var">TOGGLE_TODO</span> = <span class="str">'TOGGLE_TODO'</span>;
<span class="kw">const</span> <span class="var">REMOVE_TODO</span> = <span class="str">'REMOVE_TODO'</span>;

<span class="kw">export const</span> <span class="fn">addTodo</span>    = (<span class="var">text</span>) => ({ type: <span class="var">ADD_TODO</span>, payload: { id: <span class="fn">Date</span>.now(), text, done: <span class="kw">false</span> } });
<span class="kw">export const</span> <span class="fn">toggleTodo</span> = (<span class="var">id</span>) => ({ type: <span class="var">TOGGLE_TODO</span>, payload: <span class="var">id</span> });
<span class="kw">export const</span> <span class="fn">removeTodo</span> = (<span class="var">id</span>) => ({ type: <span class="var">REMOVE_TODO</span>, payload: <span class="var">id</span> });

<span class="kw">const</span> <span class="var">initialState</span> = { todos: [] };

<span class="kw">function</span> <span class="fn">todosReducer</span>(<span class="var">state</span> = <span class="var">initialState</span>, <span class="var">action</span>) {
  <span class="kw">switch</span> (<span class="var">action</span>.type) {
    <span class="kw">case</span> <span class="var">ADD_TODO</span>:
      <span class="kw">return</span> { todos: [...<span class="var">state</span>.todos, <span class="var">action</span>.payload] };
    <span class="kw">case</span> <span class="var">TOGGLE_TODO</span>:
      <span class="kw">return</span> { todos: <span class="var">state</span>.todos.<span class="fn">map</span>(<span class="var">t</span> => <span class="var">t</span>.id === <span class="var">action</span>.payload ? { ...<span class="var">t</span>, done: !<span class="var">t</span>.done } : <span class="var">t</span>) };
    <span class="kw">case</span> <span class="var">REMOVE_TODO</span>:
      <span class="kw">return</span> { todos: <span class="var">state</span>.todos.<span class="fn">filter</span>(<span class="var">t</span> => <span class="var">t</span>.id !== <span class="var">action</span>.payload) };
    <span class="kw">default</span>:
      <span class="kw">return</span> <span class="var">state</span>;
  }
}

<span class="kw">export const</span> <span class="var">store</span> = <span class="fn">createStore</span>(<span class="var">todosReducer</span>);`}</CB>
    <CB lang="jsx" file="TodoApp.jsx">{`<span class="kw">import</span> { Provider, useSelector, useDispatch } <span class="kw">from</span> <span class="str">'react-redux'</span>;
<span class="kw">import</span> { store, addTodo, toggleTodo, removeTodo } <span class="kw">from</span> <span class="str">'./store'</span>;

<span class="kw">function</span> <span class="fn">App</span>() {
  <span class="kw">return</span> (
    <span class="tag-c">&lt;Provider</span> <span class="attr">store</span>={<span class="var">store</span>}<span class="tag-c">&gt;</span>
      <span class="tag-c">&lt;TodoList</span> <span class="tag-c">/&gt;</span>
    <span class="tag-c">&lt;/Provider&gt;</span>
  );
}

<span class="kw">function</span> <span class="fn">TodoList</span>() {
  <span class="kw">const</span> <span class="var">todos</span>    = <span class="fn">useSelector</span>(<span class="var">state</span> => <span class="var">state</span>.todos);
  <span class="kw">const</span> <span class="var">dispatch</span> = <span class="fn">useDispatch</span>();

  <span class="kw">return</span> (
    <span class="tag-c">&lt;div&gt;</span>
      <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() => <span class="fn">dispatch</span>(<span class="fn">addTodo</span>(<span class="str">'Learn Redux'</span>))}<span class="tag-c">&gt;</span>Add Todo<span class="tag-c">&lt;/button&gt;</span>
      {<span class="var">todos</span>.<span class="fn">map</span>(<span class="var">todo</span> => (
        <span class="tag-c">&lt;div</span> <span class="attr">key</span>={<span class="var">todo</span>.id}<span class="tag-c">&gt;</span>
          <span class="tag-c">&lt;span</span> <span class="attr">onClick</span>={() => <span class="fn">dispatch</span>(<span class="fn">toggleTodo</span>(<span class="var">todo</span>.id))}<span class="tag-c">&gt;</span>
            {<span class="var">todo</span>.done ? <span class="str">'✅'</span> : <span class="str">'⬜'</span>} {<span class="var">todo</span>.text}
          <span class="tag-c">&lt;/span&gt;</span>
          <span class="tag-c">&lt;button</span> <span class="attr">onClick</span>={() => <span class="fn">dispatch</span>(<span class="fn">removeTodo</span>(<span class="var">todo</span>.id))}<span class="tag-c">&gt;</span>×<span class="tag-c">&lt;/button&gt;</span>
        <span class="tag-c">&lt;/div&gt;</span>
      ))}
    <span class="tag-c">&lt;/div&gt;</span>
  );
}`}</CB>
    <Note type="tip">Notice the pattern: <code>useSelector</code> to READ, <code>useDispatch</code> + action creator to WRITE. This is the React-Redux API you'll use in every component.</Note>
    <FAQ items={[
      { q: "What's the difference between dispatch and action creator?", a: "An <strong>action creator</strong> is a function that returns an action object: <code>addTodo('text')</code> returns <code>{ type: 'ADD_TODO', payload: ... }</code>. <strong>dispatch</strong> is what sends that action to the Redux store. Together: <code>dispatch(addTodo('text'))</code>" },
      { q: "What is a selector in useSelector?", a: "A selector is a function that takes the entire state and returns just the part you need. <code>state => state.todos</code> is a selector. They help components stay decoupled from the state shape. Complex selectors can be memoized with <code>createSelector</code> from reselect." },
      { q: "Do I need Redux for every React app?", a: "No! For small/medium apps, useState + Context API is fine. Use Redux when: multiple components need the same state, there's complex state logic, or you need powerful debugging tools. When in doubt, don't add it — add it when you feel the pain." },
    ]} />
  </div>
);

// ============================================================
// DOC: REDUX TOOLKIT
// ============================================================
export const DocRTK = () => (
  <div>
    <div className="doc-hero">
      <div className="doc-badge">Redux Toolkit</div>
      <h1 className="doc-title"><span className="hl">Redux Toolkit</span> (RTK)</h1>
      <p className="doc-desc">The official, opinionated way to write Redux. Less code, fewer mistakes, better patterns — batteries included.</p>
    </div>
    <h2 className="sec-h2"><span className="num">1</span> Why RTK?</h2>
    <p>Classic Redux has too much boilerplate — separate files for actions, action creators, and reducers. RTK combines them all with <code>createSlice</code> and lets you <em>write "mutating" code</em> that's actually immutable under the hood (via Immer).</p>
    <div className="table-wrap">
      <table>
        <thead><tr><th>Task</th><th>Classic Redux</th><th>Redux Toolkit</th></tr></thead>
        <tbody>
          <tr><td>Setup store</td><td>createStore + combineReducers</td><td>configureStore</td></tr>
          <tr className="hl-row"><td>Actions + Reducer</td><td>3 separate files</td><td>1 createSlice</td></tr>
          <tr><td>Immutable updates</td><td>Spread operators everywhere</td><td>Write mutating code (Immer handles it)</td></tr>
          <tr><td>Async logic</td><td>redux-thunk manually wired</td><td>createAsyncThunk built-in</td></tr>
          <tr><td>DevTools</td><td>Manual setup</td><td>Automatic</td></tr>
        </tbody>
      </table>
    </div>
    <h2 className="sec-h2"><span className="num">2</span> Setup — configureStore</h2>
    <CB lang="jsx" file="store/index.js">{`<span class="kw">import</span> { configureStore } <span class="kw">from</span> <span class="str">'@reduxjs/toolkit'</span>;
<span class="kw">import</span> <span class="var">counterReducer</span> <span class="kw">from</span> <span class="str">'./counterSlice'</span>;
<span class="kw">import</span> <span class="var">cartReducer</span>    <span class="kw">from</span> <span class="str">'./cartSlice'</span>;

<span class="kw">export const</span> <span class="var">store</span> = <span class="fn">configureStore</span>({
  reducer: {
    counter: <span class="var">counterReducer</span>,
    cart:    <span class="var">cartReducer</span>,
  },
});`}</CB>
    <h2 className="sec-h2"><span className="num">3</span> createSlice — The Star of RTK</h2>
    <CB lang="jsx" file="store/cartSlice.js">{`<span class="kw">import</span> { createSlice } <span class="kw">from</span> <span class="str">'@reduxjs/toolkit'</span>;

<span class="kw">const</span> <span class="var">cartSlice</span> = <span class="fn">createSlice</span>({
  name: <span class="str">'cart'</span>,
  initialState: { items: [], total: <span class="num">0</span>, itemCount: <span class="num">0</span> },
  reducers: {
    <span class="fn">addItem</span>(<span class="var">state</span>, <span class="var">action</span>) {
      <span class="kw">const</span> <span class="var">existing</span> = <span class="var">state</span>.items.<span class="fn">find</span>(<span class="var">i</span> => <span class="var">i</span>.id === <span class="var">action</span>.payload.id);
      <span class="kw">if</span> (<span class="var">existing</span>) {
        <span class="var">existing</span>.qty += <span class="num">1</span>;
      } <span class="kw">else</span> {
        <span class="var">state</span>.items.<span class="fn">push</span>({ ...<span class="var">action</span>.payload, qty: <span class="num">1</span> });
      }
      <span class="var">state</span>.itemCount += <span class="num">1</span>;
      <span class="var">state</span>.total += <span class="var">action</span>.payload.price;
    },
    <span class="fn">removeItem</span>(<span class="var">state</span>, <span class="var">action</span>) {
      <span class="kw">const</span> <span class="var">item</span> = <span class="var">state</span>.items.<span class="fn">find</span>(<span class="var">i</span> => <span class="var">i</span>.id === <span class="var">action</span>.payload);
      <span class="kw">if</span> (<span class="var">item</span>) {
        <span class="var">state</span>.total -= <span class="var">item</span>.price * <span class="var">item</span>.qty;
        <span class="var">state</span>.itemCount -= <span class="var">item</span>.qty;
        <span class="var">state</span>.items = <span class="var">state</span>.items.<span class="fn">filter</span>(<span class="var">i</span> => <span class="var">i</span>.id !== <span class="var">action</span>.payload);
      }
    },
    <span class="fn">clearCart</span>(<span class="var">state</span>) {
      <span class="var">state</span>.items = []; <span class="var">state</span>.total = <span class="num">0</span>; <span class="var">state</span>.itemCount = <span class="num">0</span>;
    },
  },
});

<span class="kw">export const</span> { <span class="var">addItem</span>, <span class="var">removeItem</span>, <span class="var">clearCart</span> } = <span class="var">cartSlice</span>.actions;
<span class="kw">export const</span> <span class="fn">selectCart</span>  = <span class="var">state</span> => <span class="var">state</span>.cart;
<span class="kw">export const</span> <span class="fn">selectItems</span> = <span class="var">state</span> => <span class="var">state</span>.cart.items;
<span class="kw">export const</span> <span class="fn">selectTotal</span> = <span class="var">state</span> => <span class="var">state</span>.cart.total;
<span class="kw">export default</span> <span class="var">cartSlice</span>.reducer;`}</CB>
    <h2 className="sec-h2"><span className="num">4</span> createAsyncThunk — Async Actions</h2>
    <Flow title="createAsyncThunk Lifecycle" steps={[
      { label: "Dispatch the thunk", desc: "Component calls dispatch(fetchUsers()). Thunk starts executing." },
      { label: "pending action fires", desc: "fetchUsers.pending — automatically dispatched. Use to set loading: true." },
      { label: "Async operation runs", desc: "Your async function (fetch/axios call) executes." },
      { label: "fulfilled OR rejected", desc: "On success: fetchUsers.fulfilled with the data. On error: fetchUsers.rejected with the error." },
      { label: "State updated", desc: "extraReducers handle each case and update state accordingly." },
    ]} />
    <CB lang="jsx" file="store/usersSlice.js">{`<span class="kw">import</span> { createSlice, createAsyncThunk } <span class="kw">from</span> <span class="str">'@reduxjs/toolkit'</span>;

<span class="kw">export const</span> <span class="var">fetchUsers</span> = <span class="fn">createAsyncThunk</span>(
  <span class="str">'users/fetchAll'</span>,
  <span class="kw">async</span> (<span class="var">_</span>, <span class="var">thunkAPI</span>) => {
    <span class="kw">try</span> {
      <span class="kw">const</span> <span class="var">res</span> = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'https://jsonplaceholder.typicode.com/users'</span>);
      <span class="kw">if</span> (!<span class="var">res</span>.ok) <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">'Failed to fetch'</span>);
      <span class="kw">return await</span> <span class="var">res</span>.<span class="fn">json</span>();
    } <span class="kw">catch</span> (<span class="var">err</span>) {
      <span class="kw">return</span> <span class="var">thunkAPI</span>.<span class="fn">rejectWithValue</span>(<span class="var">err</span>.message);
    }
  }
);

<span class="kw">const</span> <span class="var">usersSlice</span> = <span class="fn">createSlice</span>({
  name: <span class="str">'users'</span>,
  initialState: { list: [], loading: <span class="kw">false</span>, error: <span class="kw">null</span> },
  reducers: {},
  extraReducers: (<span class="var">builder</span>) => {
    <span class="var">builder</span>
      .<span class="fn">addCase</span>(<span class="var">fetchUsers</span>.pending,   (<span class="var">state</span>)         => { <span class="var">state</span>.loading = <span class="kw">true</span>;  <span class="var">state</span>.error = <span class="kw">null</span>; })
      .<span class="fn">addCase</span>(<span class="var">fetchUsers</span>.fulfilled, (<span class="var">state</span>, <span class="var">action</span>) => { <span class="var">state</span>.loading = <span class="kw">false</span>; <span class="var">state</span>.list = <span class="var">action</span>.payload; })
      .<span class="fn">addCase</span>(<span class="var">fetchUsers</span>.rejected,  (<span class="var">state</span>, <span class="var">action</span>) => { <span class="var">state</span>.loading = <span class="kw">false</span>; <span class="var">state</span>.error = <span class="var">action</span>.payload; });
  },
});

<span class="kw">export default</span> <span class="var">usersSlice</span>.reducer;`}</CB>
    <Note type="tip" title="RTK Query">RTK also ships with <strong>RTK Query</strong> — a powerful data fetching/caching solution similar to React Query. It eliminates the need to write createAsyncThunk + slice for API calls. Worth learning after mastering the basics!</Note>
    <FAQ items={[
      { q: "Why can I 'mutate' state in RTK but not in regular Redux?", a: "RTK uses <strong>Immer.js</strong> under the hood. Immer intercepts your mutations and produces a new immutable object. You're writing mutation-style code, but Immer turns it into proper immutable updates. The actual Redux state is never mutated." },
      { q: "What's the difference between reducers and extraReducers?", a: "<strong>reducers</strong>: define synchronous actions that belong to this slice. RTK auto-creates action creators. <strong>extraReducers</strong>: respond to actions from OTHER slices or async thunks. Used with createAsyncThunk's pending/fulfilled/rejected actions." },
      { q: "Do I need to manually set up Redux DevTools with RTK?", a: "No! <code>configureStore</code> automatically sets up the Redux DevTools Extension. Just install the browser extension and open Redux DevTools in your browser developer tools. You'll see every action and state change!" },
      { q: "What is rejectWithValue in createAsyncThunk?", a: "By default, if your async function throws, Redux marks the action as rejected and puts the error in <code>action.error</code>. Using <code>thunkAPI.rejectWithValue(yourData)</code> lets you send a <em>custom</em> error payload to <code>action.payload</code> in the rejected case, giving you more control over error handling." },
      { q: "How do I share data between slices?", a: "Slices should be independent. If Slice B needs data from Slice A, use <code>extraReducers</code> in Slice B to listen for Slice A's actions, or combine the data in a selector. Avoid importing one slice's actions into another slice's reducers." },
    ]} />
  </div>
);