import { withBasePath } from "@/lib/base-path";
import GraphicIcon16 from "@/components/home/icons/GraphicIcon16";

export type HeaderMenuNavLinkProps = {
  link: string;
  label: string;
};

export default function HeaderMenuNavLink({ link, label }: HeaderMenuNavLinkProps) {
  return (
    <a
      href={withBasePath(link)}
      className="header-menu__nav-link [font-family:Bayon] text-[length:4.375rem] not-italic font-[400] tracking-[-.0875rem] leading-[78%] uppercase max-[1025px]:text-[length:2.5rem] max-[1025px]:tracking-[-.05rem]"
      data-v-f0103df8=""
    >
      {label}
      <span className="menu__hover-ball n1" data-v-f0103df8="">
        <GraphicIcon16 />
      </span>
      <span className="menu__hover-ball n2" data-v-f0103df8="">
        <GraphicIcon16 />
      </span>
    </a>
  );
}
