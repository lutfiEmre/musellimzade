import { NextResponse } from 'next/server';
import { LedgerEntry } from '@/types/admin';
import { cookies } from 'next/headers';
import { verifyAdminSessionToken } from '@/lib/adminAuth';

// Mock data - gerçek uygulamada database kullanılacak
const ledgerEntries: LedgerEntry[] = [];

async function isAuthenticatedAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_session')?.value;
  return Boolean(token && verifyAdminSessionToken(token));
}

export async function GET() {
  try {
    if (!(await isAuthenticatedAdmin())) {
      return NextResponse.json({ success: false, error: 'Yetkisiz erişim' }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      data: ledgerEntries
    });
  } catch (error) {
    console.error('Error fetching ledger entries:', error);
    return NextResponse.json(
      { success: false, error: 'Çetele girişleri alınamadı' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    if (!(await isAuthenticatedAdmin())) {
      return NextResponse.json({ success: false, error: 'Yetkisiz erişim' }, { status: 401 });
    }

    const body = await request.json();
    
    const newEntry: LedgerEntry = {
      id: Date.now().toString(),
      date: body.date,
      customerName: body.customerName,
      previousDebt: body.previousDebt,
      eggQuantity: body.eggQuantity,
      eggPrice: body.eggPrice,
      totalAmount: body.totalAmount,
      currentDebt: body.currentDebt,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    ledgerEntries.unshift(newEntry);

    return NextResponse.json({
      success: true,
      data: newEntry
    });
  } catch (error) {
    console.error('Error creating ledger entry:', error);
    return NextResponse.json(
      { success: false, error: 'Çetele girişi oluşturulamadı' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    if (!(await isAuthenticatedAdmin())) {
      return NextResponse.json({ success: false, error: 'Yetkisiz erişim' }, { status: 401 });
    }

    const body = await request.json();
    const { id, ...updateData } = body;

    const entryIndex = ledgerEntries.findIndex(entry => entry.id === id);
    if (entryIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Giriş bulunamadı' },
        { status: 404 }
      );
    }

    ledgerEntries[entryIndex] = {
      ...ledgerEntries[entryIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      data: ledgerEntries[entryIndex]
    });
  } catch (error) {
    console.error('Error updating ledger entry:', error);
    return NextResponse.json(
      { success: false, error: 'Çetele girişi güncellenemedi' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await isAuthenticatedAdmin())) {
      return NextResponse.json({ success: false, error: 'Yetkisiz erişim' }, { status: 401 });
    }

    const body = await request.json();
    const { id } = body;

    const entryIndex = ledgerEntries.findIndex(entry => entry.id === id);
    if (entryIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Giriş bulunamadı' },
        { status: 404 }
      );
    }

    ledgerEntries.splice(entryIndex, 1);

    return NextResponse.json({
      success: true,
      message: 'Giriş silindi'
    });
  } catch (error) {
    console.error('Error deleting ledger entry:', error);
    return NextResponse.json(
      { success: false, error: 'Çetele girişi silinemedi' },
      { status: 500 }
    );
  }
}

