// Curated, verified 2026 scams with statutory law enforcement and regulatory provenance.
// All external action links point strictly to official government portals (.gov.in / .org.in / cert-in.org.in).

export const SCAM_CATEGORIES = [
  { id: "all", label: "🔥 All Scam Alerts" },
  { id: "messaging", label: "📱 WhatsApp & Phone Calls" },
  { id: "banking", label: "💳 UPI & Bank Frauds" },
  { id: "apk-malware", label: "🤖 APK Malware & Spyware" },
  { id: "transport", label: "🚗 Transport & Identity" }
];

export const SCAMS_DATA = [
  {
    id: "digital-arrest-video-call",
    category: "messaging",
    platform: "WhatsApp / Video Call",
    tag: "Digital Arrest",
    severity: "critical",
    title: "The \"Digital Arrest\" Police Video Call",
    scam: "A caller in uniform claims your Aadhaar or passport was found in an illegal parcel or money laundering probe. They place you on a fraudulent WhatsApp video call or custom video link with a backdrop resembling a police station, CBI, or ED cyber cell, declaring you are under 'Digital Arrest' and coercing you to transfer savings into a fake 'RBI verification escrow'.",
    protection: "Indian law and law enforcement agencies have NO legal concept of 'Digital Arrest'. Police, CBI, ED, and customs NEVER conduct interrogations, trials, or arrests over video calls. Hang up immediately, block the number, and report to the National Cybercrime Portal or dial 1930.",
    sourceName: "I4C & PM Mann Ki Baat Cyber Alert",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "National Cyber Helpline: 1930 ↗",
    actionUrl: "https://cybercrime.gov.in/"
  ,
    playbook: {
      "overview": "Fake police, CBI, ED, or customs officers keep victims trapped on a video call claiming their Aadhaar or parcel is linked to money laundering, pushing them to transfer savings to a fake 'RBI verification account'.",
      "initialContact": {
        "channel": "Phone / WhatsApp Video Call",
        "message": "[Illustrative Example]\n\"Your Aadhaar was found in a seized parcel with illegal items. Stay on this video call — you are under Digital Arrest. Do not tell anyone.\""
      },
      "howItWorks": [
        "Caller claims your Aadhaar/phone is linked to a criminal case.",
        "Transfers you to a fake officer in uniform on a WhatsApp/video call.",
        "Shows forged arrest warrants or RBI seals to create panic.",
        "Demands an immediate 'verification transfer' that is promised to be refunded."
      ],
      "whatVictimSees": {
        "screenTitle": "Fake Police Video Call (Simulated)",
        "screenBody": "Uniformed caller · Police backdrop\n\"Stay on camera. Transfer savings to RBI verification escrow account.\"",
        "caption": "Indian law has NO concept of 'Digital Arrest'. Real police never interrogate over video call."
      },
      "psychology": "Fear of arrest and social shame, reinforced by strict orders not to disconnect or tell family.",
      "redFlags": [
        "Threat of 'Digital Arrest' on video call.",
        "Asked to keep camera on and not inform family.",
        "Asked to transfer money to a 'verification' or 'escrow' account."
      ],
      "consequences": [
        "Severe loss of life savings.",
        "Emotional trauma from hours of video-call intimidation."
      ],
      "prevention": [
        "Hang up immediately on any 'Digital Arrest' call.",
        "Call a trusted family member right away using your family code word.",
        "Verify claims only in person at a local police station."
      ],
      "immediateAction": [
        "Disconnect the call and block the number.",
        "If money was sent, dial 1930 within 2 hours and file at cybercrime.gov.in.",
        "Save call logs, screenshots, and UTR numbers for your bank branch."
      ],
      "reportingChannels": [
        {
          "name": "National Cyber Crime Helpline 1930",
          "detail": "Freeze fraudulent transfers within the Golden Hour.",
          "url": "https://cybercrime.gov.in/"
        }
      ]
    }
  },
  {
    id: "traffic-echallan-apk",
    category: "transport",
    platform: "SMS / Android APK",
    tag: "Traffic Challan APK",
    severity: "critical",
    title: "The Fake Traffic Fine Message (e-Challan APK)",
    scam: "You get an SMS claiming your vehicle was caught overspeeding on camera with a pending fine of ₹1,000, and a link to download an app (echallan.apk) to pay before court action. If you install it, the app silently reads all your incoming SMS, steals your bank OTPs, and drains your account.",
    protection: "Traffic police never send app files to pay fines. Never install any file ending in .apk. Always check and pay traffic fines only on the official government website: echallan.parivahan.gov.in.",
    sourceName: "I4C (Ministry of Home Affairs) Cyber Alert",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "Official Portal: echallan.parivahan.gov.in ↗",
    actionUrl: "https://echallan.parivahan.gov.in/"
  ,
    playbook: {
      "overview": "SMS alerts claim an unpaid traffic fine and link to a fake .apk app that silently intercepts SMS OTPs and drains bank accounts.",
      "initialContact": {
        "channel": "SMS / WhatsApp",
        "message": "[Illustrative Example]\n\"Pending traffic fine ₹1,000 for MH01-XXXX. Install echallan.apk to clear before court notice.\""
      },
      "howItWorks": [
        "Sends an urgent fine SMS with a downloadable .apk file.",
        "Victim installs the app and grants SMS/notification permissions.",
        "Malware silently forwards bank OTPs to attackers.",
        "Attackers drain linked bank or credit card accounts."
      ],
      "whatVictimSees": {
        "screenTitle": "Fake e-Challan APK Prompt (Simulated)",
        "screenBody": "File: echallan_fine.apk\n\"Allow install from this source?\"\n\"Allow SMS & notification access?\"",
        "caption": "Traffic police NEVER send .apk files over SMS or WhatsApp."
      },
      "psychology": "Fear of court summons or vehicle blacklisting pushes hurried taps.",
      "redFlags": [
        "Link ends in .apk instead of echallan.parivahan.gov.in.",
        "Sent from a personal 10-digit mobile number.",
        "Asks for SMS or Accessibility permissions."
      ],
      "consequences": [
        "Silent theft of bank OTPs and net banking credentials.",
        "Unauthorized account debits."
      ],
      "prevention": [
        "Block 'Install unknown apps' on Android.",
        "Check traffic fines only on echallan.parivahan.gov.in or mParivahan app."
      ],
      "immediateAction": [
        "Turn ON Airplane Mode immediately.",
        "Uninstall the .apk while still in Airplane Mode.",
        "Call 1930 and your bank from another phone."
      ],
      "reportingChannels": [
        {
          "name": "Official e-Challan Portal",
          "detail": "Verify genuine traffic fines.",
          "url": "https://echallan.parivahan.gov.in/"
        },
        {
          "name": "National Cyber Helpline 1930",
          "detail": "Report APK fraud.",
          "url": "https://cybercrime.gov.in/"
        }
      ]
    }
  },
  {
    id: "whatsapp-wedding-card-apk",
    category: "apk-malware",
    platform: "WhatsApp / Android APK",
    tag: "Wedding Card Virus",
    severity: "critical",
    title: "The WhatsApp \"Wedding Card\" Virus (APK Trojan)",
    scam: "You receive a message from a friend or relative on WhatsApp saying: \"My cousin is getting married next week, wedding card and venue attached.\" The attached file looks like an invite, but ends in .apk. Installing it infects your phone with a virus that hijacks your WhatsApp, sends the same scam to all your family contacts, and steals your net banking logins.",
    protection: "Real wedding cards are always photos or PDFs, never an .apk software file. If someone sends an APK file, do not tap it. Call that person on a regular call to tell them their WhatsApp is compromised.",
    sourceName: "CERT-In Cyber Security Advisory",
    sourceUrl: "https://www.cert-in.org.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "CERT-In Advisory Desk ↗",
    actionUrl: "https://www.cert-in.org.in/"
  ,
    playbook: {
      "overview": "A compromised contact forwards a 'wedding invitation' that is actually a malicious .apk Trojan which hijacks WhatsApp and steals banking OTPs.",
      "initialContact": {
        "channel": "WhatsApp Message",
        "message": "[Illustrative Example]\n\"Welcome! Please come to the wedding. Wedding_Card.apk (2.4 MB)\""
      },
      "howItWorks": [
        "Scammer sends an .apk disguised as a wedding invite from a hacked contact.",
        "Tapping and installing grants SMS and Accessibility access.",
        "Trojan hijacks WhatsApp to forward itself to all your groups.",
        "Steals banking OTPs and initiates fraudulent transfers."
      ],
      "whatVictimSees": {
        "screenTitle": "WhatsApp Attachment (Simulated)",
        "screenBody": "Wedding_Invitation.apk\nIcon looks like a card or PDF — but extension is .apk",
        "caption": "Real wedding invites are images or PDFs, NEVER .apk files."
      },
      "psychology": "Trust in a familiar relative or friend lowers suspicion.",
      "redFlags": [
        "File extension is .apk (Android app).",
        "Android warns 'File might be harmful' or 'Allow unknown apps'."
      ],
      "consequences": [
        "WhatsApp hijacked to scam your own family.",
        "Bank OTP interception and money loss."
      ],
      "prevention": [
        "Turn OFF WhatsApp media auto-download.",
        "Disable 'Install unknown apps' on Android."
      ],
      "immediateAction": [
        "Turn ON Airplane Mode and uninstall the app.",
        "Warn the sender via normal phone call.",
        "If money is lost, call 1930 from another phone."
      ],
      "reportingChannels": [
        {
          "name": "CERT-In",
          "detail": "Report Android malware advisories.",
          "url": "https://www.cert-in.org.in/"
        },
        {
          "name": "1930 Helpline",
          "detail": "Report financial loss.",
          "url": "https://cybercrime.gov.in/"
        }
      ]
    }
  },
  {
    id: "accidental-upi-transfer-trap",
    category: "banking",
    platform: "UPI / Phone Call",
    tag: "Wrong UPI Transfer",
    severity: "high",
    title: "The \"Wrong UPI Transfer\" Crying Call",
    scam: "You get a genuine bank alert that ₹30,000 was credited to your account. Seconds later, a crying person calls saying: \"Sir, my child is in the hospital, I sent money to your number by mistake. Please send it back to my UPI ID.\" If you send the money back yourself, you lose your own money—because the original transfer was made using stolen funds. Within 48 hours, cyber police freeze your bank account for receiving criminal money.",
    protection: "Never transfer the money back yourself. Tell the caller: \"I will not touch this money. Please call your bank and file a wrong-transfer dispute. My bank will reverse it officially.\"",
    sourceName: "Reserve Bank of India (RBI Sachet Advisory)",
    sourceUrl: "https://sachet.rbi.org.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "RBI Sachet Portal ↗",
    actionUrl: "https://sachet.rbi.org.in/"
  ,
    playbook: {
      "overview": "Scammers send stolen funds to your bank account and emotionally beg you to send the money back to a different UPI ID, leaving you out of pocket and at risk of a cyber-police freeze.",
      "initialContact": {
        "channel": "Bank SMS + Emotional Call",
        "message": "[Illustrative Example]\n\"₹30,000 credited to your account.\" Followed by: \"My child is in hospital — please return it to this UPI ID!\""
      },
      "howItWorks": [
        "Stolen money is credited to your account.",
        "Caller begs for an urgent refund to a different UPI ID.",
        "You send back clean money from your own account.",
        "Original stolen credit is later reversed or frozen by police."
      ],
      "whatVictimSees": {
        "screenTitle": "Call After Genuine Credit (Simulated)",
        "screenBody": "Credit SMS: +₹30,000\nCaller asks: \"Send back to help123@upi right now!\"",
        "caption": "Never return unexpected credits directly — let your bank reverse it officially."
      },
      "psychology": "Guilt and urgency to help someone in a medical emergency.",
      "redFlags": [
        "Caller demands immediate return to a different UPI ID.",
        "Crying/hospital pressure story."
      ],
      "consequences": [
        "Loss of your own money plus potential bank account freeze."
      ],
      "prevention": [
        "Tell the caller to raise a wrong-transfer dispute with their own bank."
      ],
      "immediateAction": [
        "Do NOT send money back.",
        "Inform your bank branch about the unexpected credit.",
        "Dial 1930 if you already transferred money."
      ],
      "reportingChannels": [
        {
          "name": "RBI Sachet Portal",
          "detail": "Report banking/UPI fraud.",
          "url": "https://sachet.rbi.org.in/"
        }
      ]
    }
  },
  {
    id: "olx-qr-code-receive-trap",
    category: "banking",
    platform: "OLX / UPI QR Code",
    tag: "QR Code Money Trap",
    severity: "high",
    title: "The Fake QR Code \"To Receive Payment\" Trap",
    scam: "You list furniture or a vehicle for sale on OLX or Marketplace. A buyer immediately agrees to the price without negotiation and sends you a UPI QR code saying: \"Scan this QR code and enter your UPI PIN to receive the advance payment of ₹15,000.\" The moment you enter your PIN, ₹15,000 is debited from your account.",
    protection: "Remember the golden rule of UPI: You NEVER need to enter your UPI PIN or scan a QR code to RECEIVE money. Entering a PIN is only required when money leaves your bank account.",
    sourceName: "NPCI & National Cyber Crime Reporting Portal",
    sourceUrl: "https://www.npci.org.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "NPCI Official Portal ↗",
    actionUrl: "https://www.npci.org.in/"
  ,
    playbook: {
      "overview": "Fake buyers on OLX/Marketplace send a QR code claiming you must scan it and enter your UPI PIN to receive payment — actually debiting your account.",
      "initialContact": {
        "channel": "OLX / WhatsApp Chat",
        "message": "[Illustrative Example]\n\"I am paying ₹15,000 advance now. Just scan this QR and enter your UPI PIN to receive it.\""
      },
      "howItWorks": [
        "Buyer agrees immediately without bargaining.",
        "Sends a QR code or UPI Collect request.",
        "Claims entering PIN 'approves incoming money'.",
        "Entering PIN instantly debits your account."
      ],
      "whatVictimSees": {
        "screenTitle": "UPI PIN Screen (Simulated)",
        "screenBody": "Amount: ₹15,000\n\"You are PAYING ₹15,000\"\nEnter 4/6-digit UPI PIN",
        "caption": "Golden Rule: You NEVER enter your UPI PIN to receive money."
      },
      "psychology": "Excitement over a quick, full-price sale.",
      "redFlags": [
        "Buyer sends a QR code to 'pay you'.",
        "Asked to enter your UPI PIN for receiving money."
      ],
      "consequences": [
        "Instant debit from your bank account."
      ],
      "prevention": [
        "Never scan a QR code or enter UPI PIN to receive money."
      ],
      "immediateAction": [
        "Call 1930 within 2 hours with the UTR number.",
        "Report at cybercrime.gov.in and freeze your UPI app."
      ],
      "reportingChannels": [
        {
          "name": "NPCI Official Portal",
          "detail": "UPI safety & disputes.",
          "url": "https://www.npci.org.in/"
        }
      ]
    }
  },
  {
    id: "esim-5g-upgrade-hijack",
    category: "messaging",
    platform: "eSIM / SMS",
    tag: "eSIM Hijack",
    severity: "critical",
    title: "The \"5G Plus Upgrade\" Number Steal",
    scam: "A caller claiming to be from Airtel or Jio says they are upgrading your SIM to 5G for free. They tell you to send a simple SMS like eSIM <email> to 121. The moment you do this, your physical SIM card stops working permanently, and your phone number transfers to the scammer's phone. All your bank SMS OTPs now go to them.",
    protection: "Never send an eSIM request to any email given by a caller. Telecom companies never call you to set up an eSIM. To upgrade your SIM, always visit an official Airtel/Jio store in person.",
    sourceName: "DoT (Department of Telecommunications) / Sanchar Saathi",
    sourceUrl: "https://sancharsaathi.gov.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "Sanchar Saathi Portal ↗",
    actionUrl: "https://sancharsaathi.gov.in/"
  ,
    playbook: {
      "overview": "Fake telecom callers trick victims into texting eSIM <email> to 121, transferring the mobile number and all bank OTPs to the scammer's device.",
      "initialContact": {
        "channel": "Phone Call",
        "message": "[Illustrative Example]\n\"Free 5G eSIM upgrade! Send SMS: eSIM scammer@mail.com to 121 right now.\""
      },
      "howItWorks": [
        "Caller poses as Jio/Airtel/Vi support offering a free 5G upgrade.",
        "Guides you to SMS an eSIM activation request with the attacker's email.",
        "Asks you to forward the confirmation link/OTP.",
        "Your physical SIM loses signal; attacker receives all bank OTPs."
      ],
      "whatVictimSees": {
        "screenTitle": "Sudden 'No Service' (Simulated)",
        "screenBody": "Signal bars drop to SOS / No SIM.\nBank debit SMS now go to the attacker's phone.",
        "caption": "Never send eSIM or PORT requests dictated on a phone call."
      },
      "psychology": "Desire for free upgrade and trust in carrier branding.",
      "redFlags": [
        "Caller gives you an email ID to text to 121.",
        "Unexpected 'SIM will deactivate' urgency."
      ],
      "consequences": [
        "Complete takeover of phone number and bank OTPs."
      ],
      "prevention": [
        "Upgrade to eSIM only in person at an official carrier store or inside the official carrier app."
      ],
      "immediateAction": [
        "Call your carrier immediately to block the SIM.",
        "Notify your bank to freeze net banking/UPI and dial 1930."
      ],
      "reportingChannels": [
        {
          "name": "Sanchar Saathi",
          "detail": "Report telecom fraud.",
          "url": "https://sancharsaathi.gov.in/"
        }
      ]
    }
  },
  {
    id: "fastag-blacklist-panic",
    category: "transport",
    platform: "SMS / Web Clone",
    tag: "FASTag Toll Alert",
    severity: "high",
    title: "The FASTag Highway Blacklist Trap",
    scam: "You get an urgent SMS saying your FASTag is blacklisted or KYC is expired, demanding a ₹45 pending fee within 2 hours or your vehicle will be stopped at the next toll plaza. The link opens a fake cloned website that captures your bank account and debit card details.",
    protection: "Highway authorities never send SMS links to collect ₹45 or update KYC. Never click links in SMS. If you want to check your FASTag, open your own banking app or Paytm directly.",
    sourceName: "NPCI & Cyber Crime Coordination Centre",
    sourceUrl: "https://www.npci.org.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "NPCI Official Portal ↗",
    actionUrl: "https://www.npci.org.in/"
  ,
    playbook: {
      "overview": "SMS threats claim your FASTag is blacklisted with a tiny pending fee, leading to a cloned payment page that steals card/UPI credentials.",
      "initialContact": {
        "channel": "SMS",
        "message": "[Illustrative Example]\n\"FASTag blacklisted! Pay ₹45 within 2 hours to avoid double toll: [link]\""
      },
      "howItWorks": [
        "Sends fake urgent FASTag blacklist SMS.",
        "Opens a cloned highway/bank payment site.",
        "Captures card number, CVV, and OTP."
      ],
      "whatVictimSees": {
        "screenTitle": "Cloned FASTag Site (Simulated)",
        "screenBody": "URL is NOT .gov.in / official bank.\nAsks for card + CVV + OTP for ₹45 fee.",
        "caption": "Never click FASTag links inside SMS messages."
      },
      "psychology": "Small ₹45 amount feels harmless; urgency of being stopped at a toll creates rush.",
      "redFlags": [
        "Urgent SMS with shortened/unofficial link.",
        "Asks for CVV/OTP to clear a tiny fee."
      ],
      "consequences": [
        "High-value unauthorized card debits."
      ],
      "prevention": [
        "Check FASTag balance only inside your bank or official FASTag app."
      ],
      "immediateAction": [
        "Block the card in your bank app immediately.",
        "Call 1930 if money was debited."
      ],
      "reportingChannels": [
        {
          "name": "NPCI Official Portal",
          "detail": "FASTag & payment safety.",
          "url": "https://www.npci.org.in/"
        }
      ]
    }
  },
  {
    id: "ai-deepfake-voice-clone",
    category: "messaging",
    platform: "Phone Call / Audio AI",
    tag: "AI Voice Clone",
    severity: "critical",
    title: "The \"Look-Alike Voice\" AI Deepfake Distress Call",
    scam: "An elderly parent receives a call that sounds identically like their son or daughter crying in panic: \"Dad, I was in a car crash / police detained me, please send ₹50,000 to this inspector's UPI immediately to avoid lockup.\" The voice is an AI clone generated from a 5-second public Instagram clip.",
    protection: "Establish a family secret safe-word. Never transfer money under emotional pressure. Hang up immediately and dial your child's number directly on a normal voice call or video call.",
    sourceName: "CERT-In AI Threat Advisory",
    sourceUrl: "https://cert-in.org.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "CERT-In Advisory Desk ↗",
    actionUrl: "https://cert-in.org.in/"
  ,
    playbook: {
      "overview": "Scammers clone a family member's voice from short social media clips and call parents claiming an accident or police detention requiring urgent UPI payment.",
      "initialContact": {
        "channel": "Phone Call",
        "message": "[Illustrative Example]\n\"Mom, I had an accident! Don't tell anyone — send ₹50,000 to this officer's UPI now!\""
      },
      "howItWorks": [
        "Clones a relative's voice from public video/audio.",
        "Calls from an unknown number crying in panic.",
        "Pressures victim not to hang up or call the relative directly."
      ],
      "whatVictimSees": {
        "screenTitle": "Unknown Number Distress Call",
        "screenBody": "Voice sounds identical to your child/relative.\nCaller refuses to let you call back.",
        "caption": "A 2-word private family code word defeats AI voice cloning instantly."
      },
      "psychology": "Parental panic shuts down rational checks.",
      "redFlags": [
        "Unknown number claiming to be your relative in distress.",
        "Refuses to answer your private family code word."
      ],
      "consequences": [
        "Large urgent UPI transfers to mule accounts."
      ],
      "prevention": [
        "Agree on a private family code word offline."
      ],
      "immediateAction": [
        "Hang up and call your relative's real saved number directly.",
        "Call 1930 if money was transferred."
      ],
      "reportingChannels": [
        {
          "name": "CERT-In Advisory Desk",
          "detail": "AI threat guidance.",
          "url": "https://cert-in.org.in/"
        }
      ]
    }
  },
  {
    id: "electricity-bill-disconnection-sms",
    category: "banking",
    platform: "SMS / Remote App",
    tag: "Power Bill Alert",
    severity: "high",
    title: "The Fake Electricity Bill Disconnection Warning",
    scam: "You get an urgent SMS: \"Dear consumer, your electricity connection will be disconnected tonight at 9:30 PM due to unpaid balance. Call power officer immediately.\" If you call, they tell you to install QuickSupport or AnyDesk to pay ₹11 for KYC update, which gives them full control to drain your bank account.",
    protection: "Power boards never threaten same-night power cuts over SMS or ask you to call personal mobile numbers. Never install screen-sharing apps on advice from a stranger. Pay bills only via authorized electricity board portals.",
    sourceName: "Ministry of Power & I4C Advisory",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "National Cyber Helpline: 1930 ↗",
    actionUrl: "https://cybercrime.gov.in/"
  ,
    playbook: {
      "overview": "Fake SMS warns your power will be cut tonight at 9:30 PM, steering you to call a scammer who asks for AnyDesk/QuickSupport to 'update bill KYC'.",
      "initialContact": {
        "channel": "SMS",
        "message": "[Illustrative Example]\n\"Electricity will be disconnected tonight 9:30 PM. Call officer immediately: 98XXX XXXXX\""
      },
      "howItWorks": [
        "Sends fake night-time disconnection threat.",
        "When called, demands ₹10-₹11 KYC payment via remote-access app.",
        "Watches you enter UPI PIN/net banking password and drains account."
      ],
      "whatVictimSees": {
        "screenTitle": "Remote App Prompt (Simulated)",
        "screenBody": "Caller asks: \"Install QuickSupport / AnyDesk and read me the 9-digit code.\"",
        "caption": "Never install screen-sharing apps on any support call."
      },
      "psychology": "Fear of losing electricity overnight.",
      "redFlags": [
        "Personal mobile number to call 'electricity officer'.",
        "Request to install AnyDesk/QuickSupport."
      ],
      "consequences": [
        "Full live takeover of banking apps."
      ],
      "prevention": [
        "Pay bills only via your official electricity board portal or trusted UPI biller."
      ],
      "immediateAction": [
        "Turn ON Airplane Mode and uninstall remote-access apps.",
        "Call 1930 and your bank from another phone."
      ],
      "reportingChannels": [
        {
          "name": "National Cyber Helpline 1930",
          "detail": "Report power-bill fraud.",
          "url": "https://cybercrime.gov.in/"
        }
      ]
    }
  },
  {
    id: "part-time-youtube-review-job",
    category: "messaging",
    platform: "WhatsApp / Telegram",
    tag: "Job Task Fraud",
    severity: "high",
    title: "The WhatsApp Part-Time \"Hotel Review / Like\" Job",
    scam: "You get a WhatsApp message offering ₹2,000–₹5,000 per day to like YouTube videos or review hotels. You complete initial tasks and receive ₹300 genuine payout to build trust. Then you are added to a Telegram VIP group and convinced to deposit ₹50,000 to \"unlock\" higher commissions, which you can never withdraw.",
    protection: "Legitimate businesses never recruit over WhatsApp to pay for video likes. Any scheme paying small token amounts upfront to lure you into depositing larger \"prepaid\" funds is a scam.",
    sourceName: "Indian Cyber Crime Coordination Centre (I4C)",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "I4C Cybercrime Portal ↗",
    actionUrl: "https://cybercrime.gov.in/"
  ,
    playbook: {
      "overview": "Offers ₹2,000–₹5,000/day to like videos or review hotels. Pays ₹300 upfront to build trust, then traps victims in prepaid Telegram 'VIP tasks'.",
      "initialContact": {
        "channel": "WhatsApp / Telegram",
        "message": "[Illustrative Example]\n\"Work from home 15 min/day! Earn ₹3,000 rating hotels. First task pays ₹300 instant.\""
      },
      "howItWorks": [
        "Sends small real payouts early to prove legitimacy.",
        "Adds victim to a Telegram group full of fake winners.",
        "Demands large 'prepaid deposits' to unlock bigger commissions.",
        "Blocks withdrawals and demands more 'tax' fees."
      ],
      "whatVictimSees": {
        "screenTitle": "Fake Task Dashboard (Simulated)",
        "screenBody": "Balance shown: ₹1,85,000\n\"Deposit ₹50,000 more to unlock withdrawal.\"",
        "caption": "Real jobs NEVER ask you to deposit money to earn salary."
      },
      "psychology": "Early real payout + fake group social proof creates sunk-cost pressure.",
      "redFlags": [
        "High daily pay for simple likes/reviews.",
        "Asked to pay money to unlock your own earnings."
      ],
      "consequences": [
        "Escalating losses from ₹50,000 to lakhs."
      ],
      "prevention": [
        "Exit & Report unsolicited job groups immediately."
      ],
      "immediateAction": [
        "Stop depositing immediately — never pay 'release fees'.",
        "Call 1930 and submit all Telegram/UPI screenshots at cybercrime.gov.in."
      ],
      "reportingChannels": [
        {
          "name": "I4C Cybercrime Portal",
          "detail": "Report task-job fraud.",
          "url": "https://cybercrime.gov.in/"
        }
      ]
    }
  },
  {
    id: "dot-trai-disconnection-robocall",
    category: "messaging",
    platform: "Phone Call / Robocall IVR",
    tag: "DoT Disconnect Notice",
    severity: "critical",
    title: "The DoT / TRAI \"Mobile Number Disconnection in 2 Hours\" Robocall",
    scam: "An automated IVR robocall says: \"This is the Department of Telecommunications (DoT). Your mobile number will be disconnected in 2 hours due to illegal cybercrime complaints. Press 9 to speak with an officer.\" Pressing 9 routes you to fake police who threaten immediate arrest under PMLA unless you pay money to verify your Aadhaar.",
    protection: "DoT and TRAI NEVER disconnect phone numbers via automated calls or ask you to press 9. If you receive such a call, hang up immediately. Check your registered mobile connections on the official Sanchar Saathi (sancharsaathi.gov.in) portal or dial 1930.",
    sourceName: "DoT & Sanchar Saathi Advisory",
    sourceUrl: "https://sancharsaathi.gov.in/",
    verifiedDate: "2026-11-04",
    actionLinkText: "Sanchar Saathi Official Portal ↗",
    actionUrl: "https://sancharsaathi.gov.in/"
  ,
    playbook: {
      "overview": "Automated IVR warns your phone number will be disconnected in 2 hours and asks you to 'press 9', routing straight to fake police demanding money.",
      "initialContact": {
        "channel": "Automated Robocall",
        "message": "[Illustrative Example]\n\"This is DoT. Your mobile number will be blocked in 2 hours. Press 9 to speak to an officer.\""
      },
      "howItWorks": [
        "IVR triggers panic with a 2-hour disconnection warning.",
        "Pressing 9 connects to a fake cybercrime/police officer.",
        "Escalates into a 'Digital Arrest' money demand."
      ],
      "whatVictimSees": {
        "screenTitle": "Robocall Script",
        "screenBody": "\"Press 9 for urgent verification.\"\nFollowed by Aadhaar/arrest threats.",
        "caption": "DoT and TRAI NEVER disconnect numbers via automated calls."
      },
      "psychology": "Fear of sudden mobile/SIM loss combined with authority.",
      "redFlags": [
        "Automated call claiming to be DoT/TRAI.",
        "Instructs you to 'press 9'."
      ],
      "consequences": [
        "Leads into full Digital Arrest extortion."
      ],
      "prevention": [
        "Hang up immediately on automated disconnection calls."
      ],
      "immediateAction": [
        "Verify connections safely on sancharsaathi.gov.in.",
        "Report the caller on Chakshu or dial 1930 if money was lost."
      ],
      "reportingChannels": [
        {
          "name": "Sanchar Saathi",
          "detail": "Check SIMs & report calls.",
          "url": "https://sancharsaathi.gov.in/"
        }
      ]
    }
  },
  {
    id: "fedex-narcotics-customs-parcel",
    category: "transport",
    platform: "Phone Call / Video Call",
    tag: "Customs Drug Parcel",
    severity: "critical",
    title: "The FedEx / DHL \"Drugs Found in International Courier\" Threat",
    scam: "An automated call claiming to be FedEx or DHL claims: \"A courier parcel sent using your Aadhaar to Taiwan or Cambodia containing MDMA drugs, fake passports, and illegal debit cards was intercepted by customs.\" The call is transferred to fake \"Narcotics Control Bureau (NCB)\" or \"Mumbai Crime Branch\" officers over video call who demand financial statements and emergency escrow transfers.",
    protection: "Courier companies like FedEx and DHL never transfer customer calls to police or narcotics agencies. Police never interrogate suspects or demand security deposits over video calls. Hang up, block, and dial 1930.",
    sourceName: "I4C & Narcotics Control Bureau (NCB) Advisory",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-04",
    actionLinkText: "National Cyber Helpline: 1930 ↗",
    actionUrl: "https://cybercrime.gov.in/"
  ,
    playbook: {
      "overview": "Fake courier agents claim a parcel containing drugs was caught with your Aadhaar and transfer the call directly to fake NCB/police on video call.",
      "initialContact": {
        "channel": "Automated Call / Phone",
        "message": "[Illustrative Example]\n\"FedEx alert: A parcel sent on your Aadhaar containing drugs was seized by customs.\""
      },
      "howItWorks": [
        "Claims an illegal international parcel uses your Aadhaar.",
        "Offers to 'transfer' you to police/NCB right on the call.",
        "Fake officers coerce a video call and bank transfer."
      ],
      "whatVictimSees": {
        "screenTitle": "Fake Transfer Chain",
        "screenBody": "FedEx/DHL → Fake Crime Branch → Fake RBI escrow transfer.",
        "caption": "Real courier companies NEVER transfer customer calls to police."
      },
      "psychology": "Shock of being falsely accused of a serious drug crime.",
      "redFlags": [
        "Courier claims drugs found in your name.",
        "Transfers you straight to 'police' on video call."
      ],
      "consequences": [
        "Major financial extortion."
      ],
      "prevention": [
        "Hang up immediately; check real courier tracking on the official website."
      ],
      "immediateAction": [
        "Block the caller and dial 1930 if any money was transferred."
      ],
      "reportingChannels": [
        {
          "name": "National Cyber Helpline 1930",
          "detail": "Report parcel extortion.",
          "url": "https://cybercrime.gov.in/"
        }
      ]
    }
  },
  {
    id: "deepfake-political-welfare-ads",
    category: "banking",
    platform: "Instagram / Facebook / YouTube",
    tag: "Deepfake Welfare Ads",
    severity: "high",
    title: "The Deepfake Government Welfare & PM Yojana Ads",
    scam: "Sponsored video ads on Facebook, Instagram, or YouTube feature hyper-realistic AI deepfakes of government leaders and ministers announcing instant \"₹5,000 festive relief funds\" or \"free smartphone subsidies\". Clicking the link directs you to an unauthorized portal that triggers a UPI Collect Request (which debits your account) or installs banking malware.",
    protection: "Government welfare schemes are never disbursed via social media ads or UPI collect requests. Entering your UPI PIN always DEDUCTS money from your bank account. Verify official government schemes only on .gov.in portals.",
    sourceName: "I4C National Cybercrime Threat Analytics Unit (NCTAU)",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-04",
    actionLinkText: "I4C Cybercrime Advisory ↗",
    actionUrl: "https://cybercrime.gov.in/"
  ,
    playbook: {
      "overview": "AI deepfake ads on Facebook/Instagram/YouTube impersonate leaders promising instant government cash relief, leading to UPI collect traps or malware.",
      "initialContact": {
        "channel": "Sponsored Social Media Ad",
        "message": "[Illustrative Example]\n\"Claim ₹5,000 instant government subsidy today — tap link!\""
      },
      "howItWorks": [
        "Deepfake video borrows authority of known leaders.",
        "Link opens a fake registration page.",
        "Triggers a UPI Collect request or malicious app download."
      ],
      "whatVictimSees": {
        "screenTitle": "Sponsored Deepfake Video Ad",
        "screenBody": "Promises instant cash transfer via unofficial link.",
        "caption": "Government welfare schemes are NEVER claimed through social ads or UPI PIN."
      },
      "psychology": "Trust in familiar public figures and free-money lure.",
      "redFlags": [
        "Non-.gov.in domain.",
        "Asked to enter UPI PIN to 'receive subsidy'."
      ],
      "consequences": [
        "Unauthorized UPI debits or phone compromise."
      ],
      "prevention": [
        "Verify welfare schemes only on official .gov.in portals."
      ],
      "immediateAction": [
        "Call 1930 immediately if money was debited."
      ],
      "reportingChannels": [
        {
          "name": "I4C Advisory",
          "detail": "Report deepfake welfare scams.",
          "url": "https://cybercrime.gov.in/"
        }
      ]
    }
  },
  {
    id: "customer-care-screen-share-hijack",
    category: "banking",
    platform: "Google Search / WhatsApp Video",
    tag: "Screen Share Refund",
    severity: "critical",
    title: "The Fake Google Customer Care & Screen Share Hijack",
    scam: "When searching for Swiggy, Zomato, IRCTC, or bank customer support on Google, users dial a fake number placed by scammers. The fake agent says: \"To process your ₹200 refund, share your screen on WhatsApp video call or install AnyDesk/QuickSupport.\" Once screen sharing starts, the scammer initiates a bank transfer and reads the incoming OTP directly off the live screen.",
    protection: "Never search for customer service phone numbers on Google Search; always use the in-app help section. Never share your mobile screen or accept screen-sharing requests during a customer support call.",
    sourceName: "Reserve Bank of India (RBI Sachet Advisory)",
    sourceUrl: "https://sachet.rbi.org.in/",
    verifiedDate: "2026-11-04",
    actionLinkText: "RBI Sachet Portal ↗",
    actionUrl: "https://sachet.rbi.org.in/"
  ,
    playbook: {
      "overview": "Fake customer care numbers placed on Google Search trick callers into sharing their screen on WhatsApp or AnyDesk to 'receive a refund', stealing live OTPs.",
      "initialContact": {
        "channel": "Google Search Phone Number",
        "message": "[Illustrative Example]\n\"To refund ₹200, tap Share Screen on WhatsApp video or open AnyDesk.\""
      },
      "howItWorks": [
        "Victim dials a fake helpline from Google Search.",
        "Agent requests screen share for a 'refund'.",
        "Reads incoming bank OTP banner live off the victim's screen."
      ],
      "whatVictimSees": {
        "screenTitle": "Live Screen Share",
        "screenBody": "SMS OTP pops up at top of screen while scammer is watching.",
        "caption": "Never call customer care numbers from Google Search — use the official app."
      },
      "psychology": "Frustration over a delayed refund lowers guard.",
      "redFlags": [
        "Found the helpline via Google Search/Maps comments.",
        "Asked to share your screen for a refund."
      ],
      "consequences": [
        "Instant OTP theft and bank debit."
      ],
      "prevention": [
        "Use only in-app support numbers; hide lock-screen OTP previews."
      ],
      "immediateAction": [
        "Stop screen share immediately, freeze bank/UPI, and call 1930."
      ],
      "reportingChannels": [
        {
          "name": "RBI Sachet Portal",
          "detail": "Report refund fraud.",
          "url": "https://sachet.rbi.org.in/"
        }
      ]
    }
  },
  {
    id: "corporate-malware-zip-mca",
    category: "apk-malware",
    platform: "Email / WhatsApp",
    tag: "Corporate Infostealer",
    severity: "critical",
    title: "The Corporate Tax & MCA Notice Archive Trap (Infostealer ZIP)",
    scam: "Accountants, CAs, company directors, and finance personnel receive an urgent email or WhatsApp: \"Statutory notice regarding pending tax filing discrepancies / MCA audit. Attached: Statement_of_Account.zip or MCA_Notice.zip.\" Extracting the file runs a disguised Windows executable that quietly exfiltrates corporate net banking tokens, DSC credentials, and browser passwords.",
    protection: "Tax authorities and the Ministry of Corporate Affairs (MCA) never send audit notices as compressed .zip or .rar files via WhatsApp or personal email. Check all corporate filings directly on the official mca.gov.in portal.",
    sourceName: "I4C Corporate Threat Advisory & CERT-In",
    sourceUrl: "https://www.cert-in.org.in/",
    verifiedDate: "2026-11-04",
    actionLinkText: "CERT-In Advisory Desk ↗",
    actionUrl: "https://www.cert-in.org.in/"
  ,
    playbook: {
      "overview": "Fake tax/MCA audit notices arrive as .zip archives carrying disguised Windows infostealers that steal corporate net banking tokens and passwords.",
      "initialContact": {
        "channel": "Email / WhatsApp",
        "message": "[Illustrative Example]\n\"Urgent MCA Audit Notice attached: Statement_of_Account.zip\""
      },
      "howItWorks": [
        "Targets accountants, CAs, and directors.",
        "Attached ZIP hides an executable payload.",
        "Extracts saved browser passwords, banking sessions, and DSC data."
      ],
      "whatVictimSees": {
        "screenTitle": "Compressed Notice File",
        "screenBody": "MCA_Notice.zip / Tax_Statement.rar",
        "caption": "MCA and Income Tax NEVER send audit notices as .zip files on WhatsApp."
      },
      "psychology": "Fear of statutory penalties and compliance deadlines.",
      "redFlags": [
        "Audit notice sent as .zip/.rar attachment.",
        "Sent from personal email/WhatsApp."
      ],
      "consequences": [
        "Corporate banking compromise and credential theft."
      ],
      "prevention": [
        "Verify all filings directly on mca.gov.in / incometax.gov.in."
      ],
      "immediateAction": [
        "Disconnect infected PC from Wi-Fi immediately, alert IT, and rotate all passwords."
      ],
      "reportingChannels": [
        {
          "name": "CERT-In",
          "detail": "Report corporate malware.",
          "url": "https://www.cert-in.org.in/"
        }
      ]
    }
  },
  {
    id: "pensioner-jeevan-pramaan-kyc",
    category: "banking",
    platform: "Phone Call / WhatsApp",
    tag: "Pensioner KYC Fraud",
    severity: "high",
    title: "The Pensioner \"Digital Life Certificate / Jeevan Pramaan\" KYC Scam",
    scam: "Fraudsters call senior citizens posing as bank or pension disbursement officers: \"Your annual digital life certificate (Jeevan Pramaan) is expiring today. Your pension will stop next month unless verified right now.\" The caller asks for Aadhaar OTPs or asks them to install a remote-access app to \"scan their face\", instantly draining the pensioner's life savings.",
    protection: "Pension authorities never call to ask for Aadhaar OTPs or banking passwords to submit Jeevan Pramaan. Senior citizens should submit life certificates only via the official Jeevan Pramaan Face App or in person at bank branches or post offices.",
    sourceName: "Ministry of Personnel, Public Grievances and Pensions & I4C",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-04",
    actionLinkText: "National Cyber Helpline: 1930 ↗",
    actionUrl: "https://cybercrime.gov.in/"
  ,
    playbook: {
      "overview": "Callers pose as bank/pension officers threatening to stop a senior citizen's pension unless they share Aadhaar OTPs or install remote apps.",
      "initialContact": {
        "channel": "Phone Call",
        "message": "[Illustrative Example]\n\"Your Jeevan Pramaan expires today — share Aadhaar OTP now or pension stops!\""
      },
      "howItWorks": [
        "Targets senior citizens with urgent pension-stop threat.",
        "Requests Aadhaar OTP or remote-access app to 'scan face'.",
        "Drains pension savings account."
      ],
      "whatVictimSees": {
        "screenTitle": "Urgent KYC Call",
        "screenBody": "Caller insists on Aadhaar OTP or face scan over AnyDesk.",
        "caption": "Pension offices NEVER ask for OTPs or banking passwords over the phone."
      },
      "psychology": "Fear of losing monthly pension income.",
      "redFlags": [
        "Same-day pension freeze threat.",
        "Request for Aadhaar OTP on phone."
      ],
      "consequences": [
        "Loss of retirement/pension savings."
      ],
      "prevention": [
        "Submit Jeevan Pramaan only via the official app, bank branch, or post office."
      ],
      "immediateAction": [
        "Lock Aadhaar biometrics on mAadhaar; call 1930 if money is lost."
      ],
      "reportingChannels": [
        {
          "name": "National Cyber Helpline 1930",
          "detail": "Report pension fraud.",
          "url": "https://cybercrime.gov.in/"
        }
      ]
    }
  },
  {
    id: "airport-lounge-card-expiry-phishing",
    category: "banking",
    platform: "SMS / Web Clone",
    tag: "Lounge Pass Phishing",
    severity: "high",
    title: "The Airport Lounge & Credit Card Points Phishing Link",
    scam: "You receive an SMS: \"Your complimentary airport lounge access and reward points expire tonight. Re-verify your card benefits immediately: [shortened link]\". The link opens a cloned DreamFolks/bank webpage asking for card number, CVV, expiry, and OTP, allowing fraudsters to make high-value international transactions.",
    protection: "Banks and airport lounge operators never send SMS links threatening sudden cancellation of lounge privileges. Never enter card CVV or OTPs on links received via SMS. Check card benefits directly in your bank's official app.",
    sourceName: "CERT-In Financial Phishing Advisory",
    sourceUrl: "https://www.cert-in.org.in/",
    verifiedDate: "2026-11-04",
    actionLinkText: "CERT-In Advisory Desk ↗",
    actionUrl: "https://www.cert-in.org.in/"
  ,
    playbook: {
      "overview": "SMS links claim airport lounge access or credit card reward points expire tonight, cloning bank pages to harvest card number, CVV, and OTP.",
      "initialContact": {
        "channel": "SMS",
        "message": "[Illustrative Example]\n\"Your lounge access & 14,500 points expire tonight! Verify card: [short-link]\""
      },
      "howItWorks": [
        "Shortened SMS link opens a cloned bank/DreamFolks page.",
        "Requests full card number, expiry, CVV, and OTP.",
        "Triggers high-value international card charges."
      ],
      "whatVictimSees": {
        "screenTitle": "Cloned Reward Page",
        "screenBody": "Asks for Card + CVV + OTP to 'keep lounge access'.",
        "caption": "Banks NEVER ask for CVV/OTP via SMS links."
      },
      "psychology": "Loss aversion over expiring 'free' points/lounge perks.",
      "redFlags": [
        "Shortened/non-bank URL.",
        "Requests CVV and OTP."
      ],
      "consequences": [
        "Fraudulent card charges."
      ],
      "prevention": [
        "Turn OFF International card transactions when not travelling; check perks in official bank app."
      ],
      "immediateAction": [
        "Block card in bank app immediately and call 1930 if debited."
      ],
      "reportingChannels": [
        {
          "name": "CERT-In",
          "detail": "Report phishing sites.",
          "url": "https://www.cert-in.org.in/"
        }
      ]
    }
  },
  {
    id: "india-post-parcel-address-smishing",
    category: "transport",
    platform: "SMS / Web Clone",
    tag: "Courier Address Trap",
    severity: "high",
    title: "The Fake Courier Delivery / Incomplete Address Trap",
    scam: "You receive an SMS from \"India Post\" or \"Courier\": \"Your package cannot be delivered due to an incomplete house number. Update your address within 24 hours or parcel will be returned.\" The link opens an India Post cloned webpage asking for a ₹25 redelivery fee, harvesting your debit card number and OTP.",
    protection: "India Post never sends SMS links asking for fee payments to correct addresses. Track parcels only using the tracking number directly on the official indiapost.gov.in website.",
    sourceName: "India Post & PIB Fact Check",
    sourceUrl: "https://www.indiapost.gov.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "Official India Post Tracking ↗",
    actionUrl: "https://www.indiapost.gov.in/"
  ,
    playbook: {
      "overview": "SMS claiming an incomplete address asks for a ₹25 redelivery fee on a cloned India Post site, stealing card details and OTP.",
      "initialContact": {
        "channel": "SMS",
        "message": "[Illustrative Example]\n\"India Post: incomplete address. Pay ₹25 within 24h or return: [link]\""
      },
      "howItWorks": [
        "Sends fake delivery-failure SMS.",
        "Cloned site collects debit/credit card details for ₹25 fee.",
        "Charges large fraudulent amounts once OTP is entered."
      ],
      "whatVictimSees": {
        "screenTitle": "Cloned India Post Form",
        "screenBody": "Asks for ₹25 card payment on unofficial domain.",
        "caption": "Track parcels ONLY on indiapost.gov.in."
      },
      "psychology": "₹25 feels too small to worry about, making victims rush.",
      "redFlags": [
        "Domain is not indiapost.gov.in.",
        "Asks for card fee to fix address."
      ],
      "consequences": [
        "Card compromise and high-value unauthorized charges."
      ],
      "prevention": [
        "Verify tracking numbers directly on indiapost.gov.in."
      ],
      "immediateAction": [
        "Freeze the card immediately and call 1930 if charged."
      ],
      "reportingChannels": [
        {
          "name": "India Post Official",
          "detail": "Genuine parcel tracking.",
          "url": "https://www.indiapost.gov.in/"
        }
      ]
    }
  },
  {
    id: "stock-market-whatsapp-ipo-group",
    category: "banking",
    platform: "WhatsApp / Fake App",
    tag: "Fake IPO Scheme",
    severity: "critical",
    title: "The Bogus Stock Market \"VIP Institutional IPO\" Group",
    scam: "You are added to a WhatsApp group named after a famous global brokerage. \"Mentors\" promise guaranteed 100% allocation in blockbuster IPOs and instruct you to trade through a customized app. The app shows massive fake profits, but when you attempt to withdraw, they demand a 20% \"tax release fee\" and freeze your account.",
    protection: "SEBI-registered brokerages never conduct institutional IPO bidding or accept investments via WhatsApp groups. Never deposit money into personal accounts for stock market trading. Turn on WhatsApp Scam Alert (Settings → Account → Scam Alert → ON) to get early on-device warnings against unknown investment scam messages.",
    sourceName: "Securities and Exchange Board of India (SEBI)",
    sourceUrl: "https://www.sebi.gov.in/",
    verifiedDate: "2026-10-30",
    actionLinkText: "SEBI Investor Portal ↗",
    actionUrl: "https://www.sebi.gov.in/"
  ,
    playbook: {
      "overview": "Fake WhatsApp groups promise guaranteed institutional IPO allocations via custom apps showing fake profits, then demand a 20% 'tax release fee' to withdraw.",
      "initialContact": {
        "channel": "WhatsApp Group",
        "message": "[Illustrative Example]\n\"VIP Institutional IPO Group: 100% guaranteed allotment! Transfer to trading pool.\""
      },
      "howItWorks": [
        "Adds victim to a WhatsApp group full of bots bragging about profits.",
        "Directs deposits into personal/mule accounts through a fake app.",
        "Shows fabricated huge profits.",
        "Demands a 20% 'release fee' and freezes withdrawals."
      ],
      "whatVictimSees": {
        "screenTitle": "Fake Trading App (Simulated)",
        "screenBody": "Fake profit: ₹8,40,000\n\"Pay ₹1,68,000 tax fee to withdraw.\"",
        "caption": "SEBI-registered brokers NEVER accept deposits via WhatsApp groups."
      },
      "psychology": "Greed + fake group testimonials create FOMO.",
      "redFlags": [
        "Added without consent to a 'VIP stock/IPO' group.",
        "Deposits sent to personal/unknown bank accounts."
      ],
      "consequences": [
        "Total loss of deposited capital."
      ],
      "prevention": [
        "Invest only via SEBI-registered brokers; set WhatsApp Groups → My contacts."
      ],
      "immediateAction": [
        "Stop sending any 'release fee'. Call 1930 and file at cybercrime.gov.in."
      ],
      "reportingChannels": [
        {
          "name": "SEBI Investor Portal",
          "detail": "Verify registered brokers.",
          "url": "https://www.sebi.gov.in/"
        }
      ]
    }
  },
  {
    id: "sim-swap-esim-hijack-scam",
    category: "messaging",
    platform: "Telecom / SIM / SMS OTP",
    tag: "SIM Swap & eSIM",
    severity: "critical",
    title: "The SIM Swap / eSIM Hijack Scam",
    scam: "Fraudsters obtain your identity details through phishing or data leaks and convince your telecom provider—or trick you into approving an eSIM activation/SIM replacement request—to issue a duplicate SIM or transfer your mobile number to their device. Your phone suddenly drops to 'No Service' or 'SOS Only' while all banking OTPs, UPI re-registrations, and corporate MFA codes route straight to the attacker's SIM.",
    protection: "Enable a SIM PIN on your physical SIM, use app-based authenticators instead of SMS OTPs wherever possible, and treat any sudden unexplained loss of mobile network signal as an urgent security emergency—contact your telecom carrier immediately and check Sanchar Saathi.",
    sourceName: "DoT Sanchar Saathi & RBI Advisory",
    sourceUrl: "https://sancharsaathi.gov.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "DoT Sanchar Saathi Portal ↗",
    actionUrl: "https://sancharsaathi.gov.in/",
    playbook: {
      overview: "In a SIM Swap or eSIM Hijack scam, attackers hijack your active mobile number by transferring it to a new physical SIM or eSIM profile they control. Because Indian banking, UPI, Aadhaar, and many corporate login systems rely on SMS OTPs bound to your mobile number, controlling your SIM gives criminals direct access to financial accounts and workplace logins. It targets salaried employees, business owners, and senior executives whose numbers are linked to high-limit bank accounts.",
      initialContact: {
        channel: "SMS & Follow-up Phone Call",
        message: "[Illustrative Educational Example]\nSMS from VM-TELCO-ALERT: \"Dear Customer, your SIM card is scheduled for suspension in 2 hours due to incomplete eKYC / 4G-to-5G SIM profile mismatch. Reply 'SIM' or forward the 20-digit SIM activation code from your SMS to complete verification.\"\nFollow-up Call: \"Sir, I am calling from your telecom priority desk. You will receive an eSIM confirmation SMS—just read out the 6-digit code so your number stays active.\""
      },
      howItWorks: [
        "Information gathering: The fraudster collects your mobile number, full name, date of birth, or PAN/Aadhaar details from phishing forms, social media, or leaked databases.",
        "Initiating the swap: They either visit a telecom retail outlet using forged KYC documents or trigger an online eSIM transfer / SIM replacement request.",
        "Tricking the victim (for eSIM/consent-based swaps): They call or message you posing as telecom support, pressuring you to forward an OTP, scan an eSIM QR code, or dial a USSD call-forwarding code.",
        "Network cut-off: Once the telecom operator activates the new SIM/eSIM, your genuine phone suddenly shows 'No Service', 'Emergency Calls Only', or loses mobile data.",
        "Account takeover: The attacker now receives all SMS OTPs, resets netbanking and UPI PINs, approves high-value transfers, and attempts resets on email and corporate SSO accounts."
      ],
      whatVictimSees: {
        screenTitle: "Phone Status Bar & Email Alert (Simulated Educational Example)",
        screenBody: "Signal Bar: ❌ No Service / Emergency Calls Only (at 2:15 PM on a normal workday)\n\nEmail Notification (on office Wi-Fi):\n\"Subject: New eSIM Profile Activated / SIM Change Completed\"\n\"Alert: Your UPI app was registered on a new device.\"\n\"Bank SMS (missed on phone, seen in email statement): INR 1,45,000 debited via IMPS.\"",
        caption: "Victims often notice nothing until their phone loses signal completely while email alerts show password resets or bank debits."
      },
      psychology: "Urgency and fear of service disruption. Losing mobile connectivity during work hours feels inconvenient, so employees rush to comply with a 'telecom support' caller before checking whether the request is genuine.",
      redFlags: [
        "Sudden unexplained 'No Service' or 'SOS Only' on your phone while colleagues on the same network have full signal.",
        "Receiving an unrequested SMS about SIM replacement, eSIM activation, or Mobile Number Portability (MNP).",
        "A caller claiming your SIM will be deactivated in 2 hours unless you share an OTP or forward a 20-digit SIM/eSIM code.",
        "Spam calls or missed-call floods just before your signal drops (used to distract you from reading genuine telecom warning SMS)."
      ],
      consequences: [
        "Financial loss: Rapid draining of savings accounts, credit cards, and overdraft limits via OTP-authorised transfers.",
        "Identity & account lockouts: Attackers reset passwords on personal Gmail, WhatsApp, and linked cloud accounts.",
        "Organisational risk: If your mobile number is used for corporate VPN, Microsoft 365/Google Workspace SMS MFA, or HR portals, attackers can attempt lateral access into company systems."
      ],
      prevention: [
        "Set a SIM PIN in your phone settings so a stolen physical SIM cannot be used in another handset.",
        "Enable Telecom DND and register an alternate recovery email with your telecom operator so SIM-change alerts still reach you.",
        "Switch personal and corporate logins from SMS OTP to hardware keys or authenticator apps (TOTP).",
        "Never share any OTP, eSIM QR code, or 20-digit SIM serial number over a phone call or WhatsApp."
      ],
      immediateAction: [
        "Do not wait—borrow a colleague's phone or use Wi-Fi immediately if your mobile network drops unexpectedly without an outage.",
        "Call your telecom provider's official customer care immediately to freeze the SIM and reverse any unauthorised eSIM/SIM swap.",
        "Call your banks' 24x7 fraud helplines to freeze debit/credit cards, netbanking, and UPI.",
        "Alert your company IT/Security desk if the compromised number is tied to corporate MFA or work accounts.",
        "Dial 1930 and file a complaint at cybercrime.gov.in with timestamps of signal loss and any bank transaction alerts."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline", detail: "Dial 1930 immediately (Golden Hour) to freeze fraudulent bank transfers.", url: "https://cybercrime.gov.in/" },
        { name: "DoT Sanchar Saathi (Chakshu & Know Your Mobile)", detail: "Check mobile numbers issued in your name and report telecom fraud.", url: "https://sancharsaathi.gov.in/" },
        { name: "Telecom Operator Fraud Desk", detail: "Contact Airtel, Jio, Vi, or BSNL official helpline from another phone to block the swapped SIM." }
      ]
    }
  },
  {
    id: "whatsapp-qr-linked-device-hijack",
    category: "messaging",
    platform: "WhatsApp Web / QR Code",
    tag: "Linked Device Hijack",
    severity: "high",
    title: "The WhatsApp QR Code / Linked Device Hijack",
    scam: "Fraudsters trick you into scanning a WhatsApp Web QR code or entering a 'Link with phone number' 8-character pairing code under the pretext of verifying a colleague's message, unlocking a PDF document, or claiming a reward. Once paired, the attacker runs your WhatsApp session silently on their browser, reads private and work chats, and messages your contacts asking for urgent money.",
    protection: "Never scan a WhatsApp Web QR code or enter an 8-digit 'Link a device' code sent by anyone. Regularly check WhatsApp Settings → Linked Devices and log out any browser or device you do not recognise.",
    sourceName: "CERT-In & I4C Cyber Dost Advisory",
    sourceUrl: "https://www.cert-in.org.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "CERT-In Official Portal ↗",
    actionUrl: "https://www.cert-in.org.in/",
    playbook: {
      overview: "WhatsApp allows up to four companion devices to stay linked to your primary phone. In a Linked Device Hijack, attackers exploit this legitimate feature by persuading you to scan their WhatsApp Web QR code or type in a pairing code. Unlike a full account takeover that logs you out, your own WhatsApp continues working normally—so the attacker can spy on messages and impersonate you to coworkers, family, and clients without you realising it.",
      initialContact: {
        channel: "WhatsApp Message from a Compromised Friend or Unknown HR/Vendor",
        message: "[Illustrative Educational Example]\n\"Hey! My WhatsApp is glitching on laptop and I need to verify this group invite/invoice PDF. Open WhatsApp → Linked Devices → Link a Device and enter this code: K7M2-9P4Q. Takes 5 seconds, please help!\""
      },
      howItWorks: [
        "Account setup: The attacker opens web.whatsapp.com on their computer and generates a login QR code or an 8-character 'Link with phone number' code.",
        "Social engineering: Using a compromised friend's account, a fake HR message, or a bogus delivery/discount link, they ask you to scan the QR code or enter the pairing code inside 'Linked Devices'.",
        "Silent pairing: As soon as you approve it, the attacker's browser syncs your recent chats, group conversations, and contact list.",
        "Impersonation & lateral spread: The attacker messages your office colleagues, manager, or family members asking for an urgent ₹15,000–₹40,000 UPI transfer ('stuck in a meeting, will return by evening') and repeats the QR trick on your contacts."
      ],
      whatVictimSees: {
        screenTitle: "WhatsApp 'Linked Devices' Screen (Simulated Educational Example)",
        screenBody: "WhatsApp → Linked Devices\n\nDevice Status:\n• Google Chrome (Windows) — Last active today at 3:42 PM  [UNKNOWN LOCATION]\n\nMeanwhile, your colleague pings you on Slack/phone:\n\"Hey, did you just WhatsApp me asking for ₹25,000 on a stranger's UPI ID?\"",
        caption: "Because your phone stays logged in, the first clue is often a colleague calling to ask why you requested money—or an unfamiliar browser listed under Linked Devices."
      },
      psychology: "Trust and helpfulness. When the request appears to come from a friend, teammate, or familiar vendor, employees want to help quickly and do not realise that 'Linked Devices' grants full live chat access.",
      redFlags: [
        "Anyone asking you to open WhatsApp → Linked Devices to 'verify', 'unlock a file', 'join a group', or 'receive a voucher'.",
        "Requests to read out or enter an 8-character alphanumeric pairing code.",
        "An unfamiliar Windows, macOS, or Linux browser entry appearing under Linked Devices.",
        "Contacts telling you they received urgent money requests from your WhatsApp number."
      ],
      consequences: [
        "Financial fraud against contacts: Colleagues, clients, or family members send money believing they are helping you.",
        "Confidential data exposure: Attackers can read sensitive HR, finance, client, or project chats synced to WhatsApp Web.",
        "Reputational damage: Your identity is used to spread the same hijack or phishing links across workplace groups."
      ],
      prevention: [
        "Treat WhatsApp 'Linked Devices' like giving someone an unlocked copy of your phone—only pair browsers on computers you physically own and lock.",
        "Enable WhatsApp Two-Step Verification (6-digit PIN) under Settings → Account.",
        "Audit Settings → Linked Devices once a week and immediately log out unknown sessions.",
        "Always verify urgent money requests from coworkers or friends via a direct voice call."
      ],
      immediateAction: [
        "Open WhatsApp → Settings → Linked Devices and tap 'Log out' on every unrecognised device immediately.",
        "Enable or reset your Two-Step Verification PIN in WhatsApp.",
        "Broadcast a clear warning in active family and office groups that your account was briefly accessed and to ignore any money requests.",
        "If any contact transferred money, advise them to call 1930 immediately and report at cybercrime.gov.in."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline", detail: "Call 1930 if any contact transferred money to the impersonator.", url: "https://cybercrime.gov.in/" },
        { name: "CERT-In Incident Reporting", detail: "Report enterprise WhatsApp impersonation or data exposure affecting workplace teams.", url: "https://www.cert-in.org.in/" },
        { name: "WhatsApp In-App Support", detail: "Report impersonating or compromised sender accounts inside WhatsApp Settings → Help." }
      ]
    }
  },
  {
    id: "fake-upi-autopay-mandate-scam",
    category: "banking",
    platform: "UPI Autopay / Collect Request",
    tag: "UPI Mandate Fraud",
    severity: "critical",
    title: "The Fake UPI Autopay / Mandate Approval Scam",
    scam: "Fraudsters pose as customer care, OTT/telecom billing teams, or marketplace buyers and send a UPI Autopay mandate request disguised as a 'refund approval', 'subscription cancellation', or 'KYC renewal'. When you enter your UPI PIN, you do not receive money—you authorise recurring automatic debits that quietly drain your bank account.",
    protection: "Entering your UPI PIN is ALWAYS for paying or authorising a debit—never to receive a refund or cancel a plan. Regularly inspect the 'UPI Autopay / Mandates' section in your UPI app and revoke any unknown mandate.",
    sourceName: "NPCI & RBI Digital Payment Safety",
    sourceUrl: "https://www.npci.org.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "NPCI Official Safety Info ↗",
    actionUrl: "https://www.npci.org.in/",
    playbook: {
      overview: "UPI Autopay was built by NPCI for legitimate recurring bills like OTT subscriptions, SIPs, and utility bills. Fraudsters abuse this feature by disguising an Autopay creation request as a 'refund credit', 'cashback claim', or 'auto-debit cancellation'. Because the prompt shows a small initial amount or misleading merchant name like 'Refund Desk', victims enter their UPI PIN and unknowingly lock in recurring debits.",
      initialContact: {
        channel: "Phone Call + In-App UPI Collect / Mandate Notification",
        message: "[Illustrative Educational Example]\nCaller: \"Hello, your annual OTT/antivirus plan was charged ₹4,999 by mistake. To cancel auto-renewal and receive your instant ₹4,999 refund, open your UPI app, tap the pending Autopay/Mandate notification, and enter your UPI PIN.\""
      },
      howItWorks: [
        "Pretext call or message: The scammer claims you were overcharged for a subscription, insurance policy, or failed order—or pretends to be a buyer sending an advance.",
        "Sending the mandate request: Instead of sending money, they trigger a UPI Autopay mandate creation request to your UPI ID.",
        "Deceptive instruction: They tell you that entering your UPI PIN 'completes the cancellation' or 'unlocks the refund credit'.",
        "PIN authorisation: Once you enter your UPI PIN, the mandate becomes active and allows scheduled or repeated debits up to the mandated cap without asking for your PIN again."
      ],
      whatVictimSees: {
        screenTitle: "UPI App Mandate Approval Prompt (Simulated Educational Example)",
        screenBody: "UPI Autopay Request\nMerchant: DIGITAL-REFUND-SERVICES\nFrequency: As Presented / Weekly\nMax Mandate Amount: ₹15,000\nAction Button: [Approve & Enter UPI PIN]",
        caption: "Notice the words 'Autopay Request' and 'Max Mandate Amount'—approving with a UPI PIN authorises money to leave your account, never to enter it."
      },
      psychology: "Loss aversion and relief. Victims worried about losing ₹4,999 to an unwanted renewal are eager to 'cancel' quickly and overlook the mandate wording on their UPI screen.",
      redFlags: [
        "Anyone claiming you must approve a UPI mandate or enter your UPI PIN to receive a refund or cancel a subscription.",
        "Unfamiliar merchant names like 'Refund Desk', 'Customer Support', or personal-looking handles on an Autopay request.",
        "Mandate requests showing 'Frequency: As Presented' or a high maximum amount (e.g. ₹15,000) for a small refund."
      ],
      consequences: [
        "Repeated unauthorised debits: Funds can be pulled automatically on schedule or 'as presented' until the mandate is revoked or the account is empty.",
        "Delayed detection: Small recurring debits may go unnoticed for days if SMS alerts are missed."
      ],
      prevention: [
        "Memorise the golden rule of UPI: You NEVER need to enter your UPI PIN to receive money or cancel a service.",
        "Always read the full UPI prompt ('Pay to' vs 'Autopay Mandate') before touching the PIN pad.",
        "Open your UPI app's 'Autopay / Mandates' menu monthly and pause or revoke anything you did not intentionally set up."
      ],
      immediateAction: [
        "Open your UPI app immediately, go to Autopay / Mandates, and REVOKE / DELETE the fraudulent mandate.",
        "Call your bank's fraud helpline to block further UPI debits if needed and check recent account statements.",
        "Dial 1930 immediately if any money has already been debited, and file a report at cybercrime.gov.in with the UPI Reference / UTR number."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline", detail: "Dial 1930 within the Golden Hour to freeze debited funds.", url: "https://cybercrime.gov.in/" },
        { name: "NPCI UPI Dispute Portal", detail: "Raise an unauthorised UPI transaction or mandate dispute via your UPI app and NPCI.", url: "https://www.npci.org.in/" },
        { name: "RBI Sachet / Banking Ombudsman", detail: "Escalate unresolved bank disputes through RBI's official grievance channels.", url: "https://sachet.rbi.org.in/" }
      ]
    }
  },
  {
    id: "instant-loan-app-digital-blackmail",
    category: "apk-malware",
    platform: "Malicious Loan App / Contacts",
    tag: "Loan App Extortion",
    severity: "critical",
    title: "The Instant Loan App / Digital Blackmail Scam",
    scam: "Unlicensed instant loan apps—often downloaded via APK links, social media ads, or rogue app clones—promise 5-minute 'no paperwork' credit. During setup, they demand access to your phone contacts, photo gallery, and call logs, then disburse a tiny amount (or nothing at all) and extort multiple times the sum by threatening to send morphed photos to your family and office colleagues.",
    protection: "Never install loan apps from WhatsApp/SMS APK links or unverified ads. Borrow only from RBI-registered banks or NBFCs, never grant contacts/gallery permissions to financial apps, and never pay extortion demands—paying encourages further blackmail.",
    sourceName: "RBI Sachet & I4C Cybercrime Portal",
    sourceUrl: "https://sachet.rbi.org.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "Verify Lenders on RBI Sachet ↗",
    actionUrl: "https://sachet.rbi.org.in/",
    playbook: {
      overview: "Predatory and illegal instant loan apps target employees facing short-term cash crunches or medical expenses. Even if the victim repays the original amount—or declines the loan mid-way—the app's operators use the harvested contact list and gallery photos to run coordinated digital blackmail via WhatsApp messages and abusive calls to relatives and coworkers.",
      initialContact: {
        channel: "SMS / Social Media Ad / WhatsApp Link",
        message: "[Illustrative Educational Example]\n\"Pre-approved Instant Cash ₹50,000 in 3 minutes! Zero CIBIL check, Aadhaar & PAN only. Download FastCash-Pro APK now: [shortened link]\""
      },
      howItWorks: [
        "Baiting with instant credit: Social ads or SMS links promote effortless 7-day loans with no credit score check.",
        "Excessive permission harvesting: Upon installation, the app demands full access to Contacts, Storage/Photos, Camera, Call Logs, and Location before showing any loan terms.",
        "Trap disbursement: A small sum (for example, ₹3,200 out of a ₹5,000 'loan') is credited with hidden 40% processing fees and a 7-day repayment deadline.",
        "Harassment & extortion: Even before the due date—or after repayment—recovery agents send abusive WhatsApp messages with fabricated/morphed images of the victim to their parents, spouse, and office contacts demanding more money."
      ],
      whatVictimSees: {
        screenTitle: "App Permission Prompt & Extortion WhatsApp (Simulated Educational Example)",
        screenBody: "App Prompt: \"Allow FastCash-Pro to access your Contacts, Photos & Media, and Call Logs?\" [ALLOW]\n\n7 Days Later (WhatsApp from unknown international/VoIP number):\n\"Your loan overdue ₹12,500. Pay in 1 hour or we will forward this edited photo to all 340 numbers in your contact list including [Manager Name].\"",
        caption: "Once contacts and photos are uploaded at install time, uninstalling the app alone does not erase the copy on the fraudster's server—making prevention and official reporting essential."
      },
      psychology: "Shame, social panic, and financial stress. Victims fear humiliation at their workplace or among relatives, which pushes them to pay repeated extortion demands in silence.",
      redFlags: [
        "Loan offers distributed as .apk files or via WhatsApp/Telegram instead of official RBI-registered bank/NBFC channels.",
        "Short 7-day or 14-day repayment windows with huge upfront 'processing deductions'.",
        "Apps demanding access to your Contact List and Photo Gallery to evaluate a loan.",
        "No clear NBFC partner name, RBI registration number, or physical grievance officer listed."
      ],
      consequences: [
        "Severe financial drain: Victims often take more loans to pay off extortionists, spiralling into debt.",
        "Privacy breach: Personal photos and family/colleague phone numbers are exposed to harassment.",
        "Workplace disruption: Recovery callers may spam office reception or colleagues, creating intense psychological distress."
      ],
      prevention: [
        "Verify any digital lending app's NBFC partner on RBI's official list or RBI Sachet before installing.",
        "Deny Contacts and Photos/Gallery permissions to any lending app; genuine RBI-regulated digital lenders do not need your contact book.",
        "Never download financial apps via browser .apk links."
      ],
      immediateAction: [
        "Stop paying extortionists immediately—paying does not stop the harassment.",
        "Switch off the app's permissions, uninstall it, and run a mobile security scan.",
        "Save screenshots of all threatening chats, caller numbers, UPI IDs, and bank account details used by the scammers.",
        "Inform trusted family members and your HR/manager proactively that your phone data was targeted by a known cyber extortion scam.",
        "File a complaint on cybercrime.gov.in (under 'Report Cyber Crime' / Loan App harassment) and dial 1930."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Portal & Helpline 1930", detail: "Report extortion messages, morphed images, and payment accounts.", url: "https://cybercrime.gov.in/" },
        { name: "RBI Sachet Portal", detail: "Report unauthorised digital lending apps operating illegally.", url: "https://sachet.rbi.org.in/" },
        { name: "DoT Sanchar Saathi Chakshu", detail: "Report threatening international/local numbers used for harassment.", url: "https://sancharsaathi.gov.in/" }
      ]
    }
  },
  {
    id: "ai-deepfake-video-sextortion-scam",
    category: "messaging",
    platform: "Video Call / Social Media",
    tag: "Deepfake Sextortion",
    severity: "critical",
    title: "The AI Deepfake Video / Sextortion Scam",
    scam: "Fraudsters initiate an unsolicited video call from an attractive stranger's profile—or scrape your public LinkedIn/Instagram photos—and use AI face-swap/deepfake tools to fabricate compromising videos. They immediately threaten to send the video to your family, LinkedIn connections, or HR department unless you pay hush money.",
    protection: "Never answer unexpected video calls from unknown numbers. Lock down social media friend lists and public profile photos, never pay blackmailers, and preserve screenshots immediately for Cyber Police.",
    sourceName: "I4C & State Cyber Police Advisory",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "Report at Cybercrime.gov.in ↗",
    actionUrl: "https://cybercrime.gov.in/",
    playbook: {
      overview: "Modern sextortion combines classic video-call recording traps with AI deepfake face-swapping. Even if a victim never appears inappropriately on camera, attackers overlay the victim's face from social media photos onto explicit footage. They target professionals, students, and executives, using LinkedIn and Instagram follower lists as leverage.",
      initialContact: {
        channel: "WhatsApp / Instagram / Facebook Messenger Video Call",
        message: "[Illustrative Educational Example]\n11:15 PM: Unknown WhatsApp profile sends a friendly 'Hi' followed within seconds by a direct video call.\n11:17 PM (Message after call ends): \"Your video is recorded and ready. Look at your Instagram followers / office LinkedIn list—send ₹35,000 in 15 minutes or I upload this to everyone now.\""
      },
      howItWorks: [
        "Reconnaissance: Attackers collect your public profile pictures and identify your family members, friends, or workplace on Facebook, Instagram, or LinkedIn.",
        "The trap or deepfake: Either they lure you into answering a short video call where pre-recorded explicit footage plays alongside your camera feed, or they use AI tools to swap your face onto a fabricated clip without any call.",
        "Rapid extortion: Within minutes, they send a screen recording showing the fabricated video next to screenshots of your contacts' profiles.",
        "Escalating demands: If you pay once, they pretend a 'senior officer' or 'YouTube upload team' needs a second and third payment to delete the file."
      ],
      whatVictimSees: {
        screenTitle: "Extortion Chat Screen (Simulated Educational Example)",
        screenBody: "[Forwarded 12-second screen recording showing your face in an AI-altered video]\n\n\"I already tagged 4 of your relatives and your company HR page. Pay ₹35,000 to UPI [redacted] in 10:00 minutes or I press Send.\"",
        caption: "Fraudsters often stage fake 'upload in progress' screenshots to create maximum panic within a 10-minute countdown."
      },
      psychology: "Panic, embarrassment, and time pressure. Fear of permanent career or family damage causes rational people to pay before verifying whether the attacker can—or will—actually publish anything.",
      redFlags: [
        "Late-night or unsolicited video calls from unknown profiles on WhatsApp, Instagram, or Messenger.",
        "Immediate blackmail threats featuring a 10-minute countdown and screenshots of your social media follower list.",
        "Demands for payment via UPI, gift cards, or crypto to 'delete the video permanently'."
      ],
      consequences: [
        "Repeated financial extortion: Paying once confirms you are willing to pay, leading to endless follow-up demands.",
        "Severe emotional distress and anxiety.",
        "Possible reputational embarrassment if fabricated media is sent to contacts before accounts are locked down."
      ],
      prevention: [
        "Enable 'Silence Unknown Callers' in WhatsApp Privacy settings and restrict who can call you on social apps.",
        "Make Instagram/Facebook accounts private and hide your friend/follower lists from public view.",
        "Never accept video calls from strangers, and keep your camera covered or angled away if answering an unknown call."
      ],
      immediateAction: [
        "Do NOT pay a single rupee—payment never buys permanent deletion.",
        "Do NOT delete the chat right away; take clear screenshots of the caller's profile, phone number, threatening messages, and any payment handles.",
        "Lock down your social media privacy settings immediately and temporarily deactivate public profiles if needed.",
        "Block the number after saving evidence, dial 1930, and file a confidential complaint at cybercrime.gov.in (you can also use StopNCII.org to hash/block non-consensual intimate images across participating platforms)."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Portal", detail: "File an extortion / morphed content complaint online (anonymous/victim-protected handling).", url: "https://cybercrime.gov.in/" },
        { name: "National Cyber Crime Helpline 1930", detail: "Call 1930 immediately if you already transferred money.", url: "https://cybercrime.gov.in/" },
        { name: "StopNCII.org", detail: "Generate a digital hash to help participating platforms block non-consensual intimate or deepfake imagery.", url: "https://stopncii.org/" }
      ]
    }
  },
  {
    id: "romance-to-investment-pig-butchering",
    category: "banking",
    platform: "Dating Apps / Fake Crypto & Trading",
    tag: "Pig Butchering",
    severity: "critical",
    title: "The Romance-to-Investment / Pig Butchering Scam",
    scam: "Fraudsters build a warm, patient online friendship or romantic relationship over weeks on dating apps, LinkedIn, or Instagram—often using stolen photos or AI-enhanced personas—before casually introducing a 'guaranteed' crypto, forex, or gold trading platform. Initial small withdrawals succeed to build trust, followed by massive losses when you deposit life savings and are blocked from withdrawing.",
    protection: "Never mix online romance or unverified social connections with financial investments. Verify any trading platform with SEBI before depositing funds, and treat any request to move from a dating app to WhatsApp/Telegram to 'invest together' as a major red flag.",
    sourceName: "I4C & SEBI Investor Alert",
    sourceUrl: "https://www.sebi.gov.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "Verify SEBI Intermediaries ↗",
    actionUrl: "https://www.sebi.gov.in/",
    playbook: {
      overview: "Known globally as 'Pig Butchering' (Sha Zhu Pan), this long-con scam combines emotional grooming with fake investment platforms. Unlike fast-moving phishing scams, scammers invest weeks of daily conversation, empathy, and fake lifestyle photos before introducing a 'side income' opportunity in cryptocurrency, forex, or commodities.",
      initialContact: {
        channel: "Dating App / LinkedIn / Wrong-Number WhatsApp",
        message: "[Illustrative Educational Example]\nWeek 1: \"Hi, sorry I think I saved the wrong number for my yoga studio—nice meeting you anyway! What do you do?\"\nWeek 4 (after daily chats): \"By the way, my uncle works with an institutional gold/USDT liquidity desk. I made ₹42,000 today in 20 minutes—want me to show you how with just ₹10,000?\""
      },
      howItWorks: [
        "Grooming & trust building: The scammer chats daily for 2–6 weeks, mirrors your interests, and avoids live unscripted video meetings.",
        "Casual introduction of wealth: They mention profitable side trades and offer to 'teach' you using a custom trading website or sideloaded app.",
        "The hook (small withdrawal): You deposit ₹10,000, see fake 20% profits on the dashboard, and are allowed to withdraw ₹12,000 to your real bank account.",
        "Escalation: Convinced the platform is real, you invest lakhs—sometimes taking personal loans—while the fake dashboard shows huge paper gains.",
        "The freeze: When you try to withdraw a large sum, 'customer support' demands 20–30% 'capital gains tax', 'AML verification deposit', or 'liquidity fee' before vanishing."
      ],
      whatVictimSees: {
        screenTitle: "Fraudulent Trading Dashboard (Simulated Educational Example)",
        screenBody: "Account Balance: $48,650 (Simulated Profit: +312%)\nWithdrawal Request: $40,000 — STATUS: FROZEN\n\nSupport Notice: \"Your account triggered Anti-Money Laundering review. Deposit 20% ($8,000) within 48 hours to unlock withdrawal.\"",
        caption: "Every number on the trading app is fabricated by the scammers; real money sent via UPI or crypto left your control the moment you deposited it."
      },
      psychology: "Emotional attachment, loneliness, and sunk-cost fallacy. Once victims feel emotionally invested in the 'partner' and have seen one small successful withdrawal, they ignore outside warnings.",
      redFlags: [
        "An online match or 'wrong-number' contact who quickly moves to WhatsApp/Telegram, showers affection, and refuses unscripted in-person or video meetings.",
        "Anyone steering conversations toward crypto, forex, or gold trading on an unfamiliar website or custom app.",
        "Allowing a small initial withdrawal, then demanding 'taxes' or 'verification fees' upfront to release larger profits.",
        "Instructing you to transfer investment funds to rotating personal bank accounts or unknown UPI IDs."
      ],
      consequences: [
        "Catastrophic financial loss: Victims frequently lose entire life savings, retirement funds, and borrowed money.",
        "Severe emotional trauma from simultaneous financial ruin and romantic betrayal.",
        "Risk of unknowingly receiving funds from other victims during 'small profit payouts', which can trigger bank account freezes."
      ],
      prevention: [
        "Never invest money through platforms recommended by someone you have only met online.",
        "Check whether any trading app or advisor is registered with SEBI (sebi.gov.in) before transferring a single rupee.",
        "Never pay upfront 'tax' or 'unlock fees' to withdraw your own money—legitimate platforms deduct applicable taxes automatically or let you file them yourself."
      ],
      immediateAction: [
        "Stop all deposits immediately, including any 'tax' or 'unlock fee' demands.",
        "Preserve all chat logs, profile photos, website URLs, crypto wallet addresses, and bank/UPI transaction receipts.",
        "Dial 1930 immediately and submit a detailed complaint at cybercrime.gov.in.",
        "Notify your bank immediately if you shared bank credentials or deposited via IMPS/NEFT/UPI."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Report fraudulent investment websites, bank/UPI mule accounts, and chat logs.", url: "https://cybercrime.gov.in/" },
        { name: "SEBI Investor Grievance / SCORES", detail: "Check and report unregistered investment advisory or bogus trading schemes.", url: "https://www.sebi.gov.in/" },
        { name: "CERT-In", detail: "Report malicious trading APK downloads or phishing domains.", url: "https://www.cert-in.org.in/" }
      ]
    }
  },
  {
    id: "fake-bank-refund-transaction-reversal",
    category: "banking",
    platform: "Phone Call / Screen Share",
    tag: "Bank Refund Fraud",
    severity: "critical",
    title: "The Fake Bank Refund / Transaction Reversal Scam",
    scam: "Scammers impersonate bank fraud-desk officers or customer care agents—often right after you post a complaint on social media or search for a helpline online—and offer an instant 'transaction reversal' or 'failed payment refund'. They trick you into installing a screen-sharing app or entering netbanking credentials and OTPs on a fake refund form, emptying your account.",
    protection: "Real banks NEVER ask for OTPs, CVV, netbanking passwords, or screen-sharing apps to process a refund or transaction reversal. Use only the helpline number printed on the back of your card or inside your official banking app.",
    sourceName: "RBI Kehta Hai & CERT-In",
    sourceUrl: "https://www.rbi.org.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "RBI Consumer Guidance ↗",
    actionUrl: "https://www.rbi.org.in/",
    playbook: {
      overview: "Whenever a customer experiences a failed UPI payment, double debit, or delayed refund, anxiety runs high. Fraudsters monitor public complaints on X/Twitter or run fake Google Ads for bank customer care numbers. Posing as helpful bank executives, they guide victims into handing over full control of their banking session under the guise of 'reversing the failed transaction'.",
      initialContact: {
        channel: "Phone Call (often triggered after searching for customer care or posting on social media)",
        message: "[Illustrative Educational Example]\n\"Good afternoon, I am calling from [Bank Name] Priority Refund Desk regarding your failed ₹6,500 transaction. To credit the reversal immediately, please open the refund verification link I just sent on WhatsApp—or install AnyDesk/TeamViewer so our server can push the credit.\""
      },
      howItWorks: [
        "Intercepting distressed customers: Scammers either reply to your public social media complaint using a lookalike handle or answer a fake helpline number listed on search engines.",
        "Building false credibility: They use banking jargon ('settlement server', 'reversal token', 'RBI chargeback code') to sound official.",
        "Credential or device capture: They either send a phishing link asking for netbanking login/card CVV/OTP, or ask you to install a remote-access app (AnyDesk, TeamViewer, RustDesk) to 'approve the refund'.",
        "Account drain: While watching your screen or using your harvested OTPs, they transfer funds out or raise your netbanking/UPI limits."
      ],
      whatVictimSees: {
        screenTitle: "Fake Refund Form / Remote Access Prompt (Simulated Educational Example)",
        screenBody: "Webpage: bank-instant-refund-desk[.]example\n\"Enter Account / Card Details to Receive ₹6,500 Reversal\"\n• Debit Card Number & CVV: [________]\n• Netbanking Password: [________]\n• Enter 6-digit Refund Verification OTP: [______]",
        caption: "A genuine bank refund is automatic or processed internally via a ticket number—it never requires your CVV, password, or OTP."
      },
      psychology: "Frustration and urgency to recover stuck money. People who already lost ₹5,000 to a failed payment lower their guard when someone promises an immediate fix.",
      redFlags: [
        "Calling a customer care number found via Google search ads or random social media replies instead of your bank's official app/card back.",
        "Any agent asking you to install AnyDesk, TeamViewer, or any screen-sharing app.",
        "Forms or callers asking for CVV, ATM PIN, netbanking password, or an OTP to 'credit' a refund."
      ],
      consequences: [
        "Immediate unauthorised bank/card debits far exceeding the original failed transaction.",
        "Compromise of saved passwords or corporate emails if screen-sharing was active."
      ],
      prevention: [
        "Save your bank's official toll-free helpline from the back of your debit/credit card or inside the bank's official mobile app.",
        "Never install remote-access or screen-sharing apps on a personal or work phone for any banking, delivery, or utility support.",
        "Never enter CVV, PIN, or OTP to receive a refund."
      ],
      immediateAction: [
        "Disconnect Wi-Fi and mobile data immediately if you installed a screen-sharing app, then uninstall it.",
        "Call your bank's genuine 24x7 helpline immediately to block cards, freeze netbanking, and change passwords from a clean device.",
        "Dial 1930 within the Golden Hour and file a report at cybercrime.gov.in."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930", detail: "Dial 1930 immediately to initiate an inter-bank fund freeze.", url: "https://cybercrime.gov.in/" },
        { name: "RBI Sachet & Banking Ombudsman (CMS)", detail: "Report unauthorised bank debits and escalate if bank resolution stalls.", url: "https://sachet.rbi.org.in/" },
        { name: "CERT-In", detail: "Report fake banking phishing domains and spoofed support numbers.", url: "https://www.cert-in.org.in/" }
      ]
    }
  },
  {
    id: "work-from-home-registration-fee-scam",
    category: "messaging",
    platform: "WhatsApp / Job Portals",
    tag: "Fake Job Fee",
    severity: "high",
    title: "The Work-from-Home Registration Fee Scam",
    scam: "Fake recruiters send tempting WhatsApp messages, emails, or job-portal offers promising ₹2,500–₹4,000 per day for simple remote data entry, form filling, or brand-promotion tasks. Before releasing 'project files' or 'company laptop dispatch', they demand upfront registration, training, ID-card, or background-verification fees—then disappear or invent legal penalties.",
    protection: "Legitimate employers NEVER charge candidates for registration, training, laptop shipping, or background verification. Always verify job offers on the company's official careers page before paying a rupee or sharing identity documents.",
    sourceName: "I4C & PIB Fact Check",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "Report Fake Jobs on 1930 ↗",
    actionUrl: "https://cybercrime.gov.in/",
    playbook: {
      overview: "Work-from-home registration fee scams target job seekers, students, homemakers, and employees looking for secondary income. Fraudsters impersonate well-known Indian IT companies, e-commerce brands, or international publishing houses, offering unrealistic daily pay for minimal effort and monetising the victim through stacked upfront 'processing fees'.",
      initialContact: {
        channel: "WhatsApp / Email / SMS",
        message: "[Illustrative Educational Example]\n\"HR Desk Notice: Your resume was shortlisted for Part-Time Work-From-Home Data Entry & Brand Verification. Earn ₹3,000/day (2 hrs flexible). No interview required! Pay ₹999 refundable security & ID registration fee to receive login credentials today.\""
      },
      howItWorks: [
        "Mass outreach: Fraudsters send bulk WhatsApp messages or emails using scraped job-portal phone numbers.",
        "Fake offer letter: Once you express interest, they send an official-looking PDF offer letter with a stolen corporate logo.",
        "Upfront fee demand: Before work starts, they ask for ₹500–₹2,500 for 'registration', 'portal activation', 'background check', or 'laptop courier insurance'.",
        "Escalating fee chain: After the first payment, they invent 'GST clearance', 'salary account activation', or 'agreement stamp duty' fees.",
        "Intimidation (in data-entry variants): Some scams give impossible typing tasks, reject the work for 'accuracy errors', and threaten fake legal notices demanding ₹15,000+ in 'breach penalties'."
      ],
      whatVictimSees: {
        screenTitle: "Fake Offer & Fee Demand (Simulated Educational Example)",
        screenBody: "PDF Header: [Stolen Corporate Logo] — APPOINTMENT LETTER\n\"Role: Remote Data Associate | Stipend: ₹3,000/day\"\n\nHR WhatsApp Follow-up:\n\"Please transfer ₹1,450 refundable ID & Training Portal fee to UPI [redacted] to unlock your Batch-4 login ID.\"",
        caption: "Real companies deduct statutory taxes from salary after you work—they never ask recruits to pay UPI fees to unlock an employee portal."
      },
      psychology: "Hope for financial independence and sunk-cost pressure. Once someone pays ₹999, they feel pressured to pay another ₹2,000 so they do not 'lose' the job offer.",
      redFlags: [
        "Guaranteed high daily earnings (e.g. ₹3,000/day) with zero interview or skill screening.",
        "HR communication happening solely via personal WhatsApp/Telegram numbers or Gmail/Yahoo addresses instead of a verified company domain.",
        "Any request to pay for registration, training, ID cards, background verification, or laptop courier charges.",
        "Threats of 'legal notice' or 'penalty fees' if you refuse to finish an impossible typing task."
      ],
      consequences: [
        "Direct financial loss across multiple 'refundable' fee instalments.",
        "Identity theft risk if Aadhaar, PAN, and bank details were submitted on fake onboarding forms.",
        "Psychological stress from fabricated legal-notice threats."
      ],
      prevention: [
        "Apply the universal hiring rule: legitimate employers pay you; they never ask you to pay for a job, kit, or verification.",
        "Cross-check any offer letter directly on the employer's official careers portal.",
        "Never upload Aadhaar/PAN scans to unverified Google Forms or WhatsApp numbers."
      ],
      immediateAction: [
        "Stop all further payments immediately and ignore fake 'legal notice' threats sent over WhatsApp.",
        "Save screenshots of the offer letter, recruiter's phone number, UPI IDs, and payment receipts.",
        "Dial 1930 and file a complaint at cybercrime.gov.in.",
        "If you shared PAN/Aadhaar copies, monitor your credit report and lock your Aadhaar biometrics on the official UIDAI portal/mAadhaar app."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Report fake recruiters, UPI IDs, and extortion/legal-threat messages.", url: "https://cybercrime.gov.in/" },
        { name: "DoT Sanchar Saathi Chakshu", detail: "Report WhatsApp/SMS job scam sender numbers.", url: "https://sancharsaathi.gov.in/" }
      ]
    }
  },
  {
    id: "money-mule-bank-account-rental",
    category: "banking",
    platform: "Telegram / Bank Account",
    tag: "Money Mule Trap",
    severity: "critical",
    title: "The Money Mule / Bank Account Rental Scam",
    scam: "Fraudsters on Telegram, Instagram, or college/job groups offer easy monthly 'commissions' (2%–5% per transaction or ₹10,000/week) just to receive money in your bank account and forward it via UPI, IMPS, or crypto—or to 'rent out' your savings account and ATM card. The money moving through your account is stolen from other cybercrime victims, making YOU the primary suspect when police and banks freeze accounts.",
    protection: "Never allow anyone—not even a friend or 'online employer'—to use your bank account, UPI ID, or debit card to route funds, and never accept commissions to forward money.",
    sourceName: "RBI & I4C Anti-Mule Advisory",
    sourceUrl: "https://www.rbi.org.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "RBI Safe Banking Advisory ↗",
    actionUrl: "https://www.rbi.org.in/",
    playbook: {
      overview: "Cybercrime syndicates cannot withdraw stolen funds directly from their own accounts without immediate arrest. Instead, they recruit 'Money Mules'—often students, job seekers, or salaried employees looking for passive income—to receive stolen money and pass it onward. Under Indian law and RBI/I4C enforcement, allowing your account to launder fraud proceeds can lead to full bank freezes, blacklisting, and criminal prosecution.",
      initialContact: {
        channel: "Telegram / Instagram DM / Part-Time Job Ad",
        message: "[Illustrative Educational Example]\n\"Need active Savings Account holders for our payment gateway & gaming settlement desk! Just receive funds and forward to our vendor UPI/USDT. Earn 3% daily commission (₹5,000–₹15,000/week) sitting at home. Zero investment!\""
      },
      howItWorks: [
        "Recruitment: Scammers advertise 'payment agent', 'escrow handler', or 'account rental' gigs offering easy commissions.",
        "Account onboarding: Either they ask you to hand over your netbanking credentials/ATM card/SIM, or they instruct you to act as a manual forwarder.",
        "Routing stolen money: When another victim is cheated (for example, in a Digital Arrest or Fake IPO scam), their money is deposited straight into your account.",
        "Layering: You immediately transfer 95–97% of those funds to another mule account or crypto wallet, keeping 3–5% as your 'commission'.",
        "Law enforcement freeze: When the original victim dials 1930, the automated inter-bank trail immediately freezes YOUR bank account, flags your PAN, and triggers police notices."
      ],
      whatVictimSees: {
        screenTitle: "Account Freeze Notice (Simulated Educational Example)",
        screenBody: "Bank SMS / Email Notice:\n\"Your Savings Account XXXX4821 has been placed on DEBIT FREEZE / LIEN marked (₹2,50,000) pursuant to Cyber Crime Portal Complaint Ack No. [redacted] under Section 106 BNSS / 1930 Trail.\"",
        caption: "Even if you only kept a ₹5,000 'commission', the entire ₹2,50,000 lien and police inquiry lands on the account holder whose KYC is on the bank account."
      },
      psychology: "Greed disguised as harmless 'freelance payment processing'. Fraudsters reassure recruits with fake company registration certificates so it feels like a normal fintech job.",
      redFlags: [
        "Any job or 'side hustle' paying you a percentage simply to receive and forward money through your personal bank account.",
        "Requests to rent, sell, or hand over your bank account kit, netbanking login, debit card, or linked SIM.",
        "Explaining away large random deposits as 'gaming', 'forex', or 'merchant overflow'."
      ],
      consequences: [
        "Immediate bank account freeze across one or multiple accounts linked to your PAN.",
        "Criminal investigation for abetting cyber fraud or money laundering.",
        "Loss of salary access, loan eligibility damage, and severe career impact for corporate employees."
      ],
      prevention: [
        "Treat your bank account and UPI ID strictly for your own personal transactions.",
        "Decline any remote job that involves receiving funds into your personal account and transferring them onward.",
        "Never share your netbanking password, debit card, PIN, or SIM with anyone."
      ],
      immediateAction: [
        "Stop all transfers immediately if you suspect you were recruited as a money mule.",
        "Do NOT delete Telegram/WhatsApp chats with the recruiters—they are vital evidence showing how you were recruited.",
        "Proactively report the recruiter's handles and transaction details at cybercrime.gov.in and notify your home bank branch in writing."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Portal & Helpline 1930", detail: "Report account-rental recruiters and suspicious inbound transfers.", url: "https://cybercrime.gov.in/" },
        { name: "Your Home Bank Branch / Nodal Officer", detail: "Submit written proof and chat logs if suspicious funds entered your account." },
        { name: "RBI Sachet", detail: "Report illegal deposit/payment-agent schemes.", url: "https://sachet.rbi.org.in/" }
      ]
    }
  },
  {
    id: "aadhaar-pan-update-identity-theft",
    category: "transport",
    platform: "SMS / Fake Govt Portal",
    tag: "Aadhaar / PAN Theft",
    severity: "high",
    title: "The Aadhaar / PAN Update and Identity Theft Scam",
    scam: "Fraudsters send SMS or WhatsApp messages warning that your PAN card will be deactivated, your Aadhaar biometrics need urgent re-verification, or your PAN-Aadhaar link failed. The link opens a cloned government portal that harvests your Aadhaar number, PAN, date of birth, bank details, and OTPs—enabling identity theft, unauthorised loans, or bank account compromise.",
    protection: "Check PAN and Aadhaar status ONLY on official .gov.in portals (incometax.gov.in and myaadhaar.uidai.gov.in). Never share Aadhaar OTPs with callers or enter them on links received via SMS or WhatsApp.",
    sourceName: "UIDAI, Income Tax & CERT-In",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "Report Phishing on Cybercrime ↗",
    actionUrl: "https://cybercrime.gov.in/",
    playbook: {
      overview: "Because PAN-Aadhaar linking, KYC updates, and tax compliance are mandatory in India, scammers weaponise official deadlines and penalty fears. By mimicking government portals (often using lookalike domains ending in .com, .in, or .online instead of .gov.in), attackers steal full KYC profiles to open fraudulent accounts, apply for instant credit, or bypass bank verification.",
      initialContact: {
        channel: "SMS / WhatsApp Message",
        message: "[Illustrative Educational Example]\n\"URGENT: Your PAN card will be deactivated today at 5:00 PM due to pending Aadhaar-PAN eKYC re-verification. Update immediately to avoid ₹10,000 penalty: https://incometax-ekyc-update[.]example\""
      },
      howItWorks: [
        "Urgent penalty lure: Scammers send bulk SMS or WhatsApp alerts threatening immediate PAN deactivation, bank freeze, or ₹10,000 fine.",
        "Cloned portal: Clicking the link opens a page copying official government logos and colours, asking for PAN, Aadhaar, mobile number, and bank account details.",
        "OTP / APK harvest: The site either triggers an OTP capture step or prompts you to download a fake 'eKYC Update.apk' app.",
        "Identity misuse: Harvested KYC details and OTPs are used for SIM swaps, fraudulent BNPL/instant loans, or unauthorised banking logins."
      ],
      whatVictimSees: {
        screenTitle: "Cloned Government Portal (Simulated Educational Example)",
        screenBody: "URL Bar: https://uidai-pan-kyc-verify[.]online  (NOT .gov.in!)\n\nForm Fields:\n• Full Name & Date of Birth\n• Aadhaar Number & PAN\n• Linked Bank Account & Debit Card / UPI PIN (to verify ₹1 KYC)\n• Enter Aadhaar OTP: [______]",
        caption: "Real Aadhaar/Income Tax portals end in .gov.in and never ask for your debit card PIN or UPI PIN to verify identity."
      },
      psychology: "Fear of government penalties and frozen bank accounts. Employees worry their salary credit will be blocked if PAN becomes inoperative, prompting rushed clicks.",
      redFlags: [
        "Web links that do NOT end in .gov.in (for example .com, .in, .org, .online, or shortened URLs).",
        "Messages threatening same-day PAN/Aadhaar deactivation within hours.",
        "Any 'KYC' form asking for debit card CVV, netbanking password, or a ₹1/₹10 verification payment."
      ],
      consequences: [
        "Fraudulent loans or Buy-Now-Pay-Later accounts opened in your name, damaging your CIBIL score.",
        "Unauthorised bank debits if card/OTP details were also entered.",
        "Long-term identity misuse requiring credit bureau disputes and police records."
      ],
      prevention: [
        "Always type official URLs manually: incometax.gov.in for PAN and myaadhaar.uidai.gov.in for Aadhaar.",
        "Lock your Aadhaar biometrics via the mAadhaar app or myaadhaar.uidai.gov.in when not actively performing eKYC.",
        "Check your CIBIL/credit report periodically for unknown loan enquiries."
      ],
      immediateAction: [
        "If you entered bank/card details or an OTP, call your bank immediately to block cards and freeze online banking.",
        "Lock your Aadhaar biometrics immediately on myaadhaar.uidai.gov.in.",
        "Dial 1930 if money was debited, and report the phishing URL and incident at cybercrime.gov.in and CERT-In."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Report identity theft, phishing sites, and any financial loss.", url: "https://cybercrime.gov.in/" },
        { name: "UIDAI Official Portal", detail: "Lock biometrics and review Aadhaar authentication history.", url: "https://myaadhaar.uidai.gov.in/" },
        { name: "CERT-In", detail: "Report fake government lookalike phishing domains.", url: "https://www.cert-in.org.in/" }
      ]
    }
  },
  {
    id: "fake-insurance-claim-policy-refund",
    category: "banking",
    platform: "Phone Call / Fake IRDAI Letter",
    tag: "Insurance Bonus Fraud",
    severity: "high",
    title: "The Fake Insurance Claim / Policy Refund Scam",
    scam: "Fraudsters impersonate insurance company officers, IRDAI officials, or 'unclaimed bonus settlement desks' and call policyholders claiming a lapsed or active life/health policy has earned a massive bonus or maturity refund. To release the payout, they demand upfront 'processing charges', 'GST', 'NOC fees', or 'policy revival premiums' paid into personal/shell accounts.",
    protection: "IRDAI NEVER calls policyholders or collects fees to release insurance bonuses or maturity claims. Verify any policy payout directly inside your insurer's official app, customer portal, or local branch—and never pay an upfront fee to receive a claim.",
    sourceName: "IRDAI & RBI Sachet Advisory",
    sourceUrl: "https://sachet.rbi.org.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "Report on RBI Sachet ↗",
    actionUrl: "https://sachet.rbi.org.in/",
    playbook: {
      overview: "Insurance bonus and lapsed-policy refund scams rely on leaked policyholder databases—scammers often already know your real policy number, insurer name, and premium history. Using this insider-sounding data, they convince working professionals and retirees that lakhs in 'unclaimed loyalty bonuses' or 'IRDAI surplus refunds' are waiting, provided a small processing tax is paid first.",
      initialContact: {
        channel: "Phone Call + WhatsApp Document",
        message: "[Illustrative Educational Example]\n\"Hello, I am calling from the IRDAI Policyholder Bonus Settlement Cell regarding your [Insurer Name] policy #XXXX912. Your policy has been approved for a ₹4,80,000 maturity bonus. Before RTGS transfer, please deposit ₹18,500 towards GST & NOC clearance—it is 100% refundable with the payout.\""
      },
      howItWorks: [
        "Credibility hook: The caller reads out your real name, age, and policy number to prove they are 'official'.",
        "Fake approval letter: They send a forged PDF on WhatsApp bearing IRDAI or RBI logos showing a large ₹3–8 lakh payout.",
        "Upfront fee trap: They ask you to transfer 'processing fee', 'agent commission reversal', or 'TDS/GST' first via NEFT/UPI to a seemingly official-sounding account.",
        "Endless fee loop: Once you pay ₹18,500, a 'senior director' calls demanding another ₹35,000 for 'file release' until you run out of money or realise it is a scam."
      ],
      whatVictimSees: {
        screenTitle: "Forged Approval Letter on WhatsApp (Simulated Educational Example)",
        screenBody: "[Forged Letterhead: INSURANCE REGULATORY & BONUS DISBURSEMENT DESK]\nBeneficiary: [Your Name] | Policy: XXXX912\nApproved Bonus Payout: ₹4,80,000\nPending Clearance Fee: ₹18,500 (Mandatory before RTGS release)",
        caption: "IRDAI has repeatedly warned citizens that neither IRDAI nor insurers ask for upfront fee transfers to release maturity or bonus payouts."
      },
      psychology: "Greed mixed with authority and false trust. Because the caller already knows your real policy number, victims assume the call must be genuine.",
      redFlags: [
        "Any caller claiming to represent IRDAI, RBI, or a 'central bonus cell' offering unexpected maturity bonuses.",
        "Demanding upfront GST, NOC, file-release, or verification fees before releasing an insurance payout.",
        "Receiving 'official' sanction letters over personal WhatsApp numbers."
      ],
      consequences: [
        "Heavy cumulative financial loss across multiple 'clearance fee' instalments (often hitting senior citizens' savings).",
        "Leakage of personal KYC and bank account copies sent for 'payout processing'."
      ],
      prevention: [
        "Verify any policy status, bonus, or surrender value only by logging into your insurer's official website/app or visiting a physical branch.",
        "Remember: genuine insurers deduct applicable taxes directly from the payout—they never ask you to transfer tax money first.",
        "Verify any advisor or intermediary through IRDAI's official Bima Bharosa / insurer directories."
      ],
      immediateAction: [
        "Stop all further fee transfers immediately.",
        "Preserve call recordings (if any), WhatsApp PDFs, sender numbers, and bank/UPI transaction receipts.",
        "Dial 1930 within the Golden Hour and file a complaint at cybercrime.gov.in.",
        "Report the fraudulent policy call to your genuine insurance company's Grievance Redressal Officer."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Report fake insurance callers and recipient bank accounts.", url: "https://cybercrime.gov.in/" },
        { name: "IRDAI Bima Bharosa", detail: "Log official insurance fraud/impersonation grievances.", url: "https://bimabharosa.irdai.gov.in/" },
        { name: "RBI Sachet", detail: "Report unauthorised financial collection entities.", url: "https://sachet.rbi.org.in/" }
      ]
    }
  },
  {
    id: "cyber-fraud-recovery-agent-scam",
    category: "messaging",
    platform: "Social Media / Phone Call",
    tag: "Fake Recovery Agent",
    severity: "high",
    title: "The Cyber Fraud Recovery Agent Scam",
    scam: "Fraudsters target people who have already lost money to a cyber scam—finding them through social media comments, fake 'cyber help' pages, or leaked complaint data—and pose as ethical hackers, cyber lawyers, RBI recovery officers, or special investigators. They claim they have traced your stolen ₹5 lakh and demand an advance 'server fee' or 'legal processing fee' to recover it, scamming the victim a second time.",
    protection: "NO private hacker, lawyer, or 'recovery agent' on Instagram, Telegram, or WhatsApp can trace or reverse stolen funds outside official police and banking channels. Use ONLY the government's free 1930 helpline and cybercrime.gov.in.",
    sourceName: "I4C National Cybercrime Advisory",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-12",
    actionLinkText: "Official Free 1930 Portal ↗",
    actionUrl: "https://cybercrime.gov.in/",
    playbook: {
      overview: "Recovery Agent scams are 'secondary victimisation' frauds that prey on people who are already desperate after losing money to an investment, job, or UPI scam. Scammers run sponsored ads and comment bots on YouTube, Instagram, and X promising '100% Crypto/Bank Scam Recovery in 24 Hours', charging advance fees for fake tracing tools and forged refund orders.",
      initialContact: {
        channel: "Instagram / YouTube Comment / Telegram / Phone Call",
        message: "[Illustrative Educational Example]\n\"Sorry to hear you lost ₹5,00,000 to a trading scam! Contact @CyberRecovery_Desk—our licensed ethical hackers & I4C liaison team traced and froze ₹4.85 lakh in the scammer's server. Pay ₹12,500 recovery & court-stamp processing fee today to release it to your bank.\""
      },
      howItWorks: [
        "Targeting vulnerable victims: Scammers reply to people posting about fraud losses on social media, or run Google/Instagram ads for 'Cyber Fraud Fund Recovery'.",
        "Fabricated proof: They ask for your transaction receipt, wait an hour, and send back a fake 'traced fund dashboard' or forged police/RBI release certificate.",
        "Advance fee extraction: They demand an upfront fee for 'blockchain decryption software', 'court order stamp', or 'cyber cell liaison'.",
        "Double loss: Once paid, they invent new clearance charges or block you—leaving you worse off than before."
      ],
      whatVictimSees: {
        screenTitle: "Fake Recovery Guarantee Message (Simulated Educational Example)",
        screenBody: "\"CASE STATUS: TRACED ✅\nLost Amount: ₹5,00,000 | Recoverable: ₹4,85,000\nAction Required: Pay ₹12,500 Software & Legal Release Fee to initiate instant bank reversal.\"",
        caption: "Neither I4C, Cyber Police, nor RBI charge any fee to trace or release frozen cybercrime funds."
      },
      psychology: "Desperation, shame, and hope for a shortcut. Victims frustrated by slow legal timelines are vulnerable to anyone promising a fast, guaranteed recovery.",
      redFlags: [
        "Anyone on Instagram, Telegram, YouTube comments, or WhatsApp claiming they can 'hack back' or recover lost cyber funds for a fee.",
        "Requests for upfront 'software', 'gas fee', 'court stamp', or 'officer liaison' payments.",
        "Claims of special backdoor access to I4C, RBI, or bank freeze systems."
      ],
      consequences: [
        "Secondary financial loss on top of the original scam.",
        "Exposure of original complaint documents, Aadhaar, and bank statements shared with the fake recovery agent.",
        "Deepened emotional burnout and distrust of legitimate reporting systems."
      ],
      prevention: [
        "Never trust social media 'ethical hackers' or paid cyber recovery agencies.",
        "Never share your cybercrime.gov.in acknowledgement number, Aadhaar, or bank statements with unverified online 'agents'.",
        "Track legitimate recovery exclusively through your local Cyber Police Station, your bank's nodal officer, and cybercrime.gov.in (all 100% free of charge)."
      ],
      immediateAction: [
        "Cut off contact and block the fake recovery agent immediately—do not pay any release fee.",
        "Save screenshots of the ad, profile handle, fake certificates, and any payment receipts.",
        "Update your existing complaint or file a fresh complaint at cybercrime.gov.in and dial 1930 if you paid the recovery scammer."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "The ONLY official national channel for freezing and recovering cyber fraud funds (100% free).", url: "https://cybercrime.gov.in/" },
        { name: "Local Cyber Police Station", detail: "Follow up in person with your 14-digit cybercrime.gov.in acknowledgement number." }
      ]
    }
  },
  {
    id: "boss-scam-executive-whatsapp-takeover",
    category: "banking",
    platform: "WhatsApp / Corporate Finance",
    tag: "Boss BEC Scam",
    severity: "critical",
    title: "The \"Boss Scam\" / Executive WhatsApp Takeover Fraud",
    scam: "Fraudsters infect a company director, CFO, or Chartered Accountant's computer using a malicious archive file (such as Statement_of_Account.zip or RBI_Notice.zip) to hijack their active WhatsApp Web session. Using the executive's real WhatsApp number and chat history, the attackers then order the finance or accounts team to execute urgent high-value vendor or escrow transfers to mule bank accounts.",
    protection: "Mandate a strict two-person voice callback rule before releasing any bank transfer requested over WhatsApp or email, never open unexpected .zip/.exe files on work PCs, and audit WhatsApp Linked Devices regularly.",
    sourceName: "I4C & PIB Cyber Security Advisory",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-18",
    actionLinkText: "Report Corporate Fraud: 1930 ↗",
    actionUrl: "https://cybercrime.gov.in/",
    playbook: {
      overview: "Highlighted by I4C and PIB advisories, the 'Boss Scam' combines infostealer malware with Business Email/Messaging Compromise (BEC). Unlike crude impersonation from unknown numbers, attackers hijack the actual executive's live WhatsApp session—meaning the finance employee sees the real boss's name, photo, phone number, and prior office chat history.",
      initialContact: {
        channel: "Malicious .ZIP to Executive → Live WhatsApp Message to Finance Team",
        message: "[Illustrative Educational Example]\nFrom Managing Director's real WhatsApp: \"Ramesh, I am in a confidential board/auditor meeting and cannot take calls. Please process an urgent RTGS of ₹18,50,000 to this new vendor settlement account immediately—will share the invoice by 5 PM. Treat as priority.\""
      },
      howItWorks: [
        "Initial compromise: A director, CFO, or CA receives a compressed archive ('Statement of Account.zip', 'MCA_Audit.zip', or 'RBI.zip') via WhatsApp or email and opens the executable inside on a Windows PC.",
        "Session theft: The malware silently exfiltrates active WhatsApp Web / browser session tokens to the attacker's server without logging the executive out.",
        "Reconnaissance: Attackers quietly read recent company finance chats to learn internal payment workflows, vendor names, and the executive's writing tone.",
        "The Boss command: Posing as the executive from their genuine WhatsApp number, the attacker instructs an accountant or finance manager to make an urgent RTGS/IMPS transfer while claiming to be 'in a meeting'.",
        "Rapid layering: Funds land in a mule corporate or savings account and are split across multiple accounts within minutes."
      ],
      whatVictimSees: {
        screenTitle: "Finance Employee's WhatsApp Chat (Simulated Educational Example)",
        screenBody: "Contact: Rajesh Sharma (MD — Verified Company Number)\n\n\"Need ₹18.5L transferred before 3:30 PM RTGS cutoff for confidential acquisition retainer. Send UTR screenshot here once done. Do not call, inside investor briefing.\"",
        caption: "Because the message comes from the executive's genuine saved contact—with months of real chat history above it—finance staff rarely suspect a takeover."
      },
      psychology: "Workplace authority, urgency, and social proof. Junior and mid-level finance staff hesitate to question an urgent directive from the MD or CFO, especially when told not to disturb them in a meeting.",
      redFlags: [
        "Urgent high-value transfer or new beneficiary bank account requests sent over WhatsApp with an explicit instruction 'not to call'.",
        "Changes to existing vendor bank details or requests to bypass normal ERP/PO approval workflows.",
        "An executive's PC recently opening an unexpected .zip/.rar archive or showing an unfamiliar session under WhatsApp → Linked Devices."
      ],
      consequences: [
        "Multi-lakh or multi-crore corporate treasury loss in a single RTGS/NEFT transfer.",
        "Exposure of confidential board, tax, and client conversations synced to WhatsApp Web.",
        "Operational disruption, audit scrutiny, and vendor payment disputes."
      ],
      prevention: [
        "Enforce a mandatory out-of-band voice/in-person callback policy for every payment above a set threshold or any new bank beneficiary.",
        "Block .zip/.exe/.scr attachments from external WhatsApp/email downloads on corporate finance endpoints.",
        "Audit WhatsApp → Settings → Linked Devices weekly on all leadership phones and enable Two-Step Verification."
      ],
      immediateAction: [
        "Log out all Linked Devices on the executive's WhatsApp immediately and isolate the affected PC from the corporate network for malware scanning.",
        "Call your corporate bank's relationship manager and fraud desk immediately to recall/freeze the RTGS/NEFT/IMPS transfer.",
        "Dial 1930 within the Golden Hour and file a formal corporate cybercrime report at cybercrime.gov.in with UTR numbers and bank logs.",
        "Preserve the malicious .zip file and PC logs for CERT-In / Cyber Police forensics."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Report immediately with UTR numbers to freeze recipient mule accounts.", url: "https://cybercrime.gov.in/" },
        { name: "CERT-In Incident Response", detail: "Report corporate malware infection and executive account compromise.", url: "https://www.cert-in.org.in/" },
        { name: "Corporate Bank Fraud Desk", detail: "Request an immediate SWIFT/RTGS/NEFT beneficiary freeze." }
      ]
    }
  },
  {
    id: "android-accessibility-overlay-banking-malware",
    category: "apk-malware",
    platform: "Android APK / Accessibility Abuse",
    tag: "Overlay RAT Malware",
    severity: "critical",
    title: "The Android Accessibility & Overlay Banking Malware Scam",
    scam: "Fraudsters distribute disguised Android APK files (posing as banking KYC updates, reward apps, courier trackers, or government portals) that trick users into enabling Android 'Accessibility Services'. Once granted, the malware draws invisible fake screens over genuine banking and UPI apps, captures your PINs/passwords via keylogging, and silently drains accounts in the background.",
    protection: "NEVER grant Android 'Accessibility Services' permission to any sideloaded app or newly installed utility, disable 'Install unknown apps' for browsers and WhatsApp, and keep Google Play Protect enabled.",
    sourceName: "CERT-In & RBI Digital Payment Safety",
    sourceUrl: "https://www.cert-in.org.in/",
    verifiedDate: "2026-11-18",
    actionLinkText: "CERT-In Security Advisories ↗",
    actionUrl: "https://www.cert-in.org.in/",
    playbook: {
      overview: "Overlay and Accessibility-abuse Remote Access Trojans (RATs) represent a major shift from simple SMS-stealing APKs. Instead of just reading OTPs, these malicious Android apps abuse Android's Accessibility API—designed for visually impaired users—to read everything on your screen, simulate taps, hide bank SMS alerts, and display fake 'System Update in Progress' overlays while executing unauthorised UPI or netbanking transfers.",
      initialContact: {
        channel: "WhatsApp / SMS APK Link + Guided Setup Call",
        message: "[Illustrative Educational Example]\n\"Dear Customer, your bank reward points & eKYC app requires a mandatory security patch. Download BankGuard_Update.apk and turn ON 'Accessibility Service' under Settings so automatic verification can complete.\""
      },
      howItWorks: [
        "Sideloading the dropper: The victim installs a malicious .apk sent over WhatsApp, Telegram, or a phishing website.",
        "Accessibility permission trap: On launch, the app claims it cannot proceed unless you enable its Accessibility Service in Android Settings.",
        "Screen & keystroke capture: With Accessibility enabled, the malware records every PIN, pattern, and banking password you type.",
        "Overlay & silent transfer: When you open your real banking/UPI app—or while your phone is idle—the malware projects a black 'Updating System' overlay on your screen while automated background taps transfer funds out and dismiss OTP notifications."
      ],
      whatVictimSees: {
        screenTitle: "Android Settings & Fake Overlay Screen (Simulated Educational Example)",
        screenBody: "Android Prompt: \"Allow BankGuard_Update to have full control of your device? View and control screen, view and perform actions.\" [ALLOW]\n\nLater, phone freezes on a dark overlay:\n\"System Security Verification — 42% Complete. Do not turn off your phone.\"",
        caption: "While the victim waits for the fake '42% verification' screen to finish, the malware is actively tapping through their banking app underneath."
      },
      psychology: "Compliance with perceived technical instructions. Users accustomed to granting app permissions for camera or location do not realise that Android Accessibility grants near-total control over every app on the phone.",
      redFlags: [
        "Any app distributed as a .apk file outside the official Google Play Store.",
        "A banking, delivery, utility, or PDF app asking you to enable 'Accessibility Services' or 'Display over other apps'.",
        "Your phone suddenly turning unresponsive, showing a fake 'System Updating' screen, or overheating while idle."
      ],
      consequences: [
        "Silent draining of multiple bank accounts and UPI apps without the victim seeing real-time alerts.",
        "Theft of corporate email, authenticator codes, and saved passwords visible on screen.",
        "Persistence: Some variants resist normal uninstallation if Device Admin rights were also granted."
      ],
      prevention: [
        "Keep 'Install unknown apps' disabled for WhatsApp, Telegram, Chrome, and all file managers.",
        "Never grant Android Accessibility permissions to any app unless it is a trusted assistive/screen-reader tool you deliberately installed.",
        "Check Settings → Accessibility → Downloaded Apps periodically and remove anything unfamiliar."
      ],
      immediateAction: [
        "Switch the phone to Airplane Mode / turn off Wi-Fi and mobile data immediately to cut off the attacker's remote control.",
        "Using a separate clean device, call your banks immediately to freeze netbanking, UPI, and cards.",
        "Boot into Android Safe Mode to revoke Accessibility/Device Admin permissions and uninstall the malicious APK, or perform a full factory reset after backing up clean photos.",
        "Dial 1930 and file a complaint at cybercrime.gov.in."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Dial 1930 immediately to freeze outgoing fraud funds.", url: "https://cybercrime.gov.in/" },
        { name: "CERT-In", detail: "Report malicious banking APK files and distribution domains.", url: "https://www.cert-in.org.in/" },
        { name: "Your Bank's 24x7 Fraud Helpline", detail: "Block UPI/netbanking immediately from another phone." }
      ]
    }
  },
  {
    id: "overseas-cyber-slavery-fake-job-scam",
    category: "messaging",
    platform: "Job Portals / Telegram / Overseas",
    tag: "Overseas Job Trap",
    severity: "critical",
    title: "The Overseas \"Cyber-Slavery\" Fake Tech Job Scam",
    scam: "Syndicates advertise lucrative overseas IT, data-entry, digital marketing, or customer-support roles in Southeast Asia (Thailand, Cambodia, Myanmar, or Laos) offering $1,200–$2,000/month, free flights, and accommodation. Victims are flown out on tourist visas, have their passports confiscated on arrival, and are coerced inside guarded compounds into running cyber scams against Indians and global targets.",
    protection: "Never travel abroad for employment on a tourist or visa-on-arrival pass, verify every foreign recruiter through the Ministry of External Affairs eMigrate portal, and confirm company legitimacy independently before boarding any flight.",
    sourceName: "MHA & I4C Overseas Employment Advisory",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-11-18",
    actionLinkText: "Verify on MEA / Report I4C ↗",
    actionUrl: "https://cybercrime.gov.in/",
    playbook: {
      overview: "Highlighted by MHA, I4C, and India's East Asia Summit diplomatic crackdowns, overseas 'cyber-slavery' syndicates target Indian IT graduates, BPO workers, and unemployed youth. Unlike simple ₹999 domestic registration-fee scams, these networks arrange actual flight tickets to Bangkok or neighbouring hubs before trafficking recruits across borders into scam compounds.",
      initialContact: {
        channel: "Telegram / WhatsApp / LinkedIn / Unregistered Recruitment Agent",
        message: "[Illustrative Educational Example]\n\"Urgent Hiring: Data Entry & Client Support Executives for E-Commerce Hub in Thailand/Dubai. Salary $1,500/month + free flight & stay. Immediate joining—we will process tourist visa first and convert to work permit on arrival!\""
      },
      howItWorks: [
        "Lucrative job bait: Unregistered agents advertise high-paying tech/support roles abroad with minimal interview screening.",
        "Tourist visa shortcut: Instead of a genuine employer-sponsored work visa, agents book a tourist visa or visa-on-arrival claiming 'HR will convert it locally'.",
        "Cross-border trafficking: Upon landing, handlers transport recruits by road across remote borders into guarded compounds.",
        "Passport seizure & coercion: Passports and personal phones are confiscated; victims are forced to run romance, investment, or digital-arrest scams under threat of violence or debt bondage."
      ],
      whatVictimSees: {
        screenTitle: "Agent Chat & Fake Travel Itinerary (Simulated Educational Example)",
        screenBody: "\"Congratulations! Flight booked for Friday. Carry ₹30,000 cash for immigration show-money. Tell airport officers you are travelling for tourism—our supervisor will meet you outside arrival gate with your work contract.\"",
        caption: "Any recruiter telling you to lie to immigration officers and travel on a tourist visa for a job is a major trafficking red flag."
      },
      psychology: "Career ambition, financial pressure, and trust in 'all-expenses-paid' flight bookings that appear too real to be a scam.",
      redFlags: [
        "Foreign job offers requiring you to travel on a tourist visa or lie to airport immigration about your purpose of visit.",
        "Recruiting agents not registered on the Ministry of External Affairs (MEA) eMigrate portal.",
        "High USD salaries ($1,200+) for basic typing/chat-support work with vague company addresses."
      ],
      consequences: [
        "Loss of personal freedom, passport confiscation, and physical/psychological abuse inside illegal scam compounds.",
        "Extortion of victim's family in India for 'ransom/release fees' to return home.",
        "Risk of legal complications for unwitting involvement in cross-border cybercrime."
      ],
      prevention: [
        "Accept overseas employment ONLY with an official work visa stamped before departure and a verified employer contract.",
        "Verify every overseas recruiting agent on the Government of India's eMigrate portal (emigrate.gov.in) and MEA advisories.",
        "Share full itinerary, recruiter details, and passport copies with family before any international travel."
      ],
      immediateAction: [
        "If someone you know is trapped abroad, contact the Indian Embassy's 24x7 emergency helpline in that country and the Ministry of External Affairs (MADAD portal) immediately.",
        "Report the recruiting agents, phone numbers, and Telegram/WhatsApp handles at cybercrime.gov.in and dial 1930 if money was extorted.",
        "Do NOT pay ransoms to unverified intermediaries without coordinating with MEA / local police."
      ],
      reportingChannels: [
        { name: "MEA Consular / MADAD & Indian Embassies", detail: "Emergency assistance for Indians trapped by fake overseas job syndicates.", url: "https://www.mea.gov.in/" },
        { name: "National Cyber Crime Portal & Helpline 1930", detail: "Report fake overseas job recruiters and extortion demands.", url: "https://cybercrime.gov.in/" },
        { name: "eMigrate Portal (MEA)", detail: "Verify licensed overseas recruitment agents before accepting any offer.", url: "https://emigrate.gov.in/" }
      ]
    }
  },
  {
    id: "fake-bank-rekyc-account-freeze-scam",
    category: "banking",
    platform: "SMS / WhatsApp / Cloned Bank Portal",
    tag: "Bank Re-KYC Phishing",
    severity: "critical",
    title: "The Fake Bank Re-KYC / Account Freeze Link Scam",
    scam: "Fraudsters send urgent SMS or WhatsApp messages warning that your savings account, YONO/netbanking, or credit card will be suspended today due to incomplete 'Re-KYC'. The link opens a pixel-perfect clone of your bank's login page that harvests your customer ID, netbanking password, debit card CVV, and OTPs—emptying your account within minutes.",
    protection: "Banks NEVER send SMS or WhatsApp links to complete Re-KYC or unblock your netbanking. Complete Re-KYC only inside your bank's official mobile app, verified .bank.in/.co.in/.com portal typed manually, or at your home branch.",
    sourceName: "RBI Kehta Hai & CERT-In",
    sourceUrl: "https://www.rbi.org.in/",
    verifiedDate: "2026-12-03",
    actionLinkText: "RBI Safe Banking Advisory ↗",
    actionUrl: "https://www.rbi.org.in/",
    playbook: {
      overview: "Bank Re-KYC phishing exploits RBI's periodic KYC update requirement. Scammers send bulk SMS and WhatsApp alerts mimicking major Indian public and private banks, threatening same-day account freezes so salaried employees and senior citizens rush to enter netbanking logins and OTPs on cloned pages.",
      initialContact: {
        channel: "SMS / WhatsApp",
        message: "[Illustrative Educational Example]\n\"Dear Customer, your [Bank Name] Savings Account & NetBanking will be SUSPENDED today at 6:00 PM due to pending Re-KYC verification. Update PAN & KYC now to avoid ₹5,000 penalty: https://bank-rekyc-verify[.]example\""
      },
      howItWorks: [
        "Urgent suspension SMS: The victim receives an SMS or WhatsApp notice claiming their account or mobile banking is about to be blocked.",
        "Cloned bank portal: Tapping the link opens a page copying the bank's exact colours and logo, asking for Customer ID, NetBanking password, and mobile number.",
        "Real-time relay: As you submit credentials, the attacker logs into your real bank account in the background and triggers a high-value transfer or beneficiary addition.",
        "OTP & card harvest: The fake site displays a 'Verify OTP / Debit Card PIN to complete Re-KYC' screen, capturing your final authorisation code."
      ],
      whatVictimSees: {
        screenTitle: "Cloned Bank Re-KYC Webpage (Simulated Educational Example)",
        screenBody: "URL: https://secure-kyc-update-bank[.]online\n\n[Bank Logo] — MANDATORY RE-KYC VERIFICATION\n• Customer ID / Username: [________]\n• NetBanking Password: [________]\n• Debit Card Last 4 Digits & ATM PIN: [____]\n• Enter 6-digit SMS OTP: [______]",
        caption: "No genuine bank Re-KYC form ever asks for your NetBanking password, debit card ATM PIN, and live transaction OTP together."
      },
      psychology: "Fear of losing access to salary, EMI auto-debits, and emergency funds. The 6:00 PM deadline pushes victims to act before checking the URL domain.",
      redFlags: [
        "Any SMS or WhatsApp link asking you to log into NetBanking or enter an OTP to avoid account suspension.",
        "Lookalike web URLs (.online, .xyz, bit.ly, or extra hyphens) instead of your bank's official domain.",
        "Forms asking for ATM PIN, CVV, or profile password during a KYC update."
      ],
      consequences: [
        "Instant unauthorised IMPS/NEFT/RTGS transfers or credit card international charges.",
        "Attacker changes your NetBanking password and locks you out of your own account."
      ],
      prevention: [
        "Never click banking links received via SMS, WhatsApp, or email—always open your bank's official app directly.",
        "Check if Re-KYC is genuinely due inside your bank's mobile app or by visiting your home branch.",
        "Never share NetBanking passwords, ATM PINs, or OTPs on any third-party link."
      ],
      immediateAction: [
        "Call your bank's official 24x7 helpline (from the back of your debit card) immediately to freeze NetBanking, UPI, and cards.",
        "Dial 1930 within the Golden Hour to block outgoing transfers in the mule account.",
        "File a complaint at cybercrime.gov.in with screenshots of the SMS, phishing URL, and bank alerts."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Call 1930 immediately and log the phishing URL at cybercrime.gov.in.", url: "https://cybercrime.gov.in/" },
        { name: "CERT-In", detail: "Report fake banking phishing domains.", url: "https://www.cert-in.org.in/" },
        { name: "RBI Sachet / Bank Nodal Officer", detail: "Escalate unauthorised debits if bank resolution is delayed.", url: "https://sachet.rbi.org.in/" }
      ]
    }
  },
  {
    id: "ussd-call-forwarding-otp-hijack",
    category: "messaging",
    platform: "Phone Call / USSD Code",
    tag: "Call Forwarding Hijack",
    severity: "critical",
    title: "The *401* / *21* Call-Forwarding OTP Hijack Scam",
    scam: "Fake courier delivery riders, telecom agents, or 'customer care' callers claim they cannot reach you or need to link your order to an alternate desk, and instruct you to dial a USSD code starting with *401* or *21* followed by a 10-digit number. Dialling that code silently activates unconditional call forwarding to the scammer's phone—allowing them to intercept voice-call OTPs for WhatsApp, Telegram, and banking resets.",
    protection: "NEVER dial any code starting with *401*, *21*, *61*, or *67* at a caller's request. Check call forwarding status anytime by dialling *#21# and cancel all call forwarding immediately by dialling ##002#.",
    sourceName: "DoT Sanchar Saathi & I4C Advisory",
    sourceUrl: "https://sancharsaathi.gov.in/",
    verifiedDate: "2026-12-03",
    actionLinkText: "DoT Sanchar Saathi Portal ↗",
    actionUrl: "https://sancharsaathi.gov.in/",
    playbook: {
      overview: "Call-forwarding hijacks abuse legitimate telecom USSD codes (*401* on Jio/some carriers, *21* on Airtel/Vi/BSNL) to silently route your incoming calls to an attacker. Once active, fraudsters trigger WhatsApp or bank 'Call Me with OTP' verifications while keeping your line busy or timing the call so you never notice.",
      initialContact: {
        channel: "Phone Call (Fake Delivery Rider / Customer Care)",
        message: "[Illustrative Educational Example]\n\"Sir, I am outside with your parcel/order, but my company app is showing your number busy. Just dial *401*98XXX XXXXX# once so our automated warehouse IVR can confirm your delivery slot.\""
      },
      howItWorks: [
        "Pretext call: A caller posing as a courier rider, Swiggy/Zomato/Amazon escalation desk, or telecom engineer claims a technical routing issue.",
        "USSD trick: They instruct you to dial *401*<attacker-number># or *21*<attacker-number># from your phone dialer.",
        "Silent call diversion: Your telecom carrier immediately forwards all incoming voice calls—including WhatsApp 'Call Me' verification codes and bank voice-OTPs—to the scammer.",
        "Account takeover: While you wait for a 'delivery callback', the attacker hijacks your WhatsApp or resets voice-verified logins and messages your contacts for money."
      ],
      whatVictimSees: {
        screenTitle: "Phone Dialer & USSD Confirmation (Simulated Educational Example)",
        screenBody: "Dialed: *401*98XXX XXXXX#\n\nCarrier Pop-up:\n\"Call Forwarding: Registration was successful.\"\n\n10 minutes later: WhatsApp logs you out (\"Your phone number is no longer registered with WhatsApp on this phone\").",
        caption: "Because *401* / *21* is a valid telecom feature, the phone executes it immediately without asking for any password."
      },
      psychology: "Everyday convenience and distraction. Employees expecting a real online delivery rush to type a quick dialer code without recognising it as a call-forwarding command.",
      redFlags: [
        "Any delivery agent, customer care caller, or stranger asking you to dial a code starting with *401*, *21*, *61*, or *67*.",
        "A carrier pop-up saying 'Call Forwarding Registration Successful' when you did not intend to forward calls.",
        "Friends telling you your calls are going to someone else or WhatsApp suddenly logging out."
      ],
      consequences: [
        "Takeover of WhatsApp/Telegram via voice-call verification OTPs.",
        "Interception of bank voice-OTP calls or automated transaction confirmation calls.",
        "Impersonation fraud against your office colleagues and family contacts."
      ],
      prevention: [
        "Never dial *401*, *21*, or any *#-prefixed USSD string dictated by a caller.",
        "Enable WhatsApp Two-Step Verification (6-digit PIN) so voice-OTP alone cannot take over your account.",
        "Save the universal reset code ##002# to cancel all call forwarding anytime."
      ],
      immediateAction: [
        "Dial ##002# on your phone immediately to cancel all active call forwarding (verify with *#21#).",
        "Re-register your WhatsApp immediately using SMS OTP and reset your Two-Step Verification PIN.",
        "Check your bank/UPI accounts for any unauthorised activity and notify your contacts if WhatsApp was briefly hijacked.",
        "Report the caller's number on DoT Sanchar Saathi (Chakshu) and dial 1930 if any money was lost."
      ],
      reportingChannels: [
        { name: "DoT Sanchar Saathi (Chakshu)", detail: "Report fraudulent callers attempting call-forwarding hijacks.", url: "https://sancharsaathi.gov.in/" },
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Report any financial loss or WhatsApp impersonation fraud.", url: "https://cybercrime.gov.in/" }
      ]
    }
  },
  {
    id: "fake-income-tax-refund-phishing",
    category: "banking",
    platform: "Email / SMS / Cloned Govt Portal",
    tag: "Tax Refund Phishing",
    severity: "high",
    title: "The Fake Income Tax Refund / e-Filing Portal Scam",
    scam: "Fraudsters send official-looking emails or SMS claiming 'Your Income Tax Refund of ₹24,850 has been approved' (or threatening a tax-mismatch penalty). The link leads to a cloned e-Filing portal asking you to log in, verify your bank account, and enter debit card/netbanking details and OTPs to 'claim' the refund.",
    protection: "The Income Tax Department NEVER sends SMS or email links asking for netbanking passwords, debit card CVV, or OTPs to release a tax refund. Check your refund status ONLY by typing incometax.gov.in directly in your browser.",
    sourceName: "Income Tax Dept & CERT-In",
    sourceUrl: "https://www.incometax.gov.in/",
    verifiedDate: "2026-12-03",
    actionLinkText: "Official e-Filing Portal ↗",
    actionUrl: "https://www.incometax.gov.in/",
    playbook: {
      overview: "Tax refund phishing peaks around ITR filing and assessment seasons, targeting salaried employees and business owners. Attackers replicate the Income Tax e-Filing interface almost identically, using the promise of an unexpected ₹15,000–₹45,000 refund to harvest netbanking logins and card credentials.",
      initialContact: {
        channel: "Email / SMS",
        message: "[Illustrative Educational Example]\n\"ITD Refund Alert: Your Income Tax Refund of ₹24,850 for AY 2026-27 is pending bank validation. Submit bank/card verification within 48 hours or refund will lapse: https://incometax-refund-portal[.]example\""
      },
      howItWorks: [
        "Refund lure: Scammers send bulk emails or SMS with a specific-looking rupee figure (e.g. ₹24,850) to make the notice feel real.",
        "Cloned e-Filing site: Clicking the link opens a lookalike portal displaying the Indian national emblem and Income Tax branding.",
        "Credential & card harvest: After asking for PAN and Aadhaar, the site asks you to 'Verify Refund Bank Account' by entering NetBanking login/password or Debit Card number, CVV, and OTP.",
        "Account debit: Instead of crediting a refund, attackers debit your bank account or make online card purchases."
      ],
      whatVictimSees: {
        screenTitle: "Cloned Tax Refund Form (Simulated Educational Example)",
        screenBody: "URL: https://efiling-incometax-refund[.]in  (NOT .gov.in!)\n\n\"Approved Refund Amount: ₹24,850\"\n\"Step 2: Select Bank & Verify Card/NetBanking to Receive Instant Credit\"\n• Card Number / Expiry / CVV: [________]\n• Enter Bank OTP: [______]",
        caption: "Real Income Tax refunds are credited directly via ECS/NECS to your pre-validated bank account—never via debit card CVV or OTP."
      },
      psychology: "Excitement over unexpected money ('free' tax refund) combined with fear that a 48-hour deadline will forfeit it.",
      redFlags: [
        "Links that do not end in .gov.in (specifically incometax.gov.in).",
        "Any tax refund webpage asking for your debit/credit card CVV, ATM PIN, NetBanking password, or OTP.",
        "Sender email addresses from generic domains (gmail.com, outlook.com, or lookalike tax domains)."
      ],
      consequences: [
        "Unauthorised bank/card debits.",
        "Exposure of PAN, Aadhaar, and bank details for follow-up identity theft."
      ],
      prevention: [
        "Always open incometax.gov.in manually by typing the address yourself.",
        "Remember: Income Tax refunds never require card details, CVV, or OTPs.",
        "Verify any refund or demand notice inside your logged-in e-Filing dashboard."
      ],
      immediateAction: [
        "If you entered card or NetBanking details, call your bank immediately to block the card and reset NetBanking credentials.",
        "Dial 1930 within the Golden Hour if any money was debited, and report at cybercrime.gov.in.",
        "Forward phishing emails to CERT-In and Income Tax phishing reporting desks."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Report tax-refund phishing losses and mule accounts.", url: "https://cybercrime.gov.in/" },
        { name: "CERT-In", detail: "Report cloned .gov.in phishing URLs.", url: "https://www.cert-in.org.in/" },
        { name: "Official Income Tax e-Filing Portal", detail: "Verify genuine refund and notice status.", url: "https://www.incometax.gov.in/" }
      ]
    }
  },
  {
    id: "fake-google-maps-hotel-booking-scam",
    category: "transport",
    platform: "Google Maps / WhatsApp / UPI",
    tag: "Booking Advance Fraud",
    severity: "high",
    title: "The Fake Google Maps / Hotel & Resort Booking Advance Scam",
    scam: "Fraudsters exploit 'Suggest an edit' on Google Maps or create lookalike listings for popular hotels, resorts, homestays, and clinics—replacing the real phone number with their own. When travellers call to book a room or pay a refundable security deposit, scammers collect UPI advances into mule accounts or send fake 'refund' QR codes.",
    protection: "Never trust a phone number on Google Maps alone for advance UPI payments to personal accounts. Cross-check the hotel's official website or book through verified OTAs, and never pay a UPI 'booking advance' to an individual's personal UPI handle.",
    sourceName: "I4C & State Cyber Police Advisory",
    sourceUrl: "https://cybercrime.gov.in/",
    verifiedDate: "2026-12-03",
    actionLinkText: "Report Booking Fraud: 1930 ↗",
    actionUrl: "https://cybercrime.gov.in/",
    playbook: {
      overview: "Tourist-season and weekend travel bookings have become a prime target for phone-number hijacking on Google Maps and local directories. Scammers monitor popular hill-station resorts, spiritual dharamshalas, and homestays, swap the listed phone number, answer calls pretending to be the front desk, and collect 50–100% advance payments via WhatsApp QR codes.",
      initialContact: {
        channel: "Phone Call from Google Maps Listing + WhatsApp",
        message: "[Illustrative Educational Example]\n\"Welcome to [Resort Name] Reception! Yes, 2 deluxe rooms are available for this weekend at ₹4,500/night. Send 50% advance (₹4,500) on this WhatsApp UPI QR right now to lock your booking—only 1 room left!\""
      },
      howItWorks: [
        "Listing hijack: Fraudsters either edit an unverified Google Maps business phone number or create a duplicate listing with 'Booking Desk' in the name.",
        "Urgency pitch: When you call, they quote a slightly discounted rate and warn that rooms are selling out within 15 minutes.",
        "Personal UPI collection: They send a polished PDF tariff card on WhatsApp and a QR code linked to a personal savings account or unrelated merchant.",
        "Double-dip refund trap: After you pay ₹4,500, they either block you—or claim 'your booking failed, scan this refund QR and enter your UPI PIN to get ₹4,500 back', stealing even more."
      ],
      whatVictimSees: {
        screenTitle: "WhatsApp Booking Confirmation & UPI Prompt (Simulated Educational Example)",
        screenBody: "WhatsApp Business Profile: \"[Resort Name] Official Booking\"\nUPI Payee Name shown in GPay/PhonePe: \"SURESH KUMAR\" (Personal Account, NOT the Hotel's Business Name!)\n\nMessage: \"Send ₹4,500 advance + ₹2,000 refundable gate-pass deposit.\"",
        caption: "A major red flag is when the UPI payee name shows an unrelated individual rather than the hotel or resort's registered business name."
      },
      psychology: "Vacation excitement and scarcity ('last room available at weekend discount') override normal payment verification.",
      redFlags: [
        "A hotel or resort asking for UPI transfers to an individual's personal name instead of the property's registered business account.",
        "Pressure to pay immediately within 10–15 minutes to avoid losing a discounted room.",
        "Sending a QR code to 'refund' a failed booking deposit."
      ],
      consequences: [
        "Loss of booking advance and arriving at the property to find no reservation exists.",
        "Secondary loss if tricked into scanning a fake 'refund' QR/collect request."
      ],
      prevention: [
        "Cross-verify the property's phone number on its official website or established booking platforms before calling.",
        "Always check the verified recipient name in your UPI app—never transfer hotel advances to random personal names.",
        "Prefer credit cards or verified booking platforms with escrow/dispute protection for advance stays."
      ],
      immediateAction: [
        "Stop all further transfers—never scan a 'refund' QR code or approve a collect request.",
        "Take screenshots of the Google Maps listing, WhatsApp chats, fake booking receipt, and UPI UTR number.",
        "Dial 1930 within the Golden Hour and file a complaint at cybercrime.gov.in.",
        "Report the hijacked phone number on Google Maps via 'Suggest an edit' so other travellers are protected."
      ],
      reportingChannels: [
        { name: "National Cyber Crime Helpline 1930 & Portal", detail: "Dial 1930 immediately with the UPI UTR number to freeze the scammer's account.", url: "https://cybercrime.gov.in/" },
        { name: "DoT Sanchar Saathi (Chakshu)", detail: "Report the scammer's phone number used on the fake listing.", url: "https://sancharsaathi.gov.in/" }
      ]
    }
  }
];
