import { NextResponse } from "next/server";

// Replace this with your actual email provider integration
// e.g. Mailchimp: https://mailchimp.com/developer/marketing/api/lists/
// e.g. ConvertKit: https://developers.convertkit.com/

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Email invalide" }, { status: 400 });
    }

    // TODO: Replace with real email provider API call
    // Example for Mailchimp:
    // const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
    // const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID;
    // const MAILCHIMP_DC = process.env.MAILCHIMP_DC; // e.g. "us21"
    // await fetch(`https://${MAILCHIMP_DC}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`, {
    //   method: "POST",
    //   headers: {
    //     Authorization: `Bearer ${MAILCHIMP_API_KEY}`,
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({ email_address: email, status: "pending" }),
    // });

    console.log(`New subscriber: ${email}`);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
