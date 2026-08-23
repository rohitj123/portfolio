# Portfolio deployment

The contact form uses Gmail SMTP through the Express service.

## Render configuration

Deploy this repository as a Blueprint using `render.yaml`. In the `portfolio-api`
service's Environment settings, set the following secrets:

- `EMAIL_USER`: the Gmail address that sends the messages
- `EMAIL_PASS`: a 16-character Google App Password for that address (requires
  Google 2-Step Verification)
- `RECEIVER_EMAIL`: optional inbox that receives messages; defaults to
  `EMAIL_USER`

The form now sends every message **from** `EMAIL_USER` and puts the visitor's
email in `Reply-To`. This is required by Gmail SMTP and lets you reply directly
to the visitor.

After saving the variables, manually redeploy `portfolio-api`. If it still
fails, use the service log entry beginning with `Email delivery failed:` to
identify an invalid or revoked App Password.
