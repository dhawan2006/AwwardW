export type AccordionProps = {
  description: string;
  description2: string;
};

export default function Accordion({ description, description2 }: AccordionProps) {
  return (
    <div className="accordion__main" data-v-ef8e2e3e="">
      <p
        className="accordion__main-name [font-family:Bayon] text-[length:4.375rem] not-italic font-[400] tracking-[-.0875rem] leading-[78%] uppercase max-[1025px]:text-[length:2.5rem] max-[1025px]:tracking-[-.05rem]"
        data-v-ef8e2e3e=""
      >
        {description}
      </p>
      <p
        className="accordion__price [font-family:Bayon] text-[length:4.375rem] not-italic font-[400] tracking-[-.0875rem] leading-[78%] uppercase max-[1025px]:text-[length:2.5rem] max-[1025px]:tracking-[-.05rem]"
        data-v-ef8e2e3e=""
      >
        {description2}
      </p>
      <a href="/book-now" className="accordion__main-hover-btn" data-v-ef8e2e3e="">
        <div className="button-wrap" data-v-ef8e2e3e="" data-v-a323671e="">
          <div className="left-circle" data-v-a323671e="" />
          <div className="button-wrap__content" data-v-a323671e="">
            <div className="button-wrap__left-circle" data-v-a323671e="" />
            <p
              className="button-wrap__text [font-family:Bayon] text-[length:1.875rem] not-italic font-[400] tracking-[-.0375rem] leading-[100%] uppercase max-[1025px]:text-[length:1.25rem] max-[1025px]:tracking-[-.025rem]"
              data-v-a323671e=""
            >
              try it
            </p>
            <div className="button-wrap__right-circle" data-v-a323671e="" />
          </div>
          <div className="right-circle" style={{ right: "undefinedpx" } as React.CSSProperties} data-v-a323671e="" />
        </div>
      </a>
    </div>
  );
}
