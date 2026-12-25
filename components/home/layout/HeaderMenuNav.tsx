import GraphicIcon2 from "@/components/home/icons/GraphicIcon2";
import GraphicIcon3 from "@/components/home/icons/GraphicIcon3";
import GraphicIcon4 from "@/components/home/icons/GraphicIcon4";
import HeaderMenuNavLink, { type HeaderMenuNavLinkProps } from "@/components/home/ui/HeaderMenuNavLink";
import headerMenuNavLinksContent from "@/content/home-header-menu-nav-links.json";

const headerMenuNavLinks = headerMenuNavLinksContent as HeaderMenuNavLinkProps[];

export default function HeaderMenuNav() {
  return (
    <nav className="header-menu__nav-wrap" data-v-f0103df8="">
      {headerMenuNavLinks.map((item, i) => (
        <HeaderMenuNavLink key={i} {...item} />
      ))}
      <div className="header-menu__social-links" data-v-f0103df8="">
        <a className="social-link" href="https://www.instagram.com/dontboardme/" target="_blank" data-v-f0103df8="">
          <GraphicIcon2 />
        </a>
        <a className="social-link" target="_blank" href="https://tik-tok.com/dontboardme/" data-v-f0103df8="">
          <GraphicIcon3 />
        </a>
        <a className="social-link" target="_blank" href="https://wa.me/+18584492691" data-v-f0103df8="">
          <GraphicIcon4 />
        </a>
      </div>
    </nav>
  );
}
