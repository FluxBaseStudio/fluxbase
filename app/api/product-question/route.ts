import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const {
      productId,
      productName,
      productCategory,
      clientEmail,
      clientMessage,
    } = await req.json();

    if (!clientEmail || !clientMessage) {
      return NextResponse.json(
        {
          error: "Brakuje emaila lub treści wiadomości.",
        },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"FluxBase Formularz" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
      replyTo: clientEmail,

      subject: `Pytanie o produkt FluxBase: ${
        productName || "Brak nazwy"
      }`,

      html: `
        <div style="
          font-family: Inter, Arial, sans-serif;
          background: #f4f4f4;
          padding: 40px;
        ">
          
          <div style="
            max-width: 700px;
            margin: 0 auto;
            background: #ffffff;
            border: 2px solid #000;
            padding: 40px;
            box-shadow: 10px 10px 0 #000;
          ">

            <div style="
              font-size: 11px;
              font-weight: 900;
              letter-spacing: 2px;
              color: #3A86FF;
              margin-bottom: 12px;
              text-transform: uppercase;
            ">
              FLUXBASE / CYFROWE SYSTEMY
            </div>

            <h1 style="
              margin: 0 0 30px 0;
              font-size: 34px;
              line-height: 1;
              font-weight: 900;
              letter-spacing: -2px;
              text-transform: uppercase;
              color: #000;
            ">
              NOWE PYTANIE O SZABLON
            </h1>

            <div style="
              border: 1px solid rgba(0,0,0,0.12);
              padding: 20px;
              margin-bottom: 25px;
            ">

              <div style="margin-bottom: 12px;">
                <span style="
                  font-size: 10px;
                  font-weight: 900;
                  letter-spacing: 1px;
                  color: #666;
                  text-transform: uppercase;
                ">
                  PRODUKT
                </span>

                <div style="
                  margin-top: 5px;
                  font-size: 18px;
                  font-weight: 900;
                  color: #000;
                ">
                  ${productName || "Brak nazwy"}
                </div>
              </div>

              <div style="margin-bottom: 12px;">
                <span style="
                  font-size: 10px;
                  font-weight: 900;
                  letter-spacing: 1px;
                  color: #666;
                  text-transform: uppercase;
                ">
                  KATEGORIA
                </span>

                <div style="
                  margin-top: 5px;
                  font-size: 14px;
                  font-weight: 700;
                  color: #000;
                ">
                  ${productCategory || "Brak kategorii"}
                </div>
              </div>

              <div style="margin-bottom: 12px;">
                <span style="
                  font-size: 10px;
                  font-weight: 900;
                  letter-spacing: 1px;
                  color: #666;
                  text-transform: uppercase;
                ">
                  EMAIL KLIENTA
                </span>

                <div style="
                  margin-top: 5px;
                  font-size: 14px;
                  font-weight: 700;
                  color: #000;
                ">
                  ${clientEmail}
                </div>
              </div>

              <div>
                <span style="
                  font-size: 10px;
                  font-weight: 900;
                  letter-spacing: 1px;
                  color: #666;
                  text-transform: uppercase;
                ">
                  ID PRODUKTU
                </span>

                <div style="
                  margin-top: 5px;
                  font-size: 14px;
                  font-weight: 700;
                  color: #000;
                ">
                  ${productId || "Brak ID"}
                </div>
              </div>

            </div>

            <div style="
              border: 2px solid #000;
              padding: 25px;
              background: #fafafa;
            ">

              <div style="
                font-size: 11px;
                font-weight: 900;
                letter-spacing: 1.5px;
                color: #3A86FF;
                margin-bottom: 18px;
                text-transform: uppercase;
              ">
                TREŚĆ WIADOMOŚCI
              </div>

              <div style="
                font-size: 15px;
                line-height: 1.8;
                color: #111;
                white-space: pre-line;
              ">
                ${clientMessage}
              </div>

            </div>

            <div style="
              margin-top: 35px;
              padding-top: 20px;
              border-top: 1px solid rgba(0,0,0,0.12);
              font-size: 10px;
              font-weight: 800;
              letter-spacing: 1px;
              color: #777;
              text-transform: uppercase;
            ">
              FluxBase Developer Digital Systems
            </div>

          </div>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.error("Product question error:", error);

    return NextResponse.json(
      {
        error: "Nie udało się wysłać wiadomości.",
      },
      { status: 500 }
    );
  }
}