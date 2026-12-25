import { withBasePath } from "@/lib/base-path";

export type FooterLinkProps = {
  link: string;
  description: string;
};

export default function FooterLink({ link, description }: FooterLinkProps) {
  return (
    <a href={withBasePath(link)} className="footer-link" data-v-46cd4f4c="">
      <div className="link-wrap" data-v-46cd4f4c="" data-v-6acff8ec="">
        <p
          className="link__text [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
          data-v-6acff8ec=""
        >
          {description}
        </p>
      </div>
    </a>
  );
}
