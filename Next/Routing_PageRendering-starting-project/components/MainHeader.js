
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NavBar from './Nav-bar';

export default function MainHeader() {

  return (
    <header id="main-header">
      <div id="logo">
        <Link href="/">NextNews</Link>
      </div>
      <nav>
        <ul>
          <li>
          <NavBar href="/news">News</NavBar>
          </li>
          <li>
         <NavBar href="/archive">Archive</NavBar>
          </li>
        </ul>
      </nav>
    </header>
  );
}