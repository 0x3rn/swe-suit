
/**
 * PHASE 0: REACT DEVELOPMENT ENVIRONMENT
 *
 * Scope: the command line, Node.js and package managers, and Git. This lesson
 * establishes the tooling that the remaining React lessons assume.
 */

export default function PhaseZeroNotes() {
  const codeBlockStyle = {
    backgroundColor: "#1e1e1e",
    color: "#d4d4d4",
    padding: "15px",
    borderRadius: "8px",
    overflowX: "auto",
    fontFamily: "monospace",
    marginTop: "10px",
    marginBottom: "20px"
  };

  const sectionStyle = {
    marginBottom: "40px",
    paddingBottom: "20px",
    borderBottom: "1px solid #ccc"
  };

  return (
    <div style={{ padding: "40px", fontFamily: "system-ui, sans-serif", lineHeight: "1.6", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2.5rem", borderBottom: "3px solid #61dafb", display: "inline-block" }}>
        React Development Environment and Tooling
      </h1>
      <p>
        Before writing React code, you need three everyday tools: a terminal to run
        commands, Node.js and npm to install packages, and Git to track changes. This
        lesson introduces the exact commands you will use throughout the React track.
      </p>

      {/* =====================================================================
          SECTION 1: THE TERMINAL
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. The command line</h2>
        <p>
          The terminal is a text-based way to navigate folders, create files, install
          packages, and start your development server. Here are the commands you will
          reach for most often.
        </p>

        <h3>1.1 Navigation</h3>
        <ul>
          <li><strong>pwd</strong> prints the current directory.</li>
          <li><strong>ls</strong> lists directory contents; <code>ls -la</code> includes hidden files such as <code>.env</code> and <code>.git</code>.</li>
          <li><strong>cd [directory]</strong> changes the working directory.</li>
          <li><strong>cd ..</strong> moves to the parent directory.</li>
          <li><strong>cd ~</strong> moves to the user home directory.</li>
        </ul>

        <h3>1.2 File and directory operations</h3>
        <ul>
          <li><strong>mkdir [name]</strong> creates a directory.</li>
          <li><strong>touch [name]</strong> creates an empty file. On Windows Command Prompt, use <code>type nul &gt; index.js</code>.</li>
          <li><strong>rm [name]</strong> deletes a file.</li>
          <li><strong>rm -rf [directory]</strong> deletes a directory and its contents. This cannot be undone.</li>
          <li><strong>mv [source] [destination]</strong> moves or renames a file.</li>
          <li><strong>cp [source] [destination]</strong> copies a file.</li>
        </ul>

        <h3>1.3 Opening the project in an editor</h3>
        <p>From the project directory, open VS Code with the current directory:</p>
        <pre style={codeBlockStyle}><code>code .</code></pre>
      </section>


      {/* =====================================================================
          SECTION 2: NODE.JS & PACKAGE MANAGERS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Node.js and package managers</h2>
        <p>
          Even though your finished React app runs in the browser, the tools that build
          and bundle it run on <strong>Node.js</strong> (JavaScript outside the browser).
          Installing Node.js also installs <strong>npm</strong>, its default package
          manager for downloading third-party libraries.
        </p>

        <h3>2.1 Project files</h3>
        <ul>
          <li>
            <strong>Dependencies</strong> are third-party packages your app relies on,
            such as React itself, a router, or a styling library.
          </li>
          <li>
            <strong>package.json</strong> is your project's manifest. It lists the
            project name, dependencies, and shortcut commands (scripts).
          </li>
          <li>
            <strong>node_modules/</strong> holds the actual downloaded code for every
            package. Because it can be rebuilt anytime with <code>npm install</code>,
            never edit it by hand and never commit it to Git.
          </li>
          <li>
            <strong>package-lock.json</strong> locks down the exact version numbers
            that were installed so every developer gets the same setup. Commit it, and
            let npm update it automatically.
          </li>
        </ul>

        <h3>2.2 npm commands</h3>
        <pre style={codeBlockStyle}>
          <code>
{`# Initialize a project (creates package.json)
npm init -y

# Install a runtime dependency
npm install react

# Install a development-only dependency
npm install vite --save-dev

# Install all dependencies from package.json and lockfile
npm install

# Remove a dependency
npm uninstall react

# Run a script from package.json
npm run start`}
          </code>
        </pre>

        <h3>2.3 npx</h3>
        <p>
          <strong>npx</strong> runs a package's command once without installing it
          globally on your computer. That keeps your system clean and ensures you get
          the latest version—for example, when scaffolding a project with{" "}
          <code>npx create-vite@latest</code>.
        </p>

        <h3>2.4 npm, yarn, and pnpm</h3>
        <p>
          All three tools install packages from the same registry, just with different
          speeds and disk-caching strategies. npm comes built in, while Yarn and pnpm
          are popular alternatives. Pick one per project and stick with it because each
          writes its own lockfile format.
        </p>
      </section>


      {/* =====================================================================
          SECTION 3: GIT & GITHUB
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Version control with Git</h2>
        <p>
          <strong>Git</strong> saves snapshots of your code history on your own
          computer so you can undo mistakes or test ideas safely.{" "}
          <strong>GitHub</strong> hosts those Git repositories online so you can back
          them up and collaborate with others.
        </p>

        <h3>3.1 Initialize a repository</h3>
        <pre style={codeBlockStyle}>
          <code>
{`# Initialize Git once per project
git init

# Show the working tree status
git status`}
          </code>
        </pre>

        <h3>3.2 The .gitignore file</h3>
        <p>
          <code>.gitignore</code> tells Git which files to skip. Always exclude{" "}
          <code>node_modules/</code> (huge generated folder), build output like{" "}
          <code>dist/</code>, and secret files like <code>.env</code>.
        </p>
        <pre style={codeBlockStyle}>
          <code>
{`node_modules/
.env
dist/
build/
.DS_Store`}
          </code>
        </pre>

        <h3>3.3 Stage and commit</h3>
        <pre style={codeBlockStyle}>
          <code>
{`# Stage all changed files
git add .

# Record a snapshot with a message
git commit -m "Initial commit: project structure"

# Show the commit history
git log`}
          </code>
        </pre>

        <h3>3.4 Branches</h3>
        <p>
          A branch gives you a safe side copy to build a new feature without breaking
          <code>main</code>. Once the feature works, merge the branch back in.
        </p>
        <pre style={codeBlockStyle}>
          <code>
{`# Create a branch and switch to it
git checkout -b feature-login

# Switch back to the main branch
git checkout main

# Merge the feature branch into main
git merge feature-login`}
          </code>
        </pre>

        <h3>3.5 Remotes</h3>
        <pre style={codeBlockStyle}>
          <code>
{`# Link the local repository to a GitHub repository
git remote add origin https://github.com/username/repository.git

# Push the main branch
git push -u origin main

# Push later commits
git push

# Clone an existing repository
git clone https://github.com/username/repository.git

# Fetch and merge changes
git pull origin main`}
          </code>
        </pre>
      </section>

      <section style={sectionStyle}>
        <h2>4. Reference workflow</h2>
        <p>The sequence below creates and starts a Vite React project.</p>
        <pre style={codeBlockStyle}>
          <code>
{`# Create the project
npx create-vite@latest my-app --template react

cd my-app
npm install

git init
git add .
git commit -m "Initial setup"

npm run dev
code .`}
          </code>
        </pre>
      </section>

      <section style={sectionStyle}>
        <h2>5. References</h2>
        <ul>
          <li>Node.js documentation: <code>https://nodejs.org/docs/latest/api/</code></li>
          <li>npm documentation: <code>https://docs.npmjs.com/</code></li>
          <li>Git reference: <code>https://git-scm.com/docs</code></li>
          <li>Vite guide: <code>https://vite.dev/guide/</code></li>
        </ul>
      </section>

      <section>
        <h2>6. Review questions</h2>
        <ol>
          <li>What does <code>package.json</code> record, and why is <code>package-lock.json</code> committed as well?</li>
          <li>Why must <code>node_modules</code> not be committed?</li>
          <li>What is the difference between <code>dependencies</code> and <code>devDependencies</code>?</li>
          <li>Why does a project use one package manager consistently?</li>
          <li>Which paths belong in a React project's <code>.gitignore</code>?</li>
          <li>What does <code>git commit</code> record, and what does <code>git push</code> do differently?</li>
          <li>When is <code>npx</code> preferable to a global install?</li>
        </ol>
      </section>
    </div>
  );
}
