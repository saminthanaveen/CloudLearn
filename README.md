# CloudLearn – Cloud Computing Learning Portal

## Project Description
**CloudLearn** is a modern, responsive static website built to demonstrate cloud computing fundamentals, core Amazon Web Services (AWS) concepts, and knowledge gained during a cloud computing internship. It works completely offline in your web browser without needing any backend server or database.

## Technologies Used
- **HTML5** – Semantic multi-page structure
- **CSS3** – Navy blue, white, and light blue theme, responsive Grid/Flexbox layouts, animations, and Dark/Light mode variables
- **Vanilla JavaScript (ES6)** – Dark/Light theme toggle with `localStorage`, mobile navigation menu, live AWS service search and category filters, interactive "Learn More" modal, back-to-top button, and contact form validation
- **SVG Graphics** – Custom offline-ready logo and cloud architecture diagrams

## Folder Structure
```text
CloudLearn/
├── index.html          # Home page (hero, intro, benefits, featured AWS services)
├── about.html          # Cloud computing overview, deployment & service models
├── services.html       # Interactive AWS service cards, search, filters & modal
├── resources.html      # 6 structured cloud computing study modules
├── internship.html     # Editable internship learning journey & progress tracker
├── contact.html        # Contact form with frontend validation
├── README.md           # Project documentation
├── css/
│   └── style.css       # Shared stylesheet for all pages
├── js/
│   └── script.js       # Shared interactive JavaScript
└── assets/
    ├── icons/
    │   └── cloudlearn-logo.svg
    └── images/
        ├── hero-cloud.svg
        └── cloud-models.svg
```

## How to Open the Website
1. Open the **CloudLearn** folder on your **Desktop**.
2. Double-click **`index.html`** (or right-click **`index.html`** → **Open with** → **Google Chrome**).
3. No installation, terminal commands, or internet connection is required.

## How to Navigate Between Pages
Use the top navigation bar (or the hamburger menu on mobile screens) to switch between:
- **Home** (`index.html`)
- **About Cloud** (`about.html`)
- **AWS Services** (`services.html`) – try the search bar, category pills, and **Learn More** buttons
- **Resources** (`resources.html`)
- **Internship** (`internship.html`)
- **Contact** (`contact.html`)

Click the **Moon / Sun** icon in the top-right corner of the navbar to toggle between **Light Mode** and **Dark Mode**.

## How to Edit Website Content
1. Right-click any `.html` file (for example, `internship.html`) and choose **Open with → Notepad** (or VS Code).
2. Look for the clearly labelled `<!-- EDITABLE SECTION -->` comments and `[Sample]` text in `internship.html`.
3. Replace the sample text with your own internship details, save the file (`Ctrl + S`), and refresh Google Chrome (`F5`).

## How to Compress the Project Folder into a ZIP File (Windows)
1. Go to your **Desktop** and locate the **`CloudLearn`** folder.
2. Right-click the **`CloudLearn`** folder.
3. Click **Compress to → ZIP file** (Windows 11) or **Send to → Compressed (zipped) folder** (Windows 10).
4. A file named **`CloudLearn.zip`** will appear on your Desktop, ready to attach and email to your Gmail account.

## Publish the Website on GitHub Pages
1. Sign in to GitHub and create a new **public** repository named `cloudlearn` (or another name you prefer).
2. In the repository page, choose **Add file → Upload files**.
3. Upload the contents of this `CloudLearn` folder, keeping the `css`, `js`, and `assets` folders in their original locations.
4. Select **Commit changes**.
5. Open the repository's **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then click **Save**.
8. Wait for GitHub Pages to publish. The website address will appear in the Pages section and usually looks like `https://YOUR-USERNAME.github.io/cloudlearn/`.

Important: Keep `index.html` in the repository root. The contact form is a front-end demo; it validates the fields but does not send email or store messages. The Google Fonts import in the stylesheet needs an internet connection; system fonts are used as a fallback.
