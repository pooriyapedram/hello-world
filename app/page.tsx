'use client';

import { useState } from "react";
import { Activity, Archive, Bell, BriefcaseBusiness, Building2, ClipboardCheck, FileText, Headphones, LayoutDashboard, Package, Search, Settings, ShoppingBag, ShoppingCart, Users, Wallet, Workflow, ChartNoAxesCombined } from "lucide-react";

const modules = [
  ["پرسنلی و حضور و غیاب", Users], ["مالی و حسابداری", Wallet], ["بودجه و برنامه‌ریزی", Activity],
  ["فروش و پخش", ShoppingCart], ["انبار و کالا", Package], ["مشتریان و مرکز تماس", Headphones],
  ["فروشگاه اینترنتی", ShoppingBag], ["دانش و اسناد", FileText], ["خرید و تدارکات", Archive],
  ["کار و پروژه", BriefcaseBusiness], ["اتوماسیون و دبیرخانه", Workflow], ["ارزیابی و نظرسنجی", ClipboardCheck]
] as const;

export default function Home() {
  const [active, setActive] = useState("نمای کلی");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const visible = modules.filter(([name]) => name.includes(query));

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Building2 size={21}/></div><div><strong>اُرگانا</strong><small>مدیریت یکپارچه سازمان</small></div></div>
      <div className="org"><div className="org-avatar">آ</div><div><b>آرمان تجارت</b><small>فضای کاری نمونه</small></div></div>
      <div className="nav-label">فضای کاری</div>
      <button className={`nav-item ${active === "نمای کلی" ? "active" : ""}`} onClick={() => setActive("نمای کلی")}><LayoutDashboard size={17}/>نمای کلی</button>
      <div className="nav-label">ماژول‌ها · ۱۲</div>
      {modules.map(([name, Icon]) => <button key={name} className={`nav-item ${active === name ? "active" : ""}`} onClick={() => setActive(name)}><Icon size={17}/>{name}</button>)}
      <div className="sidebar-foot">
        <button className="nav-item" onClick={() => setNotice("تنظیمات سازمان در نقشه راه توسعه قرار دارد.")}><Settings size={17}/>تنظیمات سازمان</button>
        <div className="profile"><div className="avatar">م</div><div><b>مدیر سیستم</b><small>مدیر اصلی · نمونه</small></div></div>
      </div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="crumb">فضای کاری　/　<b>{active}</b></div><div className="top-actions"><input className="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="جست‌وجو در ماژول‌ها..." /><Bell size={18} color="#858ba0"/></div></header>
      <div className="content">
        <section className="welcome"><div><div className="eyebrow">●　گزارش مدیریتی سازمان</div><h1>{active === "نمای کلی" ? "صبح بخیر، مدیر سیستم" : active}</h1><p>{active === "نمای کلی" ? "وضعیت سازمان و فعالیت‌های مهم را در یک نگاه دنبال کنید." : "این ماژول در نقشه راه توسعه قرار دارد."}</p></div><button className="primary" onClick={() => setNotice("فرم ایجاد مورد جدید در مرحله بعد اضافه می‌شود.")}>＋　ایجاد مورد جدید</button></section>
        {notice && <div className="notice">{notice}</div>}
        <section className="metrics">
          {[[ "کارکنان فعال", "۱۲۸", "نفر", "+۸.۲٪ نسبت به ماه قبل" ],["فروش این ماه","۸۴۲","میلیون تومان","+۱۲.۵٪ نسبت به ماه قبل"],["سفارش‌های باز","۳۶","سفارش","در جریان"],["درخواست‌های در انتظار","۹","درخواست","نیازمند بررسی"]] .map(([label,value,unit,foot]) => <article className="card metric" key={label}><div className="metric-head"><span>{label}</span><span className="metric-icon"><ChartNoAxesCombined size={17}/></span></div><strong>{value} <small>{unit}</small></strong><div className="metric-foot">{foot}</div></article>)}
        </section>
        <section className="columns">
          <article className="panel"><h2>نمای کلی عملکرد</h2><div className="panel-sub">شاخص نمونه فعالیت سازمان در هفته اخیر</div><div className="chart">{[42,58,49,72,61,88,77,96,70,83,100,91].map((h,i)=><div key={i} className="bar" style={{height:`${h}%`}}/>)}</div></article>
          <article className="panel"><h2>دسترسی سریع</h2><div className="panel-sub">میان‌برهای پرکاربرد سازمان</div><div className="shortcuts">{["ثبت درخواست خرید","افزودن کارمند","ثبت فاکتور","ایجاد پروژه"].map((item)=><button className="shortcut" key={item} onClick={()=>setNotice(`«${item}» در نسخه بعدی فعال می‌شود.`)}>{item}　↗</button>)}</div></article>
        </section>
        <section className="columns">
          <article className="panel"><h2>درخواست‌های نیازمند بررسی</h2><div className="panel-sub">موارد نمونه برای نمایش گردش تأیید</div>{[["تأیید درخواست خرید تجهیزات اداری","واحد تدارکات"],["بررسی فاکتور فروش شماره ۱۴۰۵-۲۱۸","واحد مالی"],["تأیید مرخصی کارمند","منابع انسانی"]].map(([title,unit])=><div className="approval" key={title}><ClipboardCheck size={18} color="#7667e8"/><div>{title}<small>{unit}</small></div><span className="tag">در انتظار</span></div>)}</article>
          <article className="panel"><h2>ماژول‌های فعال در نقشه محصول</h2><div className="panel-sub">برای مشاهده جزئیات، یک ماژول را انتخاب کنید.</div><div className="module-list">{visible.map(([name,Icon])=><button className="module" key={name} onClick={()=>setActive(name)}><Icon size={15}/>　{name}</button>)}</div><div className="panel-sub" style={{marginTop:12}}><Search size={12} style={{display:"inline",verticalAlign:"middle"}}/>　{visible.length} ماژول مطابق جست‌وجو</div></article>
        </section>
        <footer className="panel-sub" style={{padding:"15px 2px"}}>اُرگانا · نسخه آغازین ۰.۱ · اطلاعات داشبورد صرفاً نمایشی هستند.</footer>
      </div>
    </main>
  </div>;
}
