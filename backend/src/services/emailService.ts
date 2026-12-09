import nodemailer from 'nodemailer';

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // port 587 = STARTTLS
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export async function envoyerLienReinitialisation(a: string, lien: string) {
  return await transport.sendMail({
    from: process.env.SMTP_FROM,
    to: a,
    subject: 'Réinitialisation de votre mot de passe Vorona',
    html: `
      <p>Bonjour,</p>
      <p>Vous avez demandé à réinitialiser votre mot de passe.</p>
      <p><a href="${lien}">Choisir un nouveau mot de passe</a></p>
    `,
  });
}

