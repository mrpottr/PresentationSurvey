# PresentationSurvey - Collaboration Guide

## Repository Structure

This repository uses a multi-branch workflow for collaboration between developers.

- **`master`** - Main branch (production-ready code)
- **`minindu`** - Development branch for minindu
- **`patalie`** - Development branch for patalie

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/mrpottr/PresentationSurvey.git
cd PresentationSurvey
```

## Collaboration Workflow

### For Patalie

1. **Switch to your branch:**
   ```bash
   git checkout patalie
   ```

2. **Make your changes, then commit:**
   ```bash
   git add .
   git commit -m "Your commit message here"
   ```

3. **Push changes to remote:**
   ```bash
   git push origin patalie
   ```

### For Minindu

1. **Switch to your branch:**
   ```bash
   git checkout minindu
   ```

2. **Make your changes, then commit:**
   ```bash
   git add .
   git commit -m "Your commit message here"
   ```

3. **Push changes to remote:**
   ```bash
   git push origin minindu
   ```

## Syncing with Each Other

### To get the latest changes from the other developer:

```bash
git fetch origin
```

Then check out their branch and pull:
```bash
git checkout patalie  # or minindu
git pull origin patalie  # or minindu
```

## Merging to Master

When work is ready to be integrated:

1. **Switch to master and pull latest:**
   ```bash
   git checkout master
   git pull origin master
   ```

2. **Merge the feature branch:**
   ```bash
   git merge minindu    # or patalie
   ```

3. **Push master to remote:**
   ```bash
   git push origin master
   ```

## Useful Commands

| Command | Description |
|---------|-------------|
| `git branch -a` | List all branches (local and remote) |
| `git status` | Check current branch and changes |
| `git log --oneline` | View commit history |
| `git diff` | See unstaged changes |

## Branch Management

- Always work on your own branch (`minindu` or `patalie`)
- Never commit directly to `master`
- Pull changes frequently to avoid conflicts
- Create pull requests on GitHub for code review before merging
