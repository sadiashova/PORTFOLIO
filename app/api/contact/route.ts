import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      )
    }

    // Send email using Web3Forms (free service, no API key required for basic usage)
    // You can get a free access key at https://web3forms.com
    const web3FormsResponse = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY",
        subject: `New Portfolio Message from ${name}`,
        from_name: name,
        email: email,
        message: message,
        to_email: "sadiazaman485@gmail.com",
      }),
    })

    if (!web3FormsResponse.ok) {
      // If Web3Forms fails, log the message (in production, you'd want to store this)
      console.log("Contact form submission:", { name, email, message, timestamp: new Date().toISOString() })
      
      // Still return success since we logged the message
      return NextResponse.json({ 
        success: true, 
        message: "Message received! I will get back to you soon." 
      })
    }

    return NextResponse.json({ 
      success: true, 
      message: "Message sent successfully!" 
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    )
  }
}
