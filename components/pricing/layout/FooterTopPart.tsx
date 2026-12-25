import { withBasePath } from "@/lib/base-path";
import FooterIcon from "@/components/icons/FooterIcon";
import FooterLink, { type FooterLinkProps } from "@/components/ui/FooterLink";
import footerLinksContent from "@/content/pricing-footer-links.json";
import footerLinks2Content from "@/content/pricing-footer-links2.json";

const footerLinks = footerLinksContent as FooterLinkProps[];

const footerLinks2 = footerLinks2Content as FooterLinkProps[];

export default function FooterTopPart() {
  return (
    <div className="footer__top-part" data-v-46cd4f4c="">
      <div className="footer__top-left" data-v-46cd4f4c="">
        <a href={withBasePath("/")} className="footer__logo-link" data-v-46cd4f4c="">
          <FooterIcon />
        </a>
        <div
          className="footer__top-left-details [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
          data-v-46cd4f4c=""
        >
          <p data-v-46cd4f4c="">San Diego-Carlsbad, CA Metropolitan Area</p>
          <a
            className={
              'underline-hover relative after:bg-[color:var(--c-red)] after:content-[""] after:h-[.0625rem] after:absolute after:right-0 after:top-full after:[transition:all_.3s_ease-out] after:w-0'
            }
            href="mailto:ayvamail@gmail.com"
            target="_blank"
            data-v-46cd4f4c=""
          >
            ayvamail@gmail.com
          </a>
        </div>
      </div>
      <div className="footer__top-right" data-v-46cd4f4c="">
        <div className="footer__top-right_left" data-v-46cd4f4c="">
          <a
            aria-current="page"
            href={withBasePath("/pricing")}
            className="router-link-active router-link-exact-active footer-link"
            data-v-46cd4f4c=""
          >
            <div className="link-wrap" data-v-46cd4f4c="" data-v-6acff8ec="">
              <p
                className="link__text [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
                data-v-6acff8ec=""
              >
                pricing
              </p>
            </div>
          </a>
          {footerLinks.map((item, i) => (
            <FooterLink key={i} {...item} />
          ))}
        </div>
        <div className="footer__top-right_right" data-v-46cd4f4c="">
          {footerLinks2.map((item, i) => (
            <FooterLink key={i} {...item} />
          ))}
          <a href="https://www.instagram.com/dontboardme/" target="_blank" className="footer-link" data-v-46cd4f4c="">
            <div className="link-wrap" data-v-46cd4f4c="" data-v-6acff8ec="">
              <p
                className="link__text [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
                data-v-6acff8ec=""
              >
                instagram
              </p>
            </div>
          </a>
          <a href="https://tik-tok.com/dontboardme/" target="_blank" className="footer-link" data-v-46cd4f4c="">
            <div className="link-wrap" data-v-46cd4f4c="" data-v-6acff8ec="">
              <p
                className="link__text [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
                data-v-6acff8ec=""
              >
                tik-tok
              </p>
            </div>
          </a>
        </div>
      </div>
      <a
        className="p2-medium mobile-email-link [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
        href="mailto:ayvamail@gmail.com"
        target="_blank"
        data-v-46cd4f4c=""
      >
        ayvamail@gmail.com
      </a>
    </div>
  );
}
