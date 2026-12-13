# Linux Networking Academy

A beginner-friendly interactive course website dedicated to Linux basic networking.

## Lessons

1. Networking fundamentals
2. Network interfaces
3. IP configuration
4. Connectivity testing
5. DNS basics
6. Routing and gateways
7. Monitoring and ports
8. Troubleshooting

## Features

- Eight structured learning modules
- Interactive simulated terminal (sample outputs only; it does not execute shell commands)
- Searchable lessons and command reference
- Module completion progress saved in browser local storage
- Knowledge quiz
- Dark and light themes
- Responsive layout for desktop and mobile

## Run locally

No build tools or dependencies are required. Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository, such as `linux-networking-academy`.
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for the deployment. GitHub will show the public Pages URL in the Pages settings.

## Notes

- The terminal lab is a safe, fixed-output simulator. It does not run commands on the visitor's computer.
- Linux command availability and output can vary by distribution.
- Some commands such as `dig`, `traceroute`, `tracepath`, and `tcpdump` may require installation.
- Use network inspection and packet capture only on systems and networks you are authorized to manage.
