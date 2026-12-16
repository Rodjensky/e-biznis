import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nom, prenom, email, role, message } = body;

    if (!nom || !prenom || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Champs obligatoires manquants.' },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER || 'pitonrodjy@gmail.com';
    const gmailPass = (process.env.GMAIL_APP_PASSWORD || 'dmmyssixbwpsojpk').replace(/\s+/g, '');

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const mailOptions = {
      from: `"e-biznis Plateforme" <${gmailUser}>`,
      to: 'pitonrodjy@gmail.com',
      replyTo: email,
      subject: `[e-biznis] Nouveau message de ${prenom} ${nom}${role ? ` (${role})` : ''}`,
      text: `Nouveau message reçu depuis e-biznis :\n\nNom: ${nom}\nPrénom: ${prenom}\nEmail: ${email}\nRôle dans l'entreprise: ${role || 'Non précisé'}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
          <div style="background-color: #00209F; padding: 16px; border-radius: 8px; text-align: center; margin-bottom: 20px;">
            <h2 style="color: #ffffff; margin: 0; font-size: 20px;">Nouveau message e-biznis</h2>
          </div>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #475569; width: 35%;">Nom complet :</td>
              <td style="padding: 8px; color: #0f172a;">${prenom} ${nom}</td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 8px; font-weight: bold; color: #475569;">Email expéditeur :</td>
              <td style="padding: 8px; color: #00209F;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #475569;">Rôle dans l'entreprise :</td>
              <td style="padding: 8px; color: #0f172a;">${role || 'Non spécifié'}</td>
            </tr>
          </table>

          <div style="background-color: #f8fafc; padding: 16px; border-left: 4px solid #D21034; border-radius: 4px; margin-bottom: 20px;">
            <h4 style="margin: 0 0 8px 0; color: #0f172a; font-size: 14px;">Message :</h4>
            <p style="margin: 0; color: #334155; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>

          <div style="text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 12px;">
            Cet email a été envoyé depuis le formulaire de contact du site e-biznis (pitonrodjy@gmail.com).
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'Message envoyé avec succès !' });
  } catch (error: any) {
    console.error('Erreur envoi email:', error);
    return NextResponse.json(
      { success: false, error: error.message || "Erreur lors de l'envoi du message." },
      { status: 500 }
    );
  }
}
