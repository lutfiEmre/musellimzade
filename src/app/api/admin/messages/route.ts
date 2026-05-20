import { NextResponse } from 'next/server';
import { ContactMessage } from '@/types/admin';
import { cookies } from 'next/headers';
import { verifyAdminSessionToken } from '@/lib/adminAuth';

// In-memory storage (gerçek uygulamada veritabanı kullanılmalı)
const messages: ContactMessage[] = [];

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

    console.log('GET /api/admin/messages called');
    console.log('Current messages count:', messages.length);
    console.log('All messages:', messages);
    
    // Mesajları tarihe göre sırala (en yeni önce)
    const sortedMessages = messages.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    console.log('Sorted messages:', sortedMessages);

    return NextResponse.json({
      success: true,
      data: sortedMessages
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { success: false, error: 'Mesajlar yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { name, phone, message } = await request.json();
    console.log('Received message data:', { name, phone, message });

    if (!name || !phone || !message) {
      console.log('Validation failed: missing fields');
      return NextResponse.json(
        { success: false, error: 'Tüm alanlar doldurulmalıdır' },
        { status: 400 }
      );
    }

    const newMessage: ContactMessage = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    messages.push(newMessage);
    console.log('Message added to storage. Total messages:', messages.length);
    console.log('All messages:', messages);

    return NextResponse.json({
      success: true,
      data: newMessage,
      message: 'Mesajınız başarıyla gönderildi'
    });
  } catch (error) {
    console.error('Error creating message:', error);
    return NextResponse.json(
      { success: false, error: 'Mesaj gönderilirken hata oluştu' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    if (!(await isAuthenticatedAdmin())) {
      return NextResponse.json({ success: false, error: 'Yetkisiz erişim' }, { status: 401 });
    }

    const { id, status } = await request.json();

    const messageIndex = messages.findIndex(msg => msg.id === id);
    if (messageIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Mesaj bulunamadı' },
        { status: 404 }
      );
    }

    messages[messageIndex].status = status;

    return NextResponse.json({
      success: true,
      data: messages[messageIndex]
    });
  } catch (error) {
    console.error('Error updating message:', error);
    return NextResponse.json(
      { success: false, error: 'Mesaj güncellenirken hata oluştu' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await isAuthenticatedAdmin())) {
      return NextResponse.json({ success: false, error: 'Yetkisiz erişim' }, { status: 401 });
    }

    const { id } = await request.json();

    const messageIndex = messages.findIndex(msg => msg.id === id);
    if (messageIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Mesaj bulunamadı' },
        { status: 404 }
      );
    }

    messages.splice(messageIndex, 1);

    return NextResponse.json({
      success: true,
      message: 'Mesaj silindi'
    });
  } catch (error) {
    console.error('Error deleting message:', error);
    return NextResponse.json(
      { success: false, error: 'Mesaj silinirken hata oluştu' },
      { status: 500 }
    );
  }
}
