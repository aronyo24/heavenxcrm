import LegalLayout, { CONTACT_EMAIL, type LegalSection } from './LegalLayout'

const UPDATED = 'December 5, 2026'
const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

const sections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Agreement to these terms',
    body: (
      <>
        <p>
          These Terms of Service (“Terms”) are an agreement between Technoheaven (“Technoheaven”, “we”, “us”) and
          the business that signs up for HeavenxCRM (the “Customer”), and they apply to everyone who uses
          HeavenxCRM on the Customer's behalf (“Users”). HeavenxCRM includes the website at{' '}
          <code>heavenxcrm.com</code> and the CRM application at <code>&lt;company&gt;.heavenxcrm.com</code>{' '}
          (together, the “Service”).
        </p>
        <p>
          By accessing or using the Service, you agree to these Terms and to our{' '}
          <a href="/privacy-policy/">Privacy Policy</a>. If you accept these Terms on behalf of a company, you
          confirm that you have the authority to bind that company. If you do not agree, do not use the Service.
          If a Customer has a separate signed agreement with Technoheaven, that agreement takes priority over these
          Terms where they conflict.
        </p>
      </>
    ),
  },
  {
    id: 'service',
    title: 'The Service',
    body: (
      <>
        <p>
          HeavenxCRM is a CRM for student admission consultancies and study-abroad agencies. Depending on the plan,
          it includes lead capture (including from Facebook Lead Ads and website forms), a lead and student pipeline,
          university application tracking, document management, tasks, email (including through a connected Gmail
          or Microsoft 365 mailbox), video meetings, reporting and AI-assisted course matching.
        </p>
        <p>
          Each Customer gets its own workspace with its own database. We may improve, change or remove features
          over time. If we remove a major feature a Customer is paying for, we will give reasonable notice.
        </p>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Accounts and access',
    body: (
      <ul>
        <li>
          The Customer's administrators create User accounts and decide each User's role and permissions. The Customer
          is responsible for everyone it gives access to and for everything done under its Users' accounts.
        </li>
        <li>
          You must give accurate information, keep your login details confidential, and not share accounts. Each User
          should have their own login.
        </li>
        <li>
          Tell us at once at {mail} if you suspect unauthorized access to an account or workspace.
        </li>
        <li>
          Customers should remove access promptly for staff who leave or no longer need it.
        </li>
      </ul>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    body: (
      <>
        <p>You agree not to, and not to let anyone else:</p>
        <ul>
          <li>use the Service for anything unlawful, fraudulent or misleading, including fake admission offers or visa promises;</li>
          <li>
            send spam, bulk unsolicited messages or phishing emails, or send email to people who have not agreed to
            hear from you where the law requires their consent;
          </li>
          <li>upload malware, or content that infringes others' rights or is abusive, defamatory or illegal;</li>
          <li>try to access another Customer's workspace or data, or get around security or access controls;</li>
          <li>probe, scan or test the Service for vulnerabilities without our written permission;</li>
          <li>overload or disrupt the Service, or use automated means to scrape it;</li>
          <li>copy, resell, sublicense or reverse engineer the Service, except where the law allows it; or</li>
          <li>use the Service to build a competing product.</li>
        </ul>
        <p>
          We may suspend access that breaks this section or puts the Service or other Customers at risk. Where we
          reasonably can, we will tell you first and give you a chance to fix the problem.
        </p>
      </>
    ),
  },
  {
    id: 'email-integration',
    title: 'Email integration (Gmail and Microsoft 365)',
    body: (
      <>
        <p>
          A Customer's administrator may connect a Gmail / Google Workspace or Microsoft 365 mailbox, so the CRM can
          send email from that mailbox and, if reply tracking is on, log students' replies on their records. By
          connecting a mailbox, the Customer:
        </p>
        <ul>
          <li>
            confirms that it owns the mailbox or is authorized to connect it, and that its Users may send email from
            it through the CRM;
          </li>
          <li>
            allows the Service to send email from the mailbox on its behalf and, with reply tracking, to read incoming
            messages as described in section 4 of our <a href="/privacy-policy/#google-user-data">Privacy Policy</a>;
          </li>
          <li>
            remains responsible for the content of every email sent through the Service and for following anti-spam
            and privacy laws; and
          </li>
          <li>
            must also follow the provider's own terms, including the{' '}
            <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">
              Google Terms of Service
            </a>{' '}
            and Gmail's program policies and sending limits, or Microsoft's equivalent terms.
          </li>
        </ul>
        <p>
          The Service uses only the permissions that are needed and handles Google user data according to the{' '}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. OAuth tokens are encrypted, and we never receive mailbox passwords.
        </p>
        <p>
          The Customer can disconnect the mailbox at any time from the CRM's email integration page, or remove access
          from its Google or Microsoft account. Disconnecting revokes access and deletes the stored tokens. Email
          delivery also depends on Google and Microsoft. We are not responsible for messages they delay, block,
          limit or reject, for example when a daily sending limit is reached.
        </p>
      </>
    ),
  },
  {
    id: 'other-integrations',
    title: 'Other third-party services',
    body: (
      <p>
        The Service can connect to other third-party services, such as Facebook Lead Ads. Your use of those services
        is governed by their own terms and privacy policies. We are not responsible for third-party services, or for
        changes to them that affect an integration. Connections can be removed at any time from the CRM's
        integration settings.
      </p>
    ),
  },
  {
    id: 'customer-data',
    title: 'Customer data and responsibilities',
    body: (
      <>
        <p>
          <strong>The Customer owns its data.</strong> All the information a Customer and its Users put into the
          Service, including leads, student records, documents and emails (“Customer Data”), belongs to the
          Customer. The Customer gives us permission to host, process and send Customer Data only as needed to
          provide and support the Service, as described in our Privacy Policy.
        </p>
        <p>The Customer is responsible for:</p>
        <ul>
          <li>
            having a lawful basis and any needed consents to collect and use the personal data of students, leads,
            parents and other people it stores in the Service, including data about minors;
          </li>
          <li>answering requests from those people about their data. We will help where we reasonably can;</li>
          <li>the accuracy and legality of Customer Data, and of the advice and services it gives its students; and</li>
          <li>keeping its own copies of any data it is legally required to keep.</li>
        </ul>
        <p>
          We do not sell Customer Data, do not use it for advertising, and do not access it except to provide the
          Service, give support the Customer asks for, keep the Service secure, or comply with the law.
        </p>
      </>
    ),
  },
  {
    id: 'ai',
    title: 'AI-assisted features',
    body: (
      <p>
        Features such as AI course matching give suggestions to help Users. The suggestions may be incomplete or
        inaccurate. They are not admission, immigration or legal advice. Users must check them against
        universities' official requirements before relying on them. Data received from Google APIs is never used
        for these features or to train AI models.
      </p>
    ),
  },
  {
    id: 'fees',
    title: 'Plans and fees',
    body: (
      <p>
        Plans and prices are agreed with each Customer in a quote or order. Fees are payable as stated there and,
        unless the quote says otherwise, are non-refundable. We may change prices for future billing periods with at
        least 30 days' notice. If fees are overdue, we may suspend the Service after giving notice.
      </p>
    ),
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    body: (
      <p>
        Technoheaven owns the Service, including its software, design, logos and the HeavenxCRM name. These Terms give
        the Customer a limited, non-exclusive, non-transferable right to use the Service during its subscription for
        its own business. If you send us feedback or suggestions, we may use them without any obligation to you.
      </p>
    ),
  },
  {
    id: 'availability',
    title: 'Availability, support and backups',
    body: (
      <p>
        We work to keep the Service available and secure, and we back up data regularly. However, the Service may
        sometimes be unavailable because of maintenance, updates or events outside our control. Unless a separate
        agreement says otherwise, we do not guarantee a specific uptime. Support is available at {mail}.
      </p>
    ),
  },
  {
    id: 'termination',
    title: 'Term, suspension and termination',
    body: (
      <>
        <p>
          These Terms apply while the Customer uses the Service. A Customer can stop using the Service and close its
          account by contacting us. We may suspend or end access if these Terms are seriously breached, if fees are
          not paid after notice, or if the law requires it.
        </p>
        <p>
          When an account ends, the Customer may ask for an export of its Customer Data within 30 days. After that we
          delete the workspace and its data as described in our <a href="/privacy-policy/#retention">Privacy Policy</a>.
          Any connected mailboxes are disconnected and their tokens deleted.
        </p>
      </>
    ),
  },
  {
    id: 'disclaimers',
    title: 'Disclaimers',
    body: (
      <p>
        Except as expressly stated in these Terms, the Service is provided “as is” and “as available”. To the extent
        the law allows, we disclaim all implied warranties, including merchantability, fitness for a particular
        purpose and non-infringement. Technoheaven does not guarantee admission, visa or business outcomes from using
        the Service.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        To the extent the law allows, Technoheaven is not liable for indirect, incidental, special, consequential or
        punitive damages, or for lost profits, revenue or data, arising from the Service. Our total liability for any
        claim related to the Service is limited to the fees the Customer paid us in the 12 months before the claim.
        Nothing in these Terms limits liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: 'indemnity',
    title: 'Indemnity',
    body: (
      <p>
        The Customer will defend and compensate Technoheaven against third-party claims that arise from Customer Data,
        emails the Customer sends through the Service, or the Customer's breach of these Terms or of the law.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We may update these Terms. We will change the “Last updated” date above and tell Customers about significant
        changes by email or in the Service at least 15 days before they take effect. If you keep using the Service
        after that, you accept the updated Terms.
      </p>
    ),
  },
  {
    id: 'general',
    title: 'General',
    body: (
      <p>
        These Terms are governed by the laws of the country where Technoheaven is registered, and its courts will
        hear any disputes, unless the law where the Customer is based requires otherwise. If any part of these Terms
        cannot be enforced, the rest still applies. If we do not enforce a right, we have not waived it. The Customer
        may not transfer these Terms without our consent. We may transfer them as part of a merger or sale of our
        business.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: <p>Questions about these Terms? Contact Technoheaven at {mail}.</p>,
  },
]

export default function Terms() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated={UPDATED}
      sections={sections}
      intro={
        <p>
          These terms cover how businesses and their staff may use HeavenxCRM: accounts, acceptable use, connecting
          Gmail and other email accounts, who owns the data, and each side's responsibilities.
        </p>
      }
    />
  )
}
