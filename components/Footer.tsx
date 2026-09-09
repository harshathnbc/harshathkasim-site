import type { Dictionary } from "@/i18n/dictionaries";

export default function Footer({
  newsletter,
  footer,
}: {
  newsletter: Dictionary["newsletter"];
  footer: Dictionary["footer"];
}) {
  return (
    <footer className="w-full border-t border-line/60 mt-24">
      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Newsletter signup (Buttondown) */}
        <div className="max-w-xl">
          <p className="text-sm text-text-soft mb-3">{newsletter.heading}</p>
          <form
            action="https://buttondown.email/api/emails/embed-subscribe/harshath"
            method="post"
            target="_blank"
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="email"
              name="email"
              required
              dir="ltr"
              placeholder={newsletter.placeholder}
              aria-label={newsletter.placeholder}
              className="flex-1 rounded-lg border border-line/60 bg-surface/40 px-4 py-2.5 text-sm text-text placeholder:text-muted focus:border-accent/60 focus:outline-none"
            />
            <button type="submit" className="btn-glass px-5 py-2.5 text-sm text-text whitespace-nowrap">
              {newsletter.button}
            </button>
          </form>
        </div>

        <div className="mt-10 pt-8 border-t border-line/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.16em] text-muted">
          <span dir="ltr">&copy; {new Date().getFullYear()} Harshath Kasim</span>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 normal-case tracking-normal">
            {/*
              Sitewide, plain follow link to Ordiveo. This site is the only
              domain linking to ordiveo.com, so every page here vouching for
              it is what gets its pages out of "discovered, not indexed".
              Keep it a direct href: no nofollow, no UTM, no redirect.
            */}
            <a
              href="https://ordiveo.com"
              className="link-underline text-text-soft hover:text-text"
            >
              {footer.ordiveo}
            </a>
            <a
              href="mailto:hello@harshathkasim.com"
              dir="ltr"
              className="link-underline text-text-soft hover:text-text"
            >
              hello@harshathkasim.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
