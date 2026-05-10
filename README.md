# ticketing-system

## Description:

A modern web-based ticketing system designed to streamline support requests, incident tracking, and team collaboration within an organization. The platform allows users to create, manage, assign, and monitor tickets in real time through an intuitive and responsive interface.

The system is built to improve workflow efficiency by centralizing issue reporting, communication, and resolution tracking in one secure platform. Users can submit tickets for technical support, service requests, maintenance issues, or operational tasks, while administrators and support teams can prioritize, assign, and resolve tickets based on urgency and category.

## Technology used:

| <img src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/html.png" width="70"> | <img src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/css.png" width="70"> | <img src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/javascript.png" width="70"> | <img src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/typescript.png" width="70"> | <img src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/angular.png" width="70"> | <img src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/firebase.png" width="70"> |
| :-------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------: |
|                                                            HTML                                                             |                                                            CSS                                                             |                                                            JavaScript                                                             |                                                            TypeScript                                                             |                                                            Angular                                                             |                                                            Firebase                                                             |

## How to run project:

### Clone project local directory:

```
git clone https://github.com/Gs5570/ticketing-system.git
```

### Install dependencies:

In the root directory run:

```
npm install
```

> [!Important]
> You may encounter an issue when connecting Firebase with Angular if the AngularFire dependency is set to <span style="color:red">"@angular/fire": "0.0.0"</span> in the package.json file.
>
> After running `ng add @angular/fire` to install AngularFire, verify that the dependency was added correctly in the package.json file.
>
> This error occurs because peer dependency conflicts are treated as errors in npm v7+, whereas in npm v6 they were shown as warnings
>
> To address that first run:

        npm config set legacy-peer-deps true

> and then run:

        npm install @angular/fire@21.0.0-rc.0 firebase@latest

Then verify your package.json shows a real version:

```
"@angular/fire": "^21.0.0-rc.0",  // ✅ no longer 0.0.0
"firebase": "^12.x.x"
```

After installing, delete your `node_modules` and reinstall everything cleanly:

```
rm -rf node_modules
npm install
```

### Configure environment variables:

Before running the project, make sure to configure your environment variables with your Firebase project settings. Otherwise, you may encounter errors.

Run the command above in the <span style="color:yellow">src/</span> folder. It will create the environment files needed.

configure the <span style="color:yellow">`environment.development.ts`</span>

```
ng generate environments
```

> [!CAUTION]
> Verify that the `app.config.ts` file is configured properly && the environment variables are imported correctly

### run project:

To start a local development server, run:

```
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.
