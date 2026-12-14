# Jason Morgan’s personal site

Source code for [jasonmorgan.dev](https://jasonmorgan.dev), built with React and Create React App.

## Getting Started

To run the site locally:

1. **Clone the repository:**

    ```bash
    git clone https://github.com/okrayum/React-Portfolio-Repo.git
    ```

2. **Navigate to the project's root folder:**

    ```bash
    cd React-Portfolio-Repo
    ```

3. **Install dependencies:**

    ```bash
    npm install
    ```

4. **Run the app in development mode:**

    ```bash
    npm start
    ```

   Open [http://localhost:3000](http://localhost:3000) to view it in your browser. The page will reload when you make changes.

## Contact

[Contact Jason](https://jasonmorgan.dev)

## Learn More

To learn more about React and Create React App, check out the following documentation:

- [Create React App Documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [React Documentation](https://reactjs.org/)

## Deployment

### Contact form CAPTCHA rollout

The form supports Google reCAPTCHA **v2 Checkbox**, the version supported by EmailJS.
Set `REACT_APP_RECAPTCHA_SITE_KEY` to the public site key at build time to display
the widget. With no site key, the current form behavior is preserved; CAPTCHA is
not active. Never store the reCAPTCHA secret in a React environment variable or
in the repository. Enter it only in the EmailJS template's Settings.

Register the production hostname `jasonmorgan.dev`, plus `www.jasonmorgan.dev`
if served there. Use a separate development key for local testing and include the
exact development hostnames required by Google. Google hostname registration is
different from EmailJS's optional origin allowlist, which includes scheme and port.

Do not enable CAPTCHA on the shared `contact_form` template while the live site
still lacks the widget: it would reject live visitors. For pre-publication testing,
clone the template into a separate CAPTCHA-protected template and configure only
the local preview to use that template. Enable CAPTCHA on the production template
only in a coordinated release after the corresponding site build is ready.

Verify completion, expiry, load errors, and retry behavior locally. A real challenge
must be completed by a person, and end-to-end delivery must be checked in the inbox.
Unit tests mock the widget and delivery; they do not prove provider enforcement.

MFA enrollment is done by the account owner in EmailJS Personal Settings > Security.
The optional EmailJS origin allowlist requires a paid plan. Keep Client-side API
mode for this static site; never put a private EmailJS key in the frontend.

On pushes to `main`, [GitHub Actions](.github/workflows/deploy.yml) builds the site and publishes it to GitHub Pages from the `gh-pages` branch.

## Troubleshooting

If you encounter issues, you can refer to the [troubleshooting guide](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify).

Happy coding!
