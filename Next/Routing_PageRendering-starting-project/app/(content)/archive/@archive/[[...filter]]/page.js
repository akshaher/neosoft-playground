import Link from "next/link";
import {
  getAvailableNewsMonths,
  getAvailableNewsYears,
  getNewsForYear,
  getNewsForYearAndMonth,
} from "@/lib/news";
import NewsList from "@/components/news-list";
import { Suspense } from "react";

async function FilterHeader({year, month}) {
  
  const availbleYears = await getAvailableNewsYears();
  let links = availbleYears;

  if (year && !month) {
    news = await getNewsForYear(year);
    links = getAvailableNewsMonths(year);
  }

  if (
    (year && !availbleYears.includes(year)) ||
    (month &&
      !getAvailableNewsMonths(year).includes(month))
  ) {
    throw new Error("Invalid Filter");
  }

  if (year && month) {
    links = [];
  }

  return <header id="archive-header">
        <nav>
          <ul>
            {links.map((link) => {
              const href = year
                ? `/archive/${year}/${link}`
                : `/archive/${link}`;
              return (
                <li key={link}>
                  <Link href={href}>{link}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
}

async function FilteredNews({year, month}) {
  let news;
  if (year && !month) {
    news = await getNewsForYear(year);
  } else if (year && month) {
    news = await getNewsForYearAndMonth(year, month);
  }

  let newscontent = <p>NO News found for the selected Period.</p>;

  if (news && news.length > 0) {
    newscontent = <NewsList news={news} />;
  }

  return newscontent;
}

export default async function FilteredNewsPage({ params }) {
  const filter = params.filter;
  console.log(filter);

  const selectedYear = filter?.[0];
  console.log(selectedYear);

  const selectedMonth = filter?.[1];


  return (
    <>
    <Suspense fallback={<p>Loading Filter..</p>}>
    <FilterHeader year={selectedYear} month={selectedMonth}/>
      </Suspense>
      <Suspense fallback={<p>Loading News..</p>}>
        <FilteredNews year={selectedYear} month={selectedMonth} />
      </Suspense>
    </>
  );
}
