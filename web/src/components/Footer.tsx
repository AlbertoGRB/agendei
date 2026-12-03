const LINKS = [
  { href: 'https://github.com/AlbertoGRB', label: 'Alberto Gabriel' },
  { href: 'https://github.com/AlbertoGRB/agendei', label: 'Código no GitHub' },
  {
    href: 'https://www.instagram.com/iaexplicadaoficial/',
    label: 'IA Explicada no Instagram',
  },
];

const linkClass =
  'rounded underline underline-offset-2 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700';

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-3xl px-4 py-6 text-center text-xs text-slate-600">
      <p>
        Feito por{' '}
        <a
          href={LINKS[0].href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {LINKS[0].label}
        </a>
        {LINKS.slice(1).map((link) => (
          <span key={link.href}>
            {' · '}
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {link.label}
            </a>
          </span>
        ))}
      </p>
    </footer>
  );
}
