import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { adminSessionMaxAge, createAdminSessionToken } from '@/lib/adminAuth';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminUsername || !adminPassword) {
      return NextResponse.json(
        { success: false, error: 'Admin bilgileri yapılandırılmamış' },
        { status: 500 }
      );
    }

    if (username !== adminUsername || password !== adminPassword) {
      return NextResponse.json(
        { success: false, error: 'Kullanıcı adı veya şifre hatalı' },
        { status: 401 }
      );
    }

    const cookieStore = await cookies();
    const sessionToken = createAdminSessionToken(username);

    cookieStore.set('admin_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: adminSessionMaxAge,
      path: '/',
    });

    return NextResponse.json({
      success: true,
      message: 'Giriş başarılı',
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ success: false, error: 'Sunucu hatası' }, { status: 500 });
  }
}
