# FilmWork 4.7.5 — isolated preview

This branch adds only hosting configuration and this note to the verified application revision `3a049516e27d1ff04ec2dbc778c96f3c4433e591`. The production branch and PR #1079 are untouched.

Use a dedicated Vercel project with this branch as the intended test source, not the existing production project. Keep deployment protection enabled when available. No production custom domains or credentials are needed. The build uses the existing `npm run build:ui` command and stages its output under `/HG_Film_Producer/`, preserving the exact Vite public base used in GitHub CI. The root redirects to the application. The noindex header is not access control.

After a deployment, verify the actual URL, revision, HTTP responses for HTML and generated assets, and the four-language iPad workflow. Use a distinct host origin to isolate local storage. This configuration is not a confirmed deployment and is not part of the original green CI revision.
