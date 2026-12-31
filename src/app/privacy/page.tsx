import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy & Terms - Stable Channels',
  description:
    'Privacy Policy and Terms of Service for Stable Channels - Self-custodial Bitcoin Lightning wallet.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col justify-between selection:bg-[#F7931A]/20 selection:text-[#F7931A]">
      <main className="py-16 md:py-24">
        <Container className="max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F7931A] hover:text-[#F7931A] hover:underline mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Stable Channels</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
            Privacy Policy &amp; Terms of Service
          </h1>
          <p className="text-sm text-zinc-400 mb-10">
            Last updated: December 2026
          </p>
          <div className="bg-[#F7931A]/10 border-l-4 border-[#F7931A] p-5 rounded-r-xl mb-12">
            <p className="text-sm text-[#F7931A] leading-relaxed font-medium">
              <strong>Important Notice:</strong> Stable Channels is a
              self-custodial Bitcoin wallet. You retain full control of your
              private keys and funds. If you do not understand the risks of
              self-custody and Lightning Network usage, do not use this app.
            </p>
          </div>
          <div className="max-w-none space-y-8 text-base text-zinc-400 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Introduction
              </h2>
              <p>
                Stable Channels is a self-custodial Bitcoin Lightning wallet
                designed to enable programmable payment flows. We do not have
                custody of your funds at any time.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Not a Cryptocurrency Exchange
              </h2>
              <p className="mb-3">
                Stable Channels is not a cryptocurrency exchange, brokerage,
                custodian, or money services business. We do not buy, sell, or
                exchange cryptocurrency or fiat currency on anyone&apos;s
                behalf, do not operate an order book or matching engine, and do
                not offer fiat on- or off-ramps. The app is self-custodial
                software that lets peers manage Bitcoin volatility and exposure
                directly with one another over the Lightning Network.
              </p>
              <p>
                Everything in Stable Channels is self-custody: at no point do
                we, or any third party, hold, control, or take possession of
                your funds.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Stability Is Not a Promise
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Your balance is always bitcoin. The app shows a dollar value
                  and tries to keep it steady, but you are holding bitcoin, not
                  dollars, a stablecoin, or a bank deposit. Nothing in the app
                  can be redeemed for US dollars.
                </li>
                <li>
                  Keeping your balance stable is best-effort. Neither Stable
                  Channels nor anyone else is obliged to add bitcoin to your
                  channel, keep your balance stable, or keep offering stability
                  at all. Stability can stop at any time, for example if our
                  node or your device is offline, if a payment fails, if a
                  channel closes, if the price moves sharply, or if we stop
                  offering the service.
                </li>
                <li>
                  The app shows how much bitcoin is on the other side of your
                  channel helping keep you stable. That is shown for information
                  only. It is not a contract, a promise, a guarantee, or a
                  reserve held for you, and should not be read as one.
                </li>
                <li>
                  Dollar amounts come from third-party price sources and are
                  estimates. They can be wrong or late.
                </li>
                <li>
                  If you are not comfortable holding bitcoin and its price
                  swings, do not use Stable Channels.
                </li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Data Collection
              </h2>
              <p className="mb-4">
                We collect a limited set of data necessary to operate the
                app&apos;s core functionality.
              </p>
              <h3 className="text-lg font-semibold text-white mb-2">
                Types of Data Collected
              </h3>
              <ul className="list-disc pl-6 space-y-2 mb-6">
                <li>
                  <strong>Financial Information (Other Financial Info)</strong>{' '}
                  - Payment-related data (e.g., routed payments, channel
                  activity) processed and stored to enable Lightning
                  functionality.
                </li>
                <li>
                  <strong>Identifiers (User ID)</strong> - Pseudonymous
                  identifiers (such as node identifiers or session-related
                  identifiers) used to associate activity with a specific wallet
                  instance.
                </li>
                <li>
                  <strong>Contact Info (Email Address, optional)</strong> - If
                  you choose to give us your email address in the app, we store
                  it with your wallet&apos;s node identifier. An email is never
                  required to use the app.
                </li>
                <li>
                  <strong>Usage Data (Other Usage Data)</strong> - Operational
                  and diagnostic data related to app performance and payment
                  execution.
                </li>
                <li>
                  <strong>Push Notification Tokens</strong> - Device tokens are
                  stored to deliver payment and channel-related notifications.
                </li>
                <li>
                  <strong>IP Addresses and Server Logs</strong> - When your
                  device connects to our website, our API, or our Lightning
                  node, our servers see its IP address and record it in server
                  logs.
                </li>
              </ul>
              <h3 className="text-lg font-semibold text-white mb-2">
                How Data Is Used
              </h3>
              <p className="mb-2">Data is used strictly for:</p>
              <ul className="list-disc pl-6 space-y-1 mb-4">
                <li>Enabling Lightning payments and channel management</li>
                <li>Associating payments with a wallet/session</li>
                <li>
                  Maintaining service reliability, security, and performance
                </li>
                <li>Delivering push notifications</li>
                <li>Replying to you when you contact us</li>
                <li>
                  If you give us your email: sending occasional product news and
                  offers, which you can unsubscribe from at any time
                </li>
              </ul>
              <p>
                We do not sell or rent your data, and we do not use it for
                third-party advertising or advertising profiles.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Data Linkage
              </h2>
              <p className="mb-3">
                Collected data may be linked to a user&apos;s wallet or device
                identifier to ensure correct operation of payment and channel
                functionality.
              </p>
              <p>
                If you give us your email address, it is linked to your
                wallet&apos;s node identifier. Apart from that, we do not
                attempt to associate data with your real-world identity, and we
                do not use IP addresses to identify you.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">No Tracking</h2>
              <p className="mb-2">We do not:</p>
              <ul className="list-disc pl-6 space-y-1 mb-4">
                <li>Track users across apps or websites</li>
                <li>Share data with advertising networks or data brokers</li>
                <li>Use third-party data for profiling</li>
              </ul>
              <p>
                We do not use third-party advertising, analytics, or tracking
                SDKs in the app or on this website.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Third-Party Services
              </h2>
              <p className="mb-3">
                To work, the app connects to the following services. Each one
                sees your device&apos;s IP address when the app contacts it:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-6">
                <li>
                  Our Lightning Service Provider (LSP), operated by Stable
                  Channels, for channel operations
                </li>
                <li>
                  Public blockchain data services (Blockstream and
                  mempool.space) to read and broadcast Bitcoin transactions
                </li>
                <li>
                  Lightning network graph data (Rapid Gossip Sync by Lightning
                  Dev Kit) to find payment routes
                </li>
                <li>
                  Public price APIs from exchanges and aggregators (such as
                  Kraken, Coinbase, Bitstamp, Bitfinex, and CoinGecko) for the
                  BTC/USD price
                </li>
                <li>
                  Google Firebase Cloud Messaging (Android) and Apple Push
                  Notification service (iOS) to deliver push notifications
                </li>
                <li>
                  Any Lightning address or payment service you choose to pay
                </li>
              </ul>
              <p>
                If you email us, your message is handled by our email provider.
                These services are required for core functionality. We do not
                use third-party advertising or tracking SDKs.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Data Retention
              </h2>
              <ul className="list-disc pl-6 space-y-2 mb-6">
                <li>
                  <strong>Server logs, including IP addresses</strong> -
                  typically kept for about 30 days, then deleted.
                </li>
                <li>
                  <strong>Email address</strong> - kept until you ask us to
                  delete it.
                </li>
                <li>
                  <strong>Push notification tokens</strong> - kept while you use
                  the app, or until you ask us to delete them.
                </li>
                <li>
                  <strong>
                    Payment, channel, and wallet-identifier records
                  </strong>{' '}
                  - kept for accounting, security, and dispute resolution,
                  because they are needed to operate and settle Lightning
                  channels.
                </li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Your Choices and Deletion
              </h2>
              <ul className="list-disc pl-6 space-y-2 mb-6">
                <li>
                  To have your email address and push notification token
                  deleted, email{' '}
                  <a
                    className="text-[#F7931A] hover:underline"
                    href="mailto:support@stablechannels.com"
                  >
                    support@stablechannels.com
                  </a>{' '}
                  from the address you gave us, or include your wallet&apos;s
                  node ID. We will delete them within 30 days.
                </li>
                <li>
                  Payment and channel records are not deleted on request, for
                  the reasons above.
                </li>
                <li>
                  You can unsubscribe from our emails at any time, and turn off
                  push notifications in your device settings.
                </li>
                <li>
                  Deleting the app removes the wallet data stored on your
                  device. Move your funds out and back up your seed phrase
                  first: we cannot recover them.
                </li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Self-Custody
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Private keys are generated and stored on your device</li>
                <li>We cannot access, recover, or control your funds</li>
                <li>
                  You are solely responsible for securing your seed phrase
                </li>
                <li>
                  All funds remain under your exclusive control at all times -
                  there are no custodial accounts or balances held by us or
                  anyone else
                </li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Operational Requirements
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Your device must be periodically reachable for payment
                  coordination
                </li>
                <li>Push notifications may be used to wake the app</li>
                <li>
                  Extended offline periods can stop stability payments and can
                  lead to your channel being closed
                </li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Channel Duration
              </h2>
              <p>
                Channels are not guaranteed to stay open and may close at any
                time, due to protocol conditions or the actions of either side.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                No Guarantees
              </h2>
              <p className="mb-2">
                Stable Channels is experimental software provided &quot;as
                is&quot;:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>No guarantees of uptime, stability, or performance</li>
                <li>Transactions are irreversible</li>
                <li>
                  No guarantee that your balance will stay stable or keep its
                  dollar value
                </li>
                <li>You assume all risk, including potential loss of funds</li>
                <li>
                  Nothing here is financial, investment, legal, or tax advice
                </li>
                <li>
                  To the fullest extent the law allows, Stable Channels is not
                  liable for any loss, including loss of funds, loss of value,
                  or lost profits
                </li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Your Responsibility
              </h2>
              <p>
                You are responsible for making sure your use of the app is legal
                where you live, and for any taxes.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">Open Source</h2>
              <p>
                Source code:{' '}
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F7931A] hover:underline font-medium"
                >
                  {siteConfig.githubUrl}
                </a>
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">Changes</h2>
              <p>We may update this policy. Updates will be posted here.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">Contact</h2>
              <p>
                <a
                  className="text-[#F7931A] hover:underline"
                  href="mailto:support@stablechannels.com"
                >
                  support@stablechannels.com
                </a>
              </p>
            </section>
          </div>
        </Container>
      </main>
      <footer className="bg-gray-900 py-8 border-t border-gray-800">
        <Container className="max-w-3xl text-center text-xs text-gray-400">
          <p>
            © {siteConfig.year} {siteConfig.name}. All rights reserved.
          </p>
        </Container>
      </footer>
    </div>
  );
}
