import Link from "next/link";

export function FeatherMark() {
  return <span className="feather-mark" aria-label="Hany Akl feather mark"><svg viewBox="0 0 64 64" role="img" aria-hidden="true"><path d="M52 7C31 9 14 19 11 37c-2 11 5 18 14 16C43 49 50 29 52 7Z" fill="none" stroke="currentColor" strokeWidth="2.2"/><path d="M10 56C21 40 33 27 49 13M19 45l-1-13m8 5 1-13m6 7 5-12m-2 25 12-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span>;
}

export function LibraryHeader({english=false}:{english?:boolean}) {
  return <header className="library-topbar"><Link className="library-brand" href={english?"/en":"/"}><FeatherMark/><span><b>HANY AKL</b><small>{english?"A MESSAGE OF GOODNESS":"هاني عقل · رسالة خير"}</small></span></Link><nav><Link href={english?"/en/library":"/library"}>{english?"Library":"المكتبة"}</Link><Link href={english?"/en/radio":"/radio"}>{english?"Quran Radio":"إذاعة القرآن"}</Link><Link href={english?"/library":"/library"}>{english?"Arabic":"العربية"}</Link></nav></header>;
}

export function LibraryFooter(){return <footer className="library-footer"><span>HANY AKL <i>✦</i> هاني عقل</span><small>رسالة خير… وأثر يبقى</small></footer>}
