import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const sections = [
  { title: "1. Introduction", content: `Welcome to NEXA AI ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and related services (collectively, the "Service").\n\nThis document is a draft template prepared for [Company Name], registered at [Address]. It should be reviewed by qualified legal counsel before being used in a production environment.` },
  { title: "2. Information We Collect", content: `We collect information that you voluntarily provide when using the Service, including:\n\n• Account information: name, email address, profile photo\n• Contact data: names, phone numbers, email addresses, and relationship notes you choose to import or enter\n• Calendar data: events, dates, and scheduling information you authorize us to access\n• Communication preferences: your chosen tone, frequency, and channel preferences\n• Goal and plan data: relationship goals, networking plans, and progress tracking\n• Usage data: how you interact with the Service, features used, and engagement patterns` },
  { title: "3. Contacts Access", content: `NEXA AI requests access to your device contacts to help you organize relationships into circles, track interactions, and generate personalized suggestions. Contact data is:\n\n• Only accessed with your explicit permission\n• Processed to build relationship profiles within the app\n• Never shared with third parties for marketing purposes\n• Deletable at any time through the app settings\n\nYou may revoke contacts access at any time through your device settings.` },
  { title: "4. Calendar Access", content: `Calendar access enables NEXA AI to:\n\n• Identify important dates (birthdays, anniversaries)\n• Suggest optimal times for outreach\n• Integrate social and personal scheduling\n• Provide event recommendations\n\nCalendar data is processed locally where possible and is never shared with third parties.` },
  { title: "5. Messages and Communication Drafts", content: `NEXA AI generates message suggestions and communication drafts to assist you. Important clarifications:\n\n• Messages are AI-generated suggestions only\n• No messages are sent without your explicit action\n• Draft content is stored securely and only accessible to you\n• NEXA AI does not read, access, or monitor your private messages on any platform\n• The app provides copy/share workflows for you to send messages through your preferred channels` },
  { title: "6. How AI Suggestions Work", content: `Our AI system generates suggestions based on:\n\n• Your relationship data and interaction history within the app\n• Your stated goals and preferences\n• Communication patterns you've shared\n• Calendar and date information\n\nAI suggestions are designed to be helpful and transparent. You can always see why a suggestion was made and dismiss or customize it.` },
  { title: "7. Data Usage", content: `We use your data to:\n\n• Provide and maintain the Service\n• Generate personalized relationship insights and suggestions\n• Improve and optimize the Service\n• Communicate with you about updates and features\n• Ensure security and prevent fraud\n\nWe do not sell your personal data to third parties.` },
  { title: "8. Data Storage and Security", content: `Your data is stored on secure servers with industry-standard encryption. We implement appropriate technical and organizational measures to protect your information, including:\n\n• Encryption in transit and at rest\n• Regular security audits\n• Access controls and authentication\n• Secure development practices\n\nWhile we strive to protect your data, no method of transmission or storage is 100% secure.` },
  { title: "9. Third-Party Services", content: `We may use third-party services for:\n\n• Cloud hosting and infrastructure\n• Analytics and performance monitoring\n• AI model processing\n• Email delivery\n\nThese providers are contractually bound to protect your data and only process it as instructed by us.` },
  { title: "10. User Control and Permissions", content: `You have full control over your data and permissions:\n\n• Grant or revoke any permission at any time\n• Export your data in standard formats\n• Delete specific contacts, circles, or interaction history\n• Opt out of AI suggestions and nudges\n• Request complete account deletion\n• Adjust notification preferences` },
  { title: "11. Data Retention", content: `We retain your data for as long as your account is active. Upon account deletion:\n\n• Personal data is deleted within 30 days\n• Anonymized analytics data may be retained\n• Backup copies are purged within 90 days\n\nYou may request data deletion at any time by contacting support@nexaai.com.` },
  { title: "12. Children's Privacy", content: `NEXA AI is not intended for use by individuals under 13 years of age. We do not knowingly collect personal information from children. If we discover that we have inadvertently collected data from a child, we will delete it promptly.` },
  { title: "13. International Use", content: `If you access the Service from outside [Jurisdiction], your data may be transferred to and processed in countries with different data protection laws. By using the Service, you consent to such transfers. We ensure appropriate safeguards are in place for international data transfers.` },
  { title: "14. Updates to This Policy", content: `We may update this Privacy Policy from time to time. We will notify you of material changes through the app or via email. Your continued use of the Service after changes constitutes acceptance of the updated policy.` },
  { title: "15. Contact Information", content: `For questions about this Privacy Policy or your data:\n\nEmail: support@nexaai.com\nAddress: [Company Address]\n\n⚠️ LEGAL NOTICE: This Privacy Policy is a template draft and must be reviewed by qualified legal counsel before being used in production. It should be adapted to comply with applicable laws in your jurisdiction (GDPR, CCPA, etc.).` },
];

export default function PrivacyPolicy() {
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
        <h1 className="font-display text-3xl font-bold mb-2">Privacy Policy</h1>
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
