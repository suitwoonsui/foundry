import { redirect } from 'next/navigation';

export default function Home() {
  // Wallet connect UI lives on /admin. Treat it as the app landing page.
  redirect('/admin');
}

