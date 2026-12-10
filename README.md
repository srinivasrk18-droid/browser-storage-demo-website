How to run the project

Important: Run this project using a local development server, not by directly opening index.html using the file:// protocol. Service workers and the Cache API require a secure context, such as localhost.

For example, using VS Code:

    Open the browser-storage-demo folder.

    Install the Live Server extension.

    Right-click index.html.

    Select Open with Live Server.

    Open the browser's Developer Tools.

Alternatively, run:
bash

npx http-server . -p 8080

Then visit:
text

http://localhost:8080

How to verify the results in Chrome DevTools

Press F12 and open the Application tab.

Important distinction: Browser HTTP cache and Cache API are related but different. HTTP cache is generally controlled by HTTP caching headers such as Cache-Control, while Cache API is explicitly managed through JavaScript. This project demonstrates Cache API and service-worker caching.

Also, never store passwords, authentication secrets, or sensitive personal information in Local Storage or Session Storage.