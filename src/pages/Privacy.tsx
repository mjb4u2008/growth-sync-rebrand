/**
 * Migrated from the published GrowthSync policy, read November 1, 2026:
 * https://www.growthsync.com/legals/privacy-policy
 */
import { useEffect } from 'react';
import { CONTACT_EMAIL, LOGIN_URL, PRIVACY_EFFECTIVE_DATE, YOUTUBE_TERMS_URL } from './config';
import '@/styles/legal.css';

export function Privacy() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Privacy policy | GrowthSync';
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previous = canonical?.getAttribute('href');
    canonical?.setAttribute('href', 'https://growthsync.com/privacy');
    return () => {
      document.title = previousTitle;
      if (canonical && previous !== null && previous !== undefined) canonical.setAttribute('href', previous);
    };
  }, []);

  return <main className="legal-page">
    <article className="legal-document" aria-labelledby="privacy-title">
      <header>
        <h1 id="privacy-title">Privacy policy</h1>
        <p className="legal-summary">A plain-English summary of what we collect, why we collect it, and how we handle it.</p>
        <p className="legal-effective">Effective date: {PRIVACY_EFFECTIVE_DATE}.</p>
      </header>
      <p>This privacy policy covers GrowthSync’s marketing website and the <a href={LOGIN_URL}>GrowthSync app</a> (app.growthsync.com).</p>

      <h2 id="youtube">GrowthSync app and YouTube data</h2>
      <p><strong>YouTube API Services.</strong> GrowthSync uses YouTube API Services. By connecting a YouTube channel to GrowthSync, you agree to be bound by the <a href={YOUTUBE_TERMS_URL}>YouTube Terms of Service</a>. Google’s use of your data is described in the <a href="http://www.google.com/policies/privacy">Google Privacy Policy</a>.</p>

      <p><strong>What we access and store.</strong> When you connect a YouTube channel, we access and store the following information.</p>
      <ul>
        <li>Your channel ID and name, subscriber and video counts, and the OAuth tokens that keep your channel connected.</li>
        <li>Details about your uploaded videos, including IDs, titles, descriptions, thumbnails, links, and publication dates, plus engagement counts (views, likes, and comment counts).</li>
        <li>Top-level comments on those videos, including when they were posted, commenter display names and channel IDs, and replies in threads when that feature is enabled.</li>
        <li>Replies you post through GrowthSync and any Shorts you schedule for publication.</li>
      </ul>

      <p><strong>How we use it.</strong> We use YouTube data only to provide the features you use. We show comments in your GrowthSync inbox, draft replies with AI, post replies you approve or automate, apply your edits, and show channel and video performance. If you schedule a Short, we upload and publish it on your behalf.</p>
      <p>GrowthSync can group comments by person, use AI to assess sentiment and loyalty, and route comments to automations you set up. If a commenter shares an email address in a comment, GrowthSync can save it to their contact record in your workspace.</p>

      <p><strong>Sharing.</strong> We share YouTube data only with service providers that run these features for us. Render hosts our app and database. Anthropic and OpenAI provide AI models for comment analysis and reply drafting. These providers process data on our behalf and may not use it for their own purposes. We do not sell YouTube data, use it for advertising, or use it to train AI models.</p>

      <p><strong>Security.</strong> Data is encrypted in transit (HTTPS). OAuth tokens are encrypted at rest. Within GrowthSync, access is limited to staff who need it to operate and support the service.</p>

      <p><strong>Retention and deletion.</strong> We keep YouTube data only while your channel is connected, and we refresh or delete it at least every 30 days. If you disconnect YouTube in GrowthSync, revoke access, or ask us to delete your data, we delete your stored YouTube data within 7 days. Deleting our stored copies does not delete anything on YouTube. To delete published content, use YouTube directly. If you change or cancel a scheduled Short or disconnect before it goes live, GrowthSync may remove the unpublished upload from YouTube.</p>

      <p><strong>Revoking access.</strong> In addition to disconnecting in GrowthSync, you can revoke GrowthSync’s access to your Google account at any time in your <a href="https://security.google.com/settings/security/permissions">Google account permissions</a>.</p>

      <p><strong>Questions.</strong> Contact <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with any questions or complaints about how we handle your data.</p>

      <h2>What we collect on the marketing website</h2>
      <p>On this website, we collect the minimum information needed to talk to you about whether GrowthSync is a fit.</p>
      <ul>
        <li><strong>Forms you submit.</strong> Our business inquiry form collects your name, email address, company or brand name, website, and any notes you choose to add. Our book-a-call and event intake forms collect your name, company name, email address, social handles or phone number, and any notes you choose to add. We also record which form on the site you used, so we know how you found us. Submissions are processed for us by Formspree (form processing), Supabase (database storage), and Slack (internal notifications), under their privacy policies.</li>
        <li><strong>Scheduling.</strong> Booking a call happens through Calendly, embedded on our booking page and governed by Calendly’s privacy policy. If you entered your email in one of our forms first, we pass it to Calendly to prefill the booking. We receive the booking details you submit (name, email, and the time you pick).</li>
        <li><strong>Ads and conversion measurement.</strong> This site loads the Meta (Facebook) Pixel and the Google Ads tag, which report page views and form conversions (such as booking a call) to those platforms so we can measure paid campaign performance. These tags can set cookies, collect your IP address, device and browser information, and the pages you visit on this site, and read ad click identifiers (such as gclid or fbclid) from the URL. Meta may also use this data to build ad audiences.
          <p>Meta and Google process measurement data under their own privacy policies. We do not send your form answers to these platforms beyond what is needed to record that a conversion happened.</p>
        </li>
        <li><strong>Paid campaign attribution.</strong> When you arrive from a paid campaign, we keep the campaign fields utm_source, utm_medium, utm_campaign, utm_content, and utm_term, and the click identifiers gclid, gbraid, wbraid, fbclid, and msclkid when present, in first-party browser storage for up to 90 days. This record also includes the landing page, referrer, and capture time. If you submit a form, we include this attribution record with your request so we can understand which campaigns lead to real conversations.</li>
        <li><strong>Server logs.</strong> Our hosting provider keeps standard request logs (IP address, browser type, pages requested) for security and reliability. We do not run our own visitor analytics on this site today; if that changes, we will update this policy first.</li>
      </ul>

      <h2>How we use website data</h2>
      <ul>
        <li>To reply to your request and schedule a call.</li>
        <li>To answer follow-up questions.</li>
        <li>To measure which pages and paid campaigns lead to real conversations.</li>
        <li>To improve the product by understanding which use cases come up most often.</li>
      </ul>

      <h2>Who we share website data with</h2>
      <p>Service providers who process data on our behalf: Formspree (form processing), Supabase (database storage), Slack (internal notifications), Calendly (scheduling), Google and Meta (ads measurement), and our hosting provider (serving the site and keeping request logs). Each operates under its own privacy terms. Beyond that:</p>
      <ul>
        <li>We don’t sell your information.</li>
        <li>We don’t share your form answers with advertisers for resale or third-party profiling. Conversion reporting sends only the fields needed to record that a conversion happened.</li>
        <li>We don’t use your information to train third-party AI models.</li>
      </ul>

      <h2>Cookies and your choices</h2>
      <p>This site does not set its own cookies. The Calendly embed and the Meta and Google measurement tags may set theirs. You can block or clear cookies in your browser, and you can limit ad tracking through Google’s Ads Settings and Meta’s ad preferences.</p>
      <p>You can also clear the first-party attribution record described above through your browser’s site-data or local-storage controls.</p>

      <h2>Retention and deletion of form and booking details</h2>
      <p>We keep form and booking details for as long as we need them for the purposes above. You can ask us to delete the contact information you’ve shared at any time by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We’ll confirm deletion within 30 days, including asking our service providers to delete their copies.</p>

      <h2>Your rights</h2>
      <p>You can ask what information we hold about you, ask us to correct it, or ask us to delete it. Depending on where you live, local law may give you additional rights. For any of these, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we’ll respond within 30 days.</p>

      <h2>Security and where data lives</h2>
      <p>Data is transmitted over HTTPS and processed by our service providers in the United States. If you believe you’ve found a security issue, see our <a href="/security">security page</a> for how to report it.</p>

      <h2>Changes</h2>
      <p>If we materially change how we handle information, we’ll update this page and bump the effective date above. For substantive changes we’ll notify people who have a relationship with us.</p>

      <h2>Contact</h2>
      <p>Questions or requests? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </article>
  </main>;
}
