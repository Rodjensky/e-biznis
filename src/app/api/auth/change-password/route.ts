import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PUT(request: Request) {
  try {
    const { email, currentPassword, newPassword } = await request.json();
    const cleanEmail = typeof email === 'string' ? email.toLowerCase().trim() : '';

    if (!cleanEmail || typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
      return NextResponse.json({ error: 'Email et mots de passe requis.' }, { status: 400 });
    }
    if (newPassword.length < 4) {
      return NextResponse.json({ error: 'Le nouveau mot de passe doit contenir au moins 4 caractères.' }, { status: 400 });
    }

    const user = await prisma.userAccount.findUnique({ where: { email: cleanEmail } });
    if (!user) {
      return NextResponse.json({ error: 'Aucun compte utilisateur trouvé pour cette adresse.' }, { status: 404 });
    }
    if (user.password !== currentPassword) {
      return NextResponse.json({ error: 'Mot de passe actuel incorrect.' }, { status: 401 });
    }

    await prisma.userAccount.update({
      where: { email: cleanEmail },
      data: { password: newPassword },
    });

    return NextResponse.json({ success: true, message: 'Mot de passe modifié.' });
  } catch (error) {
    console.error('Password change error:', error);
    return NextResponse.json({ error: 'Erreur lors du changement de mot de passe.' }, { status: 500 });
  }
}
