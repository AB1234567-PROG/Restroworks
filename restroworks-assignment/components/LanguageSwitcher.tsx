'use client';
import { usePathname, useRouter } from 'next/navigation';

export default function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <select onChange={(e) => switchLocale(e.target.value)} value={currentLocale} className="p-2 border rounded">
      <option value="en">English</option>
      <option value="es">Español</option>
    </select>
  );
}