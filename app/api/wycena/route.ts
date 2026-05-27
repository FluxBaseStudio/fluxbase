import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, 
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: true, 
      auth: {
        user: process.env.SMTP_USER, 
        pass: process.env.SMTP_PASSWORD, 
      },
    });

    const items = Array.isArray(body.przedmiotWyceny) 
      ? body.przedmiotWyceny.join(', ') 
      : 'Nie wybrano';

    const emailContent = `
      <div style="font-family: sans-serif; max-width: 600px; color: #1a1a1a;">
        <h2 style="border-bottom: 1px solid #000; padding-bottom: 10px;">NOWE ZAPYTANIE O WYCENĘ - FLUXBASE</h2>
        <p><strong>Imię i Nazwisko:</strong> ${body.imieNazwisko || '-'}</p>
        <p><strong>Telefon:</strong> ${body.telefon || '-'}</p>
        <p><strong>E-mail:</strong> ${body.email || '-'}</p>
        <p><strong>Przedmiot wyceny:</strong> ${items}</p>
        <p><strong>Główne cele:</strong> ${body.glowneCele || '-'}</p>
        <p><strong>Modernizacja istniejącej strony:</strong> ${body.modernizacja || '-'}</p>
        <p><strong>Budżet:</strong> ${body.budzet || '-'}</p>
        <p><strong>Sekcje serwisu:</strong> ${body.sekcjeSerwisu || '-'}</p>
        <p><strong>Wielojęzyczność:</strong> ${body.wielojezycznosc || '-'}</p>
        <p><strong>Dynamiczne funkcje (blog, galerie):</strong> ${body.dynamiczneFunkcje || '-'}</p>
        <p><strong>Metody płatności i dostawy:</strong> ${body.platnosciDostawy || '-'}</p>
        <p><strong>Integracje zewnętrzne:</strong> ${body.integracjeZewnetrzne || '-'}</p>
        <p><strong>Własne materiały graficzne:</strong> ${body.materialyGraficzne || '-'}</p>
        <p><strong>Preferencje wyglądu:</strong> ${body.preferencjeWygladu || '-'}</p>
        <p><strong>Rodzaj projektu:</strong> ${body.szablonCzyIndywidualny || '-'}</p>
        <p><strong>Dostarczenie treści:</strong> ${body.gotoweTresci || '-'}</p>
        <p><strong>Optymalizacja SEO:</strong> ${body.optymalizacjaSeo || '-'}</p>
        <p><strong>Sekcja aktualności/blog:</strong> ${body.sekcjaAktualnosci || '-'}</p>
        <p><strong>Zarządzanie przez CMS:</strong> ${body.cmsZarzadzanie || '-'}</p>
        <p><strong>Potrzebne szkolenie:</strong> ${body.szkolenieObsluga || '-'}</p>
        <p><strong>Termin realizacji:</strong> ${body.terminRealizacji || '-'}</p>
        <p><strong>Kluczowe daty:</strong> ${body.kluczoweDaty || '-'}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"fluxbase" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER, 
      subject: `NOWA WYCENA: ${body.imieNazwisko || 'Formularz'} - ${items}`,
      html: emailContent,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}