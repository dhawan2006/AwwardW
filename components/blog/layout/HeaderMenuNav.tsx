import { withBasePath } from "@/lib/base-path";
import GraphicIcon5 from "@/components/blog/icons/GraphicIcon5";
import GraphicIcon6 from "@/components/blog/icons/GraphicIcon6";
import GraphicIcon7 from "@/components/blog/icons/GraphicIcon7";
import HeaderMenuNavItem from "@/components/ui/HeaderMenuNavItem";
import HeaderMenuNavLink, { type HeaderMenuNavLinkProps } from "@/components/blog/ui/HeaderMenuNavLink";
import headerMenuNavLinksContent from "@/content/blog-header-menu-nav-links.json";

const headerMenuNavLinks = headerMenuNavLinksContent as HeaderMenuNavLinkProps[];

export default function HeaderMenuNav() {
  return (
    <nav className="header-menu__nav-wrap" data-v-f0103df8="">
      {headerMenuNavLinks.map((item, i) => (
        <HeaderMenuNavLink key={i} {...item} />
      ))}
      <a
        aria-current="page"
        href={withBasePath("/blog")}
        className="router-link-active router-link-exact-active header-menu__nav-link [font-family:Bayon] text-[length:4.375rem] not-italic font-[400] tracking-[-.0875rem] leading-[78%] uppercase max-[1025px]:text-[length:2.5rem] max-[1025px]:tracking-[-.05rem]"
        data-v-f0103df8=""
      >
        {" blog "}
        <span className="menu__hover-ball n1" data-v-f0103df8="">
          <HeaderMenuNavItem />
        </span>
        <span className="menu__hover-ball n2" data-v-f0103df8="">
          <HeaderMenuNavItem />
        </span>
      </a>
      <a
        href="/contacts"
        className="header-menu__nav-link [font-family:Bayon] text-[length:4.375rem] not-italic font-[400] tracking-[-.0875rem] leading-[78%] uppercase max-[1025px]:text-[length:2.5rem] max-[1025px]:tracking-[-.05rem]"
        data-v-f0103df8=""
      >
        {" contacts "}
        <span className="menu__hover-ball n1" data-v-f0103df8="">
          <HeaderMenuNavItem />
        </span>
        <span className="menu__hover-ball n2" data-v-f0103df8="">
          <HeaderMenuNavItem />
        </span>
      </a>
      <div className="header-menu__social-links" data-v-f0103df8="">
        <a className="social-link" href="https://www.instagram.com/dontboardme/" target="_blank" data-v-f0103df8="">
          <GraphicIcon5 />
        </a>
        <a className="social-link" target="_blank" href="https://tik-tok.com/dontboardme/" data-v-f0103df8="">
          <GraphicIcon6 />
        </a>
        <a className="social-link" target="_blank" href="https://wa.me/+18584492691" data-v-f0103df8="">
          <GraphicIcon7 />
        </a>
      </div>
    </nav>
  );
}
