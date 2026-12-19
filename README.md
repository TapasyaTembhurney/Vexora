VEXORA - UPDATED STARTER DASHBOARD

Files:
- src/App.jsx       React dashboard logic and page structure
- src/App.css       Dashboard layout and component styling
- src/index.css     Global styles
- src/main.jsx      React entry point

How to use:
1. Open your project folder: D:\Vexora\frontend
2. Replace the matching files inside its src folder with these files.
3. Make sure index.html contains: <div id="root"></div>
4. Run these commands in PowerShell:

   cd D:\Vexora\frontend
   npm install
   npm run dev

Features included:
- Responsive sidebar navigation
- Dashboard and My Projects views
- Create project modal
- Search projects by name
- Delete projects with confirmation
- Save project list in browser localStorage

Important:
- This is the dashboard starter. Other sections are navigation placeholders and will be built in later steps.
- Project data is currently saved in this browser only. MongoDB/backend connection will be added in a later phase.
- The code uses plain React and CSS. It does not require Ant Design or icon packages.