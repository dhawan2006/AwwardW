import { withBasePath } from "@/lib/base-path";
import GraphicIcon2 from "@/components/pricing/icons/GraphicIcon2";
import GraphicIcon3 from "@/components/pricing/icons/GraphicIcon3";
import GraphicIcon4 from "@/components/pricing/icons/GraphicIcon4";
import HeaderMenuNavItem from "@/components/ui/HeaderMenuNavItem";
import HeaderMenuNavLink, { type HeaderMenuNavLinkProps } from "@/components/pricing/ui/HeaderMenuNavLink";
import headerMenuNavLinksContent from "@/content/pricing-header-menu-nav-links.json";

const headerMenuNavLinks = headerMenuNavLinksContent as HeaderMenuNavLinkProps[];

export default function HeaderMenuNav() {
  return (
    <nav className="header-menu__nav-wrap" data-v-f0103df8="">
      <a
        aria-current="page"
        href={withBasePath("/pricing")}
        className="router-link-active router-link-exact-active header-menu__nav-link [font-family:Bayon] text-[length:4.375rem] not-italic font-[400] tracking-[-.0875rem] leading-[78%] uppercase max-[1025px]:text-[length:2.5rem] max-[1025px]:tracking-[-.05rem]"
        data-v-f0103df8=""
      >
        {" pricing "}
        <span className="menu__hover-ball n1" data-v-f0103df8="">
          <HeaderMenuNavItem />
        </span>
        <span className="menu__hover-ball n2" data-v-f0103df8="">
          <HeaderMenuNavItem />
        </span>
      </a>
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
