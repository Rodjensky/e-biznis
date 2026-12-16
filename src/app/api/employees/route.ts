import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    const employees = await prisma.employee.findMany({
      where: businessId ? { businessId } : undefined,
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json(employees);
  } catch (error) {
    console.error('Error fetching employees:', error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const businessId = data.businessId || 'biz_01';
    const id = data.id || `emp_${Date.now()}`;
    const email = typeof data.email === 'string' ? data.email.toLowerCase().trim() : '';

    if (!data.name || !email || typeof data.password !== 'string' || data.password.length < 4) {
      return NextResponse.json({ error: 'Nom, email et mot de passe (4 caractères minimum) sont requis.' }, { status: 400 });
    }

    const existingAccount = await prisma.userAccount.findUnique({ where: { email } });
    if (existingAccount) {
      return NextResponse.json({ error: 'Un compte existe déjà avec cette adresse email.' }, { status: 409 });
    }

    const employee = await prisma.$transaction(async (transaction) => {
      await transaction.userAccount.create({
        data: {
          email,
          password: data.password,
          name: data.name,
          businessId,
          role: data.role || 'cashier',
        },
      });
      return transaction.employee.create({
        data: {
          id,
          businessId,
          name: data.name,
          email,
          phone: data.phone || '',
          role: data.role || 'cashier',
          assignedLocationId: data.assignedLocationId || null,
          status: data.status || 'active',
          lastActive: 'Jamais connecté',
          avatar: data.avatar || null,
        },
      });
    });

    return NextResponse.json(employee, { status: 201 });
  } catch (error) {
    console.error('Error creating employee:', error);
    return NextResponse.json({ error: 'Failed to create employee' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    if (!data.id) {
      return NextResponse.json({ error: 'ID employé requis.' }, { status: 400 });
    }
    if (data.password !== undefined && data.password !== '' && (typeof data.password !== 'string' || data.password.length < 4)) {
      return NextResponse.json({ error: 'Le mot de passe doit contenir au moins 4 caractères.' }, { status: 400 });
    }

    const currentEmployee = await prisma.employee.findUnique({ where: { id: data.id } });
    if (!currentEmployee) return NextResponse.json({ error: 'Collaborateur introuvable.' }, { status: 404 });
    if (data.businessId && currentEmployee.businessId !== data.businessId) return NextResponse.json({ error: 'Collaborateur introuvable.' }, { status: 404 });
    if (currentEmployee.role === 'owner') return NextResponse.json({ error: 'Le compte propriétaire ne peut pas être modifié ici.' }, { status: 403 });

    const nextEmail = typeof data.email === 'string' ? data.email.toLowerCase().trim() : currentEmployee.email;
    if (nextEmail !== currentEmployee.email.toLowerCase().trim()) {
      const existingAccount = await prisma.userAccount.findUnique({ where: { email: nextEmail } });
      if (existingAccount) return NextResponse.json({ error: 'Un compte existe déjà avec cette adresse email.' }, { status: 409 });
    }

    const updated = await prisma.$transaction(async (transaction) => {
      const employee = await transaction.employee.update({
        where: { id: data.id },
        data: {
          name: data.name,
          email: nextEmail,
          phone: data.phone,
          role: data.role,
          assignedLocationId: data.assignedLocationId,
          status: data.status,
          lastActive: data.lastActive,
        },
      });
      const accountUpdate: { name?: string; email?: string; role?: string; password?: string } = {};
      if (data.name !== undefined) accountUpdate.name = data.name;
      if (nextEmail !== currentEmployee.email.toLowerCase().trim()) accountUpdate.email = nextEmail;
      if (data.role !== undefined) accountUpdate.role = data.role;
      if (typeof data.password === 'string' && data.password.length > 0) accountUpdate.password = data.password;
      if (Object.keys(accountUpdate).length > 0) {
        await transaction.userAccount.updateMany({
          where: { email: currentEmployee.email.toLowerCase().trim(), businessId: currentEmployee.businessId },
          data: accountUpdate,
        });
      }
      return employee;
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating employee:', error);
    return NextResponse.json({ error: 'Failed to update employee' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id, businessId } = await request.json();
    if (!id || !businessId) return NextResponse.json({ error: 'Identifiant et entreprise requis.' }, { status: 400 });

    const employee = await prisma.employee.findFirst({ where: { id, businessId } });
    if (!employee) return NextResponse.json({ error: 'Collaborateur introuvable.' }, { status: 404 });
    if (employee.role === 'owner') return NextResponse.json({ error: 'Le compte propriétaire ne peut pas être supprimé.' }, { status: 403 });

    await prisma.$transaction([
      prisma.userAccount.deleteMany({ where: { email: employee.email.toLowerCase().trim(), businessId } }),
      prisma.employee.delete({ where: { id: employee.id } }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting employee:', error);
    return NextResponse.json({ error: 'Failed to delete employee' }, { status: 500 });
  }
}
