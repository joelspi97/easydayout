import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactElement } from 'react';
import { paddedLink } from '../styles';

export const metadata: Metadata = { title: 'Privacy Notice | EasyDayOut' };

export default function PrivacyNotice(): ReactElement {
  return (
    <div className="px-4 py-12 text-center">
      <h1 className="text-3xl font-bold">Privacy Notice</h1>
      <p className="my-4">The EasyDayOut privacy notice is being prepared.</p>
      <Link className={`${paddedLink} font-bold underline`} href="/">Back to home</Link>
    </div>
  );
}
