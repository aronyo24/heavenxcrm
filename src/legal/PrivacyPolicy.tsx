import LegalLayout, { CONTACT_EMAIL, type LegalSection } from './LegalLayout'

const UPDATED = 'December 5, 2026'
const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

const sections: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <p>
          HeavenxCRM (“HeavenxCRM”, “we”, “us”, “our”) is a customer relationship management (CRM) platform for
          student admission consultancies and study-abroad agencies. HeavenxCRM is built and operated by
          Technoheaven. You can reach us at {mail} or through <a href="https://heavenxcrm.com">heavenxcrm.com</a>.
        </p>
        <p>This policy covers:</p>
        <ul>
          <li>our website at <code>heavenxcrm.com</code>;</li>
          <li>
            the HeavenxCRM application, including every company workspace at <code>&lt;company&gt;.heavenxcrm.com</code>{' '}
            (the “Service”); and
          </li>
          <li>
            the email integrations in the Service, including <strong>Connect with Google (Gmail)</strong> and Connect
            with Microsoft 365.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'roles',
    title: 'Our role: customers and their data',
    body: (
      <>
        <p>
          HeavenxCRM is sold to businesses (“Customers”), such as education consultancies. Each Customer gets its own
          workspace and its own separate database. A Customer's staff (“Users”) use the Service to manage that
          Customer's leads, students and applications.
        </p>
        <p>
          For the data that a Customer and its Users put into their workspace (for example student records,
          documents, notes and emails), <strong>the Customer is the data controller</strong> and Technoheaven
          processes that data only on the Customer's behalf and on its instructions. If you are a student or lead
          whose details are held in a consultancy's CRM, please contact that consultancy first. We will help them
          respond to your request.
        </p>
        <p>
          For account, billing, website and support data, Technoheaven is the data controller.
        </p>
      </>
    ),
  },
  {
    id: 'data-we-collect',
    title: 'Information we collect',
    body: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li>
            <strong>Demo and contact requests</strong>: your name, email address, phone number, company name and
            your message, when you fill in the form on our website.
          </li>
          <li>
            <strong>Account information</strong>: Users' names, email addresses, roles and login credentials.
            Passwords are stored only as salted hashes.
          </li>
          <li>
            <strong>Customer content</strong>: what Customers and Users enter or upload into the Service, such as
            lead and student profiles, academic records, application details, documents, tasks, notes, meeting
            records and email messages.
          </li>
        </ul>
        <h3>Information from connected services</h3>
        <ul>
          <li>
            <strong>Google (Gmail)</strong>: covered in detail in <a href="#google-user-data">section 4</a>.
          </li>
          <li>
            <strong>Microsoft 365</strong>: when a Customer connects a Microsoft 365 mailbox, the Service uses
            Microsoft Graph to send email from that mailbox and, when reply tracking is on, to read student replies,
            on the same terms as the Gmail integration in section 4.
          </li>
          <li>
            <strong>Facebook Lead Ads</strong>: when a Customer connects a Facebook Page, the Service receives the
            leads submitted through that Page's lead forms (for example name, email and phone) and adds them to the
            Customer's pipeline.
          </li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>
            <strong>Technical and security logs</strong>: IP address, browser type, the pages and API endpoints
            requested, and timestamps. We use these to keep the Service secure and working.
          </li>
          <li>
            <strong>Activity logs</strong>: the Service records important actions inside a workspace (for example
            “mailbox connected” or “application status changed”) so that Customers can audit what happened.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'google-user-data',
    title: 'Google user data and Gmail permissions',
    body: (
      <>
        <p>
          The Service includes an optional feature, <strong>“Connect with Google”</strong>, that lets a Customer's
          administrator connect a Gmail or Google Workspace mailbox. Once it is connected, the CRM sends
          emails to students from that mailbox through the Gmail API and, if the Customer turns on reply tracking,
          logs students' replies on the right student record. This way the Customer does not need to set up SMTP
          servers or app passwords.
        </p>

        <h3>4.1 Permissions (scopes) we request</h3>
        <table>
          <thead>
            <tr>
              <th>Scope</th>
              <th>Why we need it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>openid</code>, <code>email</code>, <code>profile</code>
              </td>
              <td>
                To identify which Google account was connected and show its email address and name on the
                integration settings page, so the administrator knows which mailbox the CRM is sending from.
              </td>
            </tr>
            <tr>
              <td>
                <code>https://www.googleapis.com/auth/gmail.send</code>
              </td>
              <td>
                To send the emails that Users write or trigger in the CRM (for example messages to students,
                application updates and meeting invitations) from the connected mailbox.
              </td>
            </tr>
            <tr>
              <td>
                <code>https://www.googleapis.com/auth/gmail.readonly</code>
                <br />
                (only if reply tracking is on)
              </td>
              <td>
                To find students' replies to emails sent from the CRM and add them to the conversation history on
                that student's record. This access is read-only: HeavenxCRM never deletes, moves, labels, archives
                or marks messages as read in your mailbox.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Google shows each permission on its consent screen and you can choose not to grant one. If you do not grant
          the read permission, the CRM still sends email but turns reply tracking off.
        </p>

        <h3>4.2 How we use Google user data</h3>
        <ul>
          <li>
            <strong>Sending</strong>: the Service creates the message a User wrote or triggered in the CRM and sends
            it through the Gmail API. A copy of that outgoing message (recipient, subject, body and attachments) is
            saved in the CRM on the related student's communication history.
          </li>
          <li>
            <strong>Reply tracking</strong>: the Service checks the connected inbox regularly for messages received
            in the last 7 days. For each new message it first reads only the <em>Message-ID</em> and{' '}
            <em>From</em> headers. It downloads the full message only if it might be a reply from a student, and
            stores it in the CRM <strong>only if</strong> it matches a student in that Customer's CRM, either
            because it replies to an email the CRM sent or because the sender's address is a student's address.
            Messages that do not match a student (for example personal mail, newsletters, auto-replies and
            bounces) are discarded and are <strong>not stored</strong>.
          </li>
          <li>
            <strong>Account details</strong>: the connected email address and display name are shown to the
            Customer's administrators on the integration page.
          </li>
        </ul>
        <p>We use Google user data <strong>only</strong> to provide these user-facing features. We do not:</p>
        <ul>
          <li>sell Google user data;</li>
          <li>use or transfer Google user data for advertising, including retargeting, personalized or interest-based ads;</li>
          <li>use Google user data to determine creditworthiness or for lending purposes;</li>
          <li>
            use Google user data to develop, improve or train generalized or non-personalized artificial
            intelligence or machine learning models;
          </li>
          <li>
            let humans read Google user data, except (a) with the Customer's affirmative agreement for specific
            messages, for example to investigate a support request; (b) when needed for security purposes, such as
            investigating abuse; (c) to comply with applicable law; or (d) when the data has been aggregated and
            anonymized for internal operations.
          </li>
        </ul>

        <h3>4.3 Limited Use disclosure</h3>
        <p className="rounded-xl border border-brand-200 bg-brand-50 p-4 font-medium text-ink">
          HeavenxCRM's use and transfer to any other app of information received from Google APIs will adhere to
          the{' '}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>

        <h3>4.4 Sharing of Google user data</h3>
        <p>
          We do not share or transfer Google user data to third parties, except: (a) to the Customer whose mailbox it
          is, inside that Customer's own CRM workspace; (b) to our hosting infrastructure providers that store data on
          our behalf, under confidentiality and security obligations; (c) when required by law; or (d) as part of a
          merger, acquisition or sale of assets, with notice to you and subject to this policy. Google user data is
          never shared between different Customers' workspaces.
        </p>

        <h3>4.5 How OAuth tokens are protected</h3>
        <ul>
          <li>
            Connecting uses Google's standard OAuth 2.0 sign-in. <strong>We never see or store your Google
            password.</strong>
          </li>
          <li>
            The OAuth access token and refresh token are <strong>encrypted at rest</strong> (AES-based Fernet
            encryption) with a key kept separately from the database, and are stored in the Customer's own
            workspace database. They are never sent to the browser or shown to Users.
          </li>
          <li>
            The sign-in flow is protected by a signed, time-limited <code>state</code> value to prevent request
            forgery. All traffic between your browser, our servers and Google uses HTTPS (TLS).
          </li>
          <li>
            Only a Customer's administrators can connect or disconnect the mailbox, and every connection is logged
            in the workspace's activity log.
          </li>
        </ul>

        <h3>4.6 Disconnecting, revoking and deleting Google data</h3>
        <ul>
          <li>
            An administrator can click <strong>Disconnect</strong> on the email integration page at any time. The
            Service then revokes the token with Google and deletes the stored access token, refresh token, scopes and
            account details at once.
          </li>
          <li>
            You can also remove HeavenxCRM's access at any time from your Google Account at{' '}
            <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">
              myaccount.google.com/permissions
            </a>
            .
          </li>
          <li>
            Emails that were already logged on student records stay part of the Customer's CRM data until the
            Customer deletes them or closes its account (see <a href="#retention">section 8</a>). To ask for these
            to be deleted, contact the Customer or email us at {mail}.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use information',
    body: (
      <ul>
        <li>to provide, run and maintain the Service and each Customer's workspace;</li>
        <li>to send emails, notifications and meeting invitations that Users ask the Service to send;</li>
        <li>to answer demo requests, support questions and other messages;</li>
        <li>to keep the Service secure, prevent abuse and fix errors;</li>
        <li>to send service-related notices, for example about security, changes or billing; and</li>
        <li>to meet our legal obligations.</li>
      </ul>
    ),
  },
  {
    id: 'sharing',
    title: 'How we share information',
    body: (
      <>
        <p>We do not sell personal information. We share it only:</p>
        <ul>
          <li>
            <strong>Within a Customer's workspace</strong>: with that Customer's Users, according to the roles and
            permissions the Customer sets.
          </li>
          <li>
            <strong>With service providers</strong> that help us run the Service, such as server hosting, and our
            website's form delivery service (FormSubmit) for demo requests. They may use the data only to provide
            their service to us.
          </li>
          <li>
            <strong>With services you connect</strong>, such as Google, Microsoft or Facebook, as needed to perform
            the actions you ask for, for example sending an email through your mailbox.
          </li>
          <li>
            <strong>For legal reasons</strong>: when required by law, or to protect the rights, property or safety of
            our Customers, Users, the public or us.
          </li>
          <li>
            <strong>In a business transfer</strong>: if Technoheaven is involved in a merger, acquisition or sale of
            assets, subject to this policy.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <ul>
        <li>All connections to the website and the Service use HTTPS (TLS).</li>
        <li>Each Customer's data is kept in its own separate database.</li>
        <li>
          Passwords are hashed. Integration secrets, such as OAuth tokens and mail server passwords, are encrypted at
          rest.
        </li>
        <li>Access inside a workspace is controlled by role-based permissions.</li>
        <li>Access to production servers is limited to authorized Technoheaven staff.</li>
      </ul>
    ),
  },
  {
    id: 'retention',
    title: 'Data retention and deletion',
    body: (
      <>
        <p>
          We keep Customer data for as long as the Customer's account is active. Customers can edit or delete their
          records in the Service at any time. When a Customer closes its account, we delete its workspace database
          and files within 30 days, except where the law requires us to keep something longer. Backups are
          overwritten on a rolling basis after that.
        </p>
        <p>
          OAuth tokens are deleted at once when a mailbox is disconnected. Demo request emails are kept as long as
          needed to follow up and then deleted. Server logs are kept for a limited period for security purposes.
        </p>
        <p>
          To ask for your data to be deleted, email {mail}. If the data belongs to a Customer's workspace, we will
          pass your request to that Customer and help them handle it.
        </p>
      </>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <p>
        Depending on where you live, you may have the right to access, correct, delete, export or limit the use of
        your personal information, or to object to how it is used. To use these rights, email {mail}. If your data is
        held in a Customer's workspace, we will forward your request to that Customer. You may also complain to your
        local data protection authority.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and similar technologies',
    body: (
      <p>
        Our website does not use advertising or tracking cookies. It loads fonts from Google Fonts, which receives
        your IP address to deliver them. The Service uses browser storage only for what it needs to work, such as
        keeping you signed in.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        The Service is meant for businesses and their staff. It is not directed to children, and we do not knowingly
        collect personal information from children. Customers who hold records about students who are minors are
        responsible for having the right legal basis and consents for that data.
      </p>
    ),
  },
  {
    id: 'transfers',
    title: 'International transfers',
    body: (
      <p>
        Our servers and service providers may be located in a different country from you. When we transfer personal
        information across borders, we take steps to protect it as this policy describes.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time. We will change the “Last updated” date above and, for
        significant changes, notify Customers by email or in the Service. If we change how we use Google user data,
        we will ask for your consent again where required.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <p>
        If you have questions about this policy or how we handle your data, contact Technoheaven at {mail}.
      </p>
    ),
  },
]

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated={UPDATED}
      sections={sections}
      intro={
        <p>
          This policy explains what information HeavenxCRM collects, how we use it, and how we protect it. It
          includes how we handle data from Google when you connect a Gmail account, the permissions we ask for, and
          how your OAuth tokens are kept safe.
        </p>
      }
    />
  )
}
