
/**
 * PHASE 0: ESSENTIAL TOOLS FOR REACT DEVELOPMENT
 * 
 * Instructions: 
 * Copy and paste this file into your React project. 
 * You can read it right here in your code editor, or render <PhaseZeroNotes /> 
 * in your App.jsx to view it in the browser!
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
        Phase 0: The Dev Environment & Tools
      </h1>
      <p>
        To build React applications, you must master the environment where React lives. 
        React is not just a script tag you drop into HTML anymore; it requires a build process. 
        Here is absolutely everything you need to know about the Terminal, Node.js, and Git.
      </p>

      {/* =====================================================================
          SECTION 1: THE TERMINAL
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. The Terminal (Command Line Interface - CLI)</h2>
        <p>
          You will use the terminal to create files, start your local development server, 
          and install React libraries. You do not need the mouse for this.
        </p>

        <h3>Core Navigation Commands</h3>
        <ul>
          <li><strong>pwd</strong> (Print Working Directory): Tells you exactly what folder you are currently in.</li>
          <li><strong>ls</strong> (List): Shows all files and folders in your current directory. Use <code>ls -la</code> to see hidden files (like .env or .git).</li>
          <li><strong>cd [folder_name]</strong> (Change Directory): Moves you into a folder.</li>
          <li><strong>cd ..</strong> : Moves you UP one folder level.</li>
          <li><strong>cd ~</strong> : Moves you to your computer's root user directory.</li>
        </ul>

        <h3>File & Folder Operations</h3>
        <ul>
          <li><strong>mkdir [name]</strong>: Creates a new folder (e.g., <code>mkdir my-react-app</code>).</li>
          <li><strong>touch [name]</strong>: Creates a new file (e.g., <code>touch index.js</code>). <em>Note: On Windows CMD, use <code>type nul &gt; index.js</code></em>.</li>
          <li><strong>rm [name]</strong>: Deletes a file permanently.</li>
          <li><strong>rm -rf [folder_name]</strong>: Force-deletes a folder and everything inside it. Use with caution!</li>
          <li><strong>mv [source] [destination]</strong>: Moves a file, or renames it if the destination is a new name.</li>
          <li><strong>cp [source] [destination]</strong>: Copies a file.</li>
        </ul>

        <h3>React Terminal Shortcut</h3>
        <p>If you are in the terminal and want to open your current folder in VS Code, simply type:</p>
        <pre style={codeBlockStyle}><code>code .</code></pre>
      </section>


      {/* =====================================================================
          SECTION 2: NODE.JS & PACKAGE MANAGERS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Node.js & Package Managers (npm / yarn / pnpm)</h2>
        <p>
          React runs in the browser, but the tools used to <em>build</em> React run on your computer. 
          Node.js is a JavaScript runtime that allows your computer to run JavaScript outside the browser. 
          When you install Node.js, you automatically get <strong>npm</strong> (Node Package Manager).
        </p>

        <h3>Key Concepts</h3>
        <ul>
          <li>
            <strong>Packages/Dependencies:</strong> Third-party code written by others that you use in your app 
            (e.g., React itself, TailwindCSS, React Router).
          </li>
          <li>
            <strong>package.json:</strong> The "ID card" of your project. It lists all the packages your project needs to run, 
            along with scripts to start or build your app.
          </li>
          <li>
            <strong>node_modules/:</strong> A massive folder generated automatically. It contains the actual code of the 
            packages listed in your package.json. <strong>NEVER modify files here, and NEVER push this folder to GitHub.</strong>
          </li>
          <li>
            <strong>package-lock.json:</strong> Locks the exact versions of the packages you installed so other developers 
            get the exact same setup. Don't edit this manually.
          </li>
        </ul>

        <h3>Essential npm Commands</h3>
        <pre style={codeBlockStyle}>
          <code>
{`# 1. Initialize a new project (creates an empty package.json)
npm init -y

# 2. Install a package (e.g., installing react)
# This downloads it into node_modules and adds it to package.json
npm install react

# 3. Install a "Dev Dependency" (Tools needed only during development, e.g., Vite or testing tools)
npm install vite --save-dev

# 4. Install ALL dependencies (Used when you download someone else's code from GitHub)
npm install

# 5. Uninstall a package
npm uninstall react

# 6. Run a script defined in your package.json (e.g., "start": "vite")
npm run start`}
          </code>
        </pre>

        <h3>What is npx?</h3>
        <p>
          <strong>npx</strong> stands for Node Package Execute. While <code>npm</code> <em>installs</em> packages, 
          <code>npx</code> <em>runs</em> packages without needing to install them globally on your computer. 
          You will use this to create new React projects (e.g., <code>npx create-vite@latest</code>).
        </p>

        <h3>npm vs. yarn vs. pnpm</h3>
        <p>They all do the exact same thing (manage packages). <strong>npm</strong> is the default. <strong>Yarn</strong> is slightly faster. <strong>pnpm</strong> is the fastest and saves hard drive space. Stick to <strong>npm</strong> while learning.</p>
      </section>


      {/* =====================================================================
          SECTION 3: GIT & GITHUB
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Version Control: Git & GitHub</h2>
        <p>
          <strong>Git</strong> is a time machine for your code. It tracks every change you make locally. <br />
          <strong>GitHub</strong> is a cloud service where you store your Git repositories to share, collaborate, or deploy.
        </p>

        <h3>The Git Workflow: Step-by-Step</h3>
        
        <h4>Step 1: Setting up the repository</h4>
        <pre style={codeBlockStyle}>
          <code>
{`# Initialize Git in your project folder (Do this once per project)
git init

# Check the status of your files (Red = untracked, Green = tracked)
git status`}
          </code>
        </pre>

        <h4>Step 2: The .gitignore file (CRITICAL FOR REACT)</h4>
        <p>
          Before committing, you MUST create a file named <code>.gitignore</code>. 
          This tells Git which files to ignore. If you don't do this, Git will try to upload 
          the massive <code>node_modules</code> folder, which will break everything.
        </p>
        <pre style={codeBlockStyle}>
          <code>
{`# Inside your .gitignore file, add these lines:
node_modules/
.env
dist/
build/
.DS_Store`}
          </code>
        </pre>

        <h4>Step 3: Saving your work (Add & Commit)</h4>
        <pre style={codeBlockStyle}>
          <code>
{`# Stage ALL your changed files (Prepare them to be saved)
git add .

# Save the files with a descriptive message (Think of this as taking a snapshot)
git commit -m "Initial commit: Setup project structure"

# View your history of commits
git log`}
          </code>
        </pre>

        <h4>Step 4: Branching (Working safely)</h4>
        <p>Branches allow you to work on new features without breaking the main code.</p>
        <pre style={codeBlockStyle}>
          <code>
{`# Create a new branch and switch to it immediately
git checkout -b feature-login

# Switch back to the main branch
git checkout main

# Merge the feature branch INTO the main branch (Make sure you are on 'main' first)
git merge feature-login`}
          </code>
        </pre>

        <h4>Step 5: Connecting to GitHub</h4>
        <pre style={codeBlockStyle}>
          <code>
{`# 1. Create a blank repo on GitHub.com.
# 2. Link your local folder to the GitHub repo (GitHub provides this exact link):
git remote add origin https://github.com/yourusername/your-repo-name.git

# 3. Push (Upload) your code to GitHub
git push -u origin main

# Future pushes just require:
git push`}
          </code>
        </pre>

        <h4>Step 6: Getting code from GitHub</h4>
        <pre style={codeBlockStyle}>
          <code>
{`# Download a project from GitHub to your computer
git clone https://github.com/username/repo-name.git

# Download the latest changes someone else made to the project
git pull origin main`}
          </code>
        </pre>
      </section>

      {/* =====================================================================
          SUMMARY / WHAT'S NEXT
      ====================================================================== */}
      <section>
        <h2>Summary: Tying it all together</h2>
        <p>When you start a typical React project, your terminal workflow will look exactly like this:</p>
        <pre style={codeBlockStyle}>
          <code>
{`# 1. Open Terminal
# 2. Go to your dev folder
cd Desktop/dev

# 3. Create a new React project using Vite (Uses npx!)
npx create-vite@latest my-app --template react

# 4. Go into the new folder
cd my-app

# 5. Install the required packages (Downloads node_modules)
npm install

# 6. Initialize Git (Vite might do this automatically, but just in case)
git init
git add .
git commit -m "Initial setup"

# 7. Start the local development server
npm run dev

# 8. Open VS Code
code .`}
          </code>
        </pre>
        <p style={{ fontWeight: "bold", color: "#4CAF50" }}>
          You are now completely ready for Phase 1. Let me know when you want to proceed!
        </p>
      </section>
    </div>
  );
}