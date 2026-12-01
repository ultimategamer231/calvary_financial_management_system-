"use client";

import { Fragment, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function MemberPagination({ page, size, count, query }: {
  page: number; size: number; count: number; query: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const last = Math.max(1, Math.ceil(count / size));
  const numbers = [...new Set([1, page - 1, page, page + 1, page === 1 ? 3 : 0, last])]
    .filter(n => n >= 1 && n <= last).sort((a, b) => a - b);
  function href(n: number, perPage = size) {
    const params = new URLSearchParams(query);
    params.set("page", String(n));
    params.set("size", String(perPage));
    return "/members?" + params;
  }
  return <div className="member-pages">
    <div className="member-page-summary">
      <span aria-live="polite">{count ? `${(page - 1) * size + 1}–${Math.min(page * size, count)} of ${count}` : "0 members"}</span>
      <label>Per page <select value={size} disabled={pending} onChange={event => {
        const next = href(1, Number(event.target.value));
        start(() => router.push(next, { scroll: false }));
      }}>{[10, 25, 50].map(n => <option key={n}>{n}</option>)}</select></label>
    </div>
    <nav aria-label="Member directory pages">
      {page > 1 ? <Link href={href(page - 1)} aria-label="Previous page" scroll={false}>‹</Link> : <span aria-hidden="true" className="unavailable">‹</span>}
      {numbers.map((n, i) => <Fragment key={n}>
        {i > 0 && n - numbers[i - 1] > 1 && <span aria-hidden="true">…</span>}
        <Link href={href(n)} scroll={false} aria-current={page === n ? "page" : undefined} aria-label={"Page " + n}>{n}</Link>
      </Fragment>)}
      {page < last ? <Link href={href(page + 1)} aria-label="Next page" scroll={false}>›</Link> : <span aria-hidden="true" className="unavailable">›</span>}
    </nav>
  </div>;
}
