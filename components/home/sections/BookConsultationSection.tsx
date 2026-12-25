import BookConsultationItem from "@/components/home/ui/BookConsultationItem";

export default function BookConsultationSection() {
  return (
    <section className="book-consultation" data-v-c4136270="">
      <div className="book-consult" data-v-c4136270="" data-v-90a61a9c="">
        <div className="book-consult__top" data-v-90a61a9c="">
          <h3
            className="book-consult__title [font-family:Bayon] text-[length:14.75rem] not-italic font-[400] tracking-[-.295rem] leading-[78%] uppercase max-[1025px]:text-[length:5.5rem] max-[1025px]:tracking-[-.11rem]"
            data-v-90a61a9c=""
          >
            Have questions?
          </h3>
          <p
            className="book-consult__description [font-family:Bayon] text-[length:4.375rem] not-italic font-[400] tracking-[-.0875rem] leading-[78%] uppercase max-[1025px]:text-[length:2.5rem] max-[1025px]:tracking-[-.05rem]"
            data-v-90a61a9c=""
          >
            {" Contact us at "}
            <a href="tel:858-449-2691" className="telephone-link underline" data-v-90a61a9c="">
              858-449-2691
            </a>
            {". "}
          </p>
          <a href="/book-now" className="book-consult__btn-wrap" data-v-90a61a9c="">
            <div className="button-wrap" data-v-90a61a9c="" data-v-a323671e="">
              <div className="left-circle" data-v-a323671e="" />
              <div className="button-wrap__content" data-v-a323671e="">
                <div className="button-wrap__left-circle" data-v-a323671e="" />
                <p
                  className="button-wrap__text [font-family:Bayon] text-[length:1.875rem] not-italic font-[400] tracking-[-.0375rem] leading-[100%] uppercase max-[1025px]:text-[length:1.25rem] max-[1025px]:tracking-[-.025rem]"
                  data-v-a323671e=""
                >
                  book now
                </p>
                <div className="button-wrap__right-circle" data-v-a323671e="" />
              </div>
              <div
                className="right-circle"
                style={{ right: "undefinedpx" } as React.CSSProperties}
                data-v-a323671e=""
              />
            </div>
          </a>
        </div>
        <div className="book-consult__wrap-balls" data-v-90a61a9c="">
          <div className="decor__yellow-ball n1" data-v-90a61a9c="">
            <BookConsultationItem />
          </div>
          <div className="decor__yellow-ball n1" data-v-90a61a9c="">
            <BookConsultationItem />
          </div>
          <div className="decor__yellow-ball n2" data-v-90a61a9c="">
            <BookConsultationItem />
          </div>
          <div className="decor__yellow-ball n3" data-v-90a61a9c="">
            <BookConsultationItem />
          </div>
          <div className="decor__yellow-ball n4" data-v-90a61a9c="">
            <BookConsultationItem />
          </div>
          <div className="decor__yellow-ball n5" data-v-90a61a9c="">
            <BookConsultationItem />
          </div>
          <div className="decor__yellow-ball n6" data-v-90a61a9c="">
            <BookConsultationItem />
          </div>
          <div className="decor__yellow-ball n7" data-v-90a61a9c="">
            <BookConsultationItem />
          </div>
        </div>
      </div>
    </section>
  );
}
