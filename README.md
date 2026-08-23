# Portfolio deployment

The contact form uses the Resend HTTPS email API through the Express service.
This works on Render's free plan, which blocks outbound SMTP ports.

## Render configuration

Deploy this repository as a Blueprint using `render.yaml`. In Resend, add and
verify a domain, then create an API key. In the `portfolio-api` service's
Environment settings, set the following secrets:

- `RESEND_API_KEY`: API key beginning with `re_`
- `EMAIL_FROM`: a sender using your Resend-verified domain, such as
  `Portfolio <contact@yourdomain.com>`
- `RECEIVER_EMAIL`: optional inbox that receives messages; defaults to
  `EMAIL_FROM`

The visitor email is set as `Reply-To`, so you can reply directly from your
inbox. A verified Resend domain is required to send messages to other people.

After saving the variables, manually redeploy `portfolio-api`. If it still
fails, use the service log entry beginning with `Resend rejected email:` to
identify a domain or API-key issue.
