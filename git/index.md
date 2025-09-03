# 📱 Git & GitHub Complete Learning Guide

Master version control and collaborative development with Git and GitHub!

## 📋 Course Overview

Git is the most popular version control system used by developers worldwide. This comprehensive course will take you from Git basics to advanced workflows and GitHub collaboration.

### What You'll Learn:
- Git fundamentals and core concepts
- Local repository management
- Branching and merging strategies
- Remote repositories and GitHub
- Collaborative workflows
- Advanced Git techniques
- GitHub features and tools

## 🎯 Prerequisites

- Basic command line knowledge
- Text editor familiarity
- Understanding of file systems

## 📚 Course Modules

### Module 1: Git Fundamentals
**Duration: 2-3 hours**

#### 1.1 What is Version Control?

Version control is a system that records changes to files over time so you can recall specific versions later.

**Benefits of Version Control:**
- Track changes over time
- Collaborate with others
- Backup and restore files
- Branching and merging
- Compare changes
- Blame/annotation

#### 1.2 Git vs Other Version Control Systems

| Feature | Git | SVN | Mercurial |
|---------|-----|-----|-----------|
| Type | Distributed | Centralized | Distributed |
| Speed | Very Fast | Slower | Fast |
| Branching | Excellent | Limited | Good |
| Learning Curve | Steep | Moderate | Moderate |

#### 1.3 Installing Git

**On Windows:**
```bash
# Download from git-scm.com
# Run installer with default settings
# Verify installation
git --version
```

**On macOS:**
```bash
# Using Homebrew
brew install git

# Or download from git-scm.com
# Verify installation
git --version
```

**On Linux (Ubuntu/Debian):**
```bash
# Update package list
sudo apt update

# Install Git
sudo apt install git

# Verify installation
git --version
```

#### 1.4 Initial Git Configuration

**Global Configuration:**
```bash
# Set your name
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your.email@example.com"

# Set default editor
git config --global core.editor "code --wait"

# Set default branch name
git config --global init.defaultBranch main

# View all configurations
git config --list

# View specific configuration
git config user.name
```

### Module 2: Git Basics
**Duration: 3-4 hours**

#### 2.1 Repository Initialization

**Creating a Repository:**
```bash
# Initialize new repository
git init

# Initialize with specific branch name
git init --initial-branch=main

# Clone existing repository
git clone https://github.com/username/repository.git

# Clone to specific directory
git clone https://github.com/username/repository.git my-project
```

#### 2.2 The Three States of Git

**Git File States:**
1. **Modified**: File has been changed but not committed
2. **Staged**: Modified file marked to go into next commit
3. **Committed**: Data is safely stored in local database

**Git Areas:**
- **Working Directory**: Your project files
- **Staging Area**: Prepared changes for next commit
- **Git Directory**: Metadata and object database

#### 2.3 Basic Git Workflow

**Tracking Files:**
```bash
# Check repository status
git status

# Add file to staging area
git add filename.txt

# Add all files
git add .

# Add all files with specific extension
git add *.js

# Remove file from staging
git reset filename.txt

# Commit changes
git commit -m "Add new feature"

# Commit with detailed message
git commit -m "Add user authentication

- Implement login functionality
- Add password validation
- Create user session management"
```

#### 2.4 Viewing History

**Git Log Commands:**
```bash
# View commit history
git log

# Compact log format
git log --oneline

# Graphical log
git log --graph --oneline --all

# Show last n commits
git log -5

# Show commits by author
git log --author="John Doe"

# Show commits in date range
git log --since="2023-01-01" --until="2023-12-31"

# Show file changes
git log --stat

# Show detailed changes
git log -p
```

#### 2.5 Undoing Changes

**Different Undo Scenarios:**
```bash
# Undo changes in working directory
git checkout -- filename.txt

# Unstage file (keep changes)
git reset HEAD filename.txt

# Amend last commit
git commit --amend -m "New commit message"

# Reset to previous commit (keep changes)
git reset --soft HEAD~1

# Reset to previous commit (discard changes)
git reset --hard HEAD~1

# Revert commit (create new commit)
git revert <commit-hash>
```

### Module 3: Branching and Merging
**Duration: 4-5 hours**

#### 3.1 Understanding Branches

Branches allow you to diverge from the main line of development and work on features independently.

**Branch Concepts:**
- **HEAD**: Pointer to current branch
- **Master/Main**: Default branch
- **Feature Branch**: Branch for specific feature
- **Hotfix Branch**: Branch for urgent fixes

#### 3.2 Branch Operations

**Creating and Switching Branches:**
```bash
# List branches
git branch

# List all branches (including remote)
git branch -a

# Create new branch
git branch feature-login

# Switch to branch
git checkout feature-login

# Create and switch in one command
git checkout -b feature-login

# Switch using git switch (Git 2.23+)
git switch feature-login

# Create and switch using git switch
git switch -c feature-login

# Rename branch
git branch -m old-name new-name

# Delete branch
git branch -d feature-login

# Force delete branch
git branch -D feature-login
```

#### 3.3 Merging Branches

**Merge Types:**
1. **Fast-forward**: Linear history
2. **Three-way merge**: Creates merge commit
3. **Squash merge**: Combines all commits into one

**Merge Commands:**
```bash
# Switch to target branch
git checkout main

# Merge feature branch
git merge feature-login

# No fast-forward merge
git merge --no-ff feature-login

# Squash merge
git merge --squash feature-login

# Abort merge
git merge --abort
```

#### 3.4 Merge Conflicts

**Resolving Conflicts:**
```bash
# When conflict occurs, Git shows:
# <<<<<<< HEAD
# Current branch content
# =======
# Incoming branch content
# >>>>>>> feature-branch

# Edit file to resolve conflict
# Remove conflict markers
# Add resolved file
git add conflicted-file.txt

# Complete merge
git commit
```

**Conflict Resolution Tools:**
```bash
# Use merge tool
git mergetool

# Configure merge tool
git config --global merge.tool vimdiff
```

### Module 4: Remote Repositories
**Duration: 3-4 hours**

#### 4.1 Working with Remotes

**Remote Operations:**
```bash
# Add remote repository
git remote add origin https://github.com/username/repository.git

# List remotes
git remote -v

# Show remote details
git remote show origin

# Rename remote
git remote rename origin upstream

# Remove remote
git remote remove origin

# Change remote URL
git remote set-url origin https://github.com/username/new-repository.git
```

#### 4.2 Pushing and Pulling

**Synchronizing Changes:**
```bash
# Push to remote
git push origin main

# Push new branch
git push -u origin feature-branch

# Push all branches
git push --all

# Force push (use carefully!)
git push --force

# Fetch from remote
git fetch origin

# Pull from remote (fetch + merge)
git pull origin main

# Pull with rebase
git pull --rebase origin main
```

#### 4.3 Tracking Branches

**Branch Tracking:**
```bash
# Set upstream branch
git branch --set-upstream-to=origin/main main

# Push and set upstream
git push -u origin feature-branch

# Check tracking information
git branch -vv

# Delete remote branch
git push origin --delete feature-branch
```

### Module 5: GitHub Essentials
**Duration: 4-5 hours**

#### 5.1 GitHub Account Setup

**Getting Started:**
1. Create GitHub account at github.com
2. Verify email address
3. Set up profile
4. Generate SSH keys (optional but recommended)

**SSH Key Setup:**
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Add to SSH agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Copy public key to clipboard
cat ~/.ssh/id_ed25519.pub

# Add to GitHub account in Settings > SSH Keys
```

#### 5.2 Repository Management

**Creating Repositories:**
```bash
# Create repository on GitHub
# Clone to local machine
git clone git@github.com:username/repository.git

# Or add remote to existing repository
git remote add origin git@github.com:username/repository.git
git push -u origin main
```

**Repository Settings:**
- Repository visibility (public/private)
- Collaborator management
- Branch protection rules
- Webhooks and integrations

#### 5.3 Issues and Project Management

**GitHub Issues:**
- Bug reports
- Feature requests
- Task tracking
- Labels and milestones
- Issue templates

**Project Boards:**
- Kanban-style boards
- Automated workflows
- Progress tracking
- Team coordination

#### 5.4 Pull Requests

**Pull Request Workflow:**
```bash
# Create feature branch
git checkout -b feature-new-functionality

# Make changes and commit
git add .
git commit -m "Add new functionality"

# Push branch
git push -u origin feature-new-functionality

# Create pull request on GitHub
# Review and merge
```

**Pull Request Best Practices:**
- Clear title and description
- Link related issues
- Request specific reviewers
- Include tests
- Update documentation

### Module 6: Advanced Git Techniques
**Duration: 3-4 hours**

#### 6.1 Git Rebase

**Interactive Rebase:**
```bash
# Rebase last 3 commits
git rebase -i HEAD~3

# Rebase onto another branch
git rebase main

# Continue rebase after conflict
git rebase --continue

# Abort rebase
git rebase --abort
```

**Rebase Options:**
- `pick`: Use commit as-is
- `reword`: Change commit message
- `edit`: Stop to amend commit
- `squash`: Combine with previous commit
- `drop`: Remove commit

#### 6.2 Git Stash

**Stashing Changes:**
```bash
# Stash current changes
git stash

# Stash with message
git stash save "Work in progress on feature"

# List stashes
git stash list

# Apply latest stash
git stash apply

# Apply specific stash
git stash apply stash@{1}

# Pop stash (apply and remove)
git stash pop

# Drop stash
git stash drop stash@{1}

# Clear all stashes
git stash clear
```

#### 6.3 Git Tags

**Tagging Releases:**
```bash
# Create lightweight tag
git tag v1.0.0

# Create annotated tag
git tag -a v1.0.0 -m "Release version 1.0.0"

# Tag specific commit
git tag -a v1.0.0 <commit-hash>

# List tags
git tag

# Show tag information
git show v1.0.0

# Push tags
git push origin --tags

# Delete tag
git tag -d v1.0.0
git push origin --delete v1.0.0
```

#### 6.4 Git Hooks

**Client-side Hooks:**
- `pre-commit`: Before commit is created
- `prepare-commit-msg`: Before commit message editor
- `commit-msg`: After commit message is entered
- `post-commit`: After commit is completed

**Example pre-commit hook:**
```bash
#!/bin/sh
# .git/hooks/pre-commit

# Run tests before commit
npm test
if [ $? -ne 0 ]; then
    echo "Tests failed. Commit aborted."
    exit 1
fi
```

### Module 7: Git Workflows
**Duration: 2-3 hours**

#### 7.1 Centralized Workflow

**Simple Team Workflow:**
```bash
# Everyone works on main branch
git clone <repository>
# Make changes
git add .
git commit -m "Update feature"
git pull origin main
git push origin main
```

#### 7.2 Feature Branch Workflow

**Isolated Feature Development:**
```bash
# Create feature branch
git checkout -b feature-user-auth

# Develop feature
git add .
git commit -m "Implement user authentication"

# Push feature branch
git push -u origin feature-user-auth

# Create pull request
# After approval, merge to main
```

#### 7.3 Gitflow Workflow

**Structured Release Management:**

**Branch Types:**
- `main`: Production-ready code
- `develop`: Integration branch
- `feature/*`: Feature development
- `release/*`: Release preparation
- `hotfix/*`: Emergency fixes

```bash
# Initialize gitflow
git flow init

# Start feature
git flow feature start new-feature

# Finish feature
git flow feature finish new-feature

# Start release
git flow release start 1.0.0

# Finish release
git flow release finish 1.0.0
```

#### 7.4 GitHub Flow

**Simplified GitHub Workflow:**
1. Create branch from main
2. Add commits
3. Open pull request
4. Discuss and review
5. Deploy for testing
6. Merge to main

### Module 8: Collaboration Best Practices
**Duration: 2-3 hours**

#### 8.1 Commit Message Guidelines

**Conventional Commits:**
```bash
# Format: <type>(<scope>): <subject>

# Examples:
git commit -m "feat(auth): add login functionality"
git commit -m "fix(ui): resolve button alignment issue"
git commit -m "docs(readme): update installation instructions"
git commit -m "refactor(utils): simplify date formatting"
```

**Commit Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting changes
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance tasks

#### 8.2 Code Review Guidelines

**Review Checklist:**
- [ ] Code follows project standards
- [ ] Tests are included and passing
- [ ] Documentation is updated
- [ ] No security vulnerabilities
- [ ] Performance considerations
- [ ] Error handling is adequate

#### 8.3 Branch Protection Rules

**GitHub Branch Protection:**
- Require pull request reviews
- Require status checks
- Require up-to-date branches
- Include administrators
- Restrict pushes
- Require signed commits

### Module 9: Git Tools and Integration
**Duration: 2-3 hours**

#### 9.1 Git GUI Tools

**Popular Git GUIs:**
- **GitHub Desktop**: Simple, user-friendly
- **GitKraken**: Feature-rich, cross-platform
- **Sourcetree**: Free, by Atlassian
- **Tower**: Professional, macOS/Windows
- **VS Code**: Built-in Git integration

#### 9.2 Git Aliases

**Useful Aliases:**
```bash
# Set up common aliases
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'

# Use aliases
git st
git co main
git ci -m "Update feature"
```

#### 9.3 Git with IDEs

**VS Code Git Integration:**
- Source control panel
- Inline diff viewing
- Branch switching
- Commit and push
- Merge conflict resolution

**JetBrains IDEs:**
- VCS menu
- Version control tool window
- Local history
- Shelf (similar to stash)
- Built-in merge tool

### Module 10: Advanced GitHub Features
**Duration: 3-4 hours**

#### 10.1 GitHub Actions

**CI/CD with GitHub Actions:**
```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm test
      
    - name: Build
      run: npm run build
```

#### 10.2 GitHub Pages

**Static Site Hosting:**
```bash
# Enable GitHub Pages in repository settings
# Choose source (branch or GitHub Actions)
# Access at https://username.github.io/repository
```

#### 10.3 GitHub API

**Using GitHub API:**
```bash
# Get repository information
curl -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/repos/username/repository

# Create issue
curl -X POST \
  -H "Authorization: token YOUR_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/repos/username/repository/issues \
  -d '{"title":"Bug report","body":"Description of the bug"}'
```

### 🎯 Practical Projects

#### Project 1: Personal Portfolio Repository
Create and manage a personal portfolio using Git and GitHub.

**Requirements:**
- Initialize Git repository
- Create feature branches
- Use proper commit messages
- Set up GitHub Pages
- Add README and documentation

#### Project 2: Collaborative Project
Work on a team project using Git workflows.

**Requirements:**
- Fork repository
- Create feature branches
- Submit pull requests
- Review code
- Handle merge conflicts

#### Project 3: Open Source Contribution
Contribute to an open-source project.

**Requirements:**
- Find suitable project
- Understand contribution guidelines
- Create meaningful contribution
- Follow project workflow
- Engage with maintainers

### 🔧 Troubleshooting Guide

#### Common Issues and Solutions

**Merge Conflicts:**
```bash
# When you see conflict markers
# Edit files to resolve conflicts
# Remove conflict markers
git add resolved-file.txt
git commit
```

**Detached HEAD:**
```bash
# Create branch from detached HEAD
git checkout -b temp-branch

# Or return to main branch
git checkout main
```

**Accidentally Committed to Wrong Branch:**
```bash
# Move commit to correct branch
git log --oneline  # Find commit hash
git checkout correct-branch
git cherry-pick <commit-hash>
git checkout wrong-branch
git reset --hard HEAD~1
```

**Large File Issues:**
```bash
# Use Git LFS for large files
git lfs install
git lfs track "*.psd"
git add .gitattributes
git add large-file.psd
git commit -m "Add large file with LFS"
```

### 📖 Additional Resources

#### Documentation
- [Official Git Documentation](https://git-scm.com/doc)
- [GitHub Documentation](https://docs.github.com/)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)

#### Books
- "Pro Git" by Scott Chacon and Ben Straub
- "Git Pocket Guide" by Richard E. Silverman
- "Learn Version Control with Git" by Tobias Günther

#### Online Resources
- [Learn Git Branching](https://learngitbranching.js.org/)
- [GitHub Learning Lab](https://lab.github.com/)
- [Git Immersion](http://gitimmersion.com/)

### ✅ Course Completion Checklist

- [ ] Install and configure Git
- [ ] Create first repository
- [ ] Master basic Git commands
- [ ] Understand branching and merging
- [ ] Work with remote repositories
- [ ] Create GitHub account and repositories
- [ ] Submit pull requests
- [ ] Resolve merge conflicts
- [ ] Use advanced Git features
- [ ] Complete all practical projects

**Congratulations!** 🎉 You've mastered Git and GitHub! You now have the skills to manage code versions, collaborate effectively, and contribute to projects worldwide.

### 🚀 Next Steps

- Explore advanced Git workflows
- Learn Git internals and plumbing commands
- Study continuous integration/deployment
- Contribute to open-source projects
- Mentor others in version control
- Explore Git hosting alternatives (GitLab, Bitbucket)
