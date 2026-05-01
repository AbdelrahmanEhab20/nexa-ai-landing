import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const sections = [
  { title: "1. Acceptance of Terms", content: `By accessing or using NEXA AI ("the Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the Service. These Terms constitute a legally binding agreement between you and [Company Name] ("we," "our," or "us").` },
  { title: "2. Eligibility", content: `You must be at least 13 years of age to use the Service. If you are under 18, you represent that your parent or legal guardian has reviewed and agreed to these Terms. By using the Service, you represent that you meet these requirements.` },
  { title: "3. Account Registration", content: `To use certain features of the Service, you must create an account. You agree to:\n\n• Provide accurate, current, and complete information\n• Maintain the security of your account credentials\n• Notify us immediately of any unauthorized use\n• Accept responsibility for all activity under your account` },
  { title: "4. User Responsibilities", content: `You agree to use the Service responsibly and in compliance with all applicable laws. You shall not:\n\n• Use the Service to harass, stalk, or harm others\n• Impersonate any person or entity\n• Upload malicious content or attempt to breach security\n• Use the Service for unauthorized commercial purposes\n• Reverse engineer or attempt to extract source code` },
  { title: "5. Permissions and Integrations", content: `The Service may request access to device features and third-party services (contacts, calendar, notifications). These permissions are:\n\n• Optional and user-controlled\n• Revocable at any time\n• Used solely to provide Service features\n• Subject to our Privacy Policy\n\nYou are responsible for reviewing and understanding the permissions you grant.` },
  { title: "6. Communication Assistance Disclaimer", content: `NEXA AI provides communication assistance features including message drafting, suggested outreach, and follow-up reminders. Important disclaimers:\n\n• AI-generated messages are suggestions only and should be reviewed before sending\n• NEXA AI does not send messages on your behalf without your explicit action\n• NEXA AI does not access, read, or monitor your private messages on third-party platforms\n• Message sharing is facilitated through copy/share workflows using your device's native capabilities\n• We are not responsible for the content of messages you choose to send` },
  { title: "7. AI-Generated Content Disclaimer", content: `The Service uses artificial intelligence to generate suggestions, insights, and content. You acknowledge that:\n\n• AI-generated content may not always be accurate or appropriate\n• You are responsible for reviewing and editing AI suggestions before use\n• AI insights are based on data you provide and may not reflect complete information\n• We do not guarantee the quality, accuracy, or suitability of AI-generated content\n• AI suggestions should not be relied upon as professional, legal, medical, or financial advice` },
  { title: "8. No Guarantee of Relationship Outcomes", content: `NEXA AI is designed to assist with relationship management and networking. However:\n\n• We make no guarantees about relationship outcomes\n• The Service provides tools and suggestions, not guaranteed results\n• Relationship success depends on many factors beyond the Service\n• We are not responsible for any relationship consequences resulting from use of the Service` },
  { title: "9. Acceptable Use", content: `You agree not to use the Service to:\n\n• Violate any laws or regulations\n• Infringe upon the rights of others\n• Send unsolicited communications or spam\n• Collect personal data of others without consent\n• Engage in any activity that could harm the Service or its users` },
  { title: "10. Privacy and Data Handling", content: `Your use of the Service is also governed by our Privacy Policy, available at /privacy. By using the Service, you consent to the collection and use of your information as described in the Privacy Policy.` },
  { title: "11. Intellectual Property", content: `The Service, including its design, features, code, and content, is owned by [Company Name] and protected by intellectual property laws. You may not:\n\n• Copy, modify, or distribute the Service\n• Use our trademarks without permission\n• Create derivative works based on the Service\n\nContent you create using the Service remains yours, subject to our license to operate the Service.` },
  { title: "12. Subscription and Payments", content: `[This section is a placeholder for future subscription tiers and payment terms.]\n\nThe Service may offer free and premium tiers. Payment terms, billing cycles, cancellation policies, and refund policies will be detailed here when subscription services are launched.` },
  { title: "13. Termination", content: `We may suspend or terminate your access to the Service at any time for violation of these Terms or for any other reason at our discretion. Upon termination:\n\n• Your right to use the Service ceases immediately\n• We may delete your account and associated data\n• Provisions that should survive termination will remain in effect` },
  { title: "14. Limitation of Liability", content: `To the maximum extent permitted by law, [Company Name] shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from:\n\n• Your use or inability to use the Service\n• Any AI-generated content or suggestions\n• Unauthorized access to your data\n• Any relationship outcomes or consequences\n• Service interruptions or errors` },
  { title: "15. Indemnification", content: `You agree to indemnify and hold harmless [Company Name], its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from:\n\n• Your use of the Service\n• Your violation of these Terms\n• Your violation of any third-party rights\n• Any content you submit or share through the Service` },
  { title: "16. Governing Law", content: `These Terms shall be governed by and construed in accordance with the laws of [Jurisdiction], without regard to conflict of law principles. Any disputes shall be resolved in the courts of [Jurisdiction].` },
  { title: "17. Changes to Terms", content: `We reserve the right to modify these Terms at any time. We will notify you of material changes through the app or via email. Your continued use of the Service after changes constitutes acceptance of the updated Terms.` },
  { title: "18. Contact", content: `For questions about these Terms:\n\nEmail: legal@nexaai.com\nAddress: [Company Address]\n\n⚠️ LEGAL NOTICE: These Terms of Service are a template draft and must be reviewed by qualified legal counsel before being used in production. They should be adapted to comply with applicable laws in your jurisdiction.` },
];

export default function Terms() {
  const logoUrl = "/assets/nexa-logo.png";
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg overflow-hidden">
            <img src={logoUrl} alt="NEXA AI logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-bold">NEXA AI</span>
        </div>
        <h1 className="font-display text-3xl font-bold mb-2">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: April 2026</p>
        <div className="space-y-8">
          {sections.map((s, i) => (
            <div key={i}>
              <h2 className="text-lg font-semibold mb-3">{s.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
