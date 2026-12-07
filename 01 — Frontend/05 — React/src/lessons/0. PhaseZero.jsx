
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
        React applications are built with a toolchain: a terminal, a JavaScript
        runtime, a package manager, and version control. This lesson covers the
        commands and configuration required before writing React code.
      </p>

      {/* =====================================================================
          SECTION 1: THE TERMINAL
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. The command line</h2>
        <p>
          The terminal creates files, starts the development server, and installs
          dependencies. The commands below are the ones used in this track.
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
          React runs in the browser, but the build tools run on Node.js. Installing
          Node.js also installs <strong>npm</strong>, its default package manager.
        </p>

        <h3>2.1 Project files</h3>
        <ul>
          <li>
            <strong>Dependencies</strong> are third-party packages used by the
            application, such as React, a router, or a styling library.
          </li>
          <li>
            <strong>package.json</strong> records the project metadata, dependencies,
            and scripts.
          </li>
          <li>
            <strong>node_modules/</strong> contains the installed package code. Files
            here are generated; do not edit them and do not commit the directory.
          </li>
          <li>
            <strong>package-lock.json</strong> records the resolved dependency
            versions. Commit it, and do not edit it manually.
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
          <strong>npx</strong> executes a package binary without a global install.
          Project scaffolding such as <code>npx create-vite@latest</code> uses it.
        </p>

        <h3>2.4 npm, yarn, and pnpm</h3>
        <p>
          All three resolve and install packages. npm is the default; Yarn and pnpm
          are alternatives with different installation and disk strategies. Use one
          manager consistently within a project because lockfile formats differ.
        </p>
      </section>


      {/* =====================================================================
          SECTION 3: GIT & GITHUB
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Version control with Git</h2>
        <p>
          <strong>Git</strong> records the history of a repository on the local
          machine. <strong>GitHub</strong> hosts Git repositories and provides
          collaboration features.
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
          <code>.gitignore</code> lists paths that Git must not track. At minimum,
          ignore <code>node_modules</code>, build output, and local environment
          files.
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
          A branch isolates work in progress from the main line. Create a branch,
          commit to it, then merge it.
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
