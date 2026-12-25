import { withBasePath } from "@/lib/base-path";
import GraphicIcon9 from "@/components/home/icons/GraphicIcon9";
import ArrowIcon from "@/components/home/icons/ArrowIcon";
import CircleActiveIcon from "@/components/home/icons/CircleActiveIcon";
import GraphicIcon10 from "@/components/home/icons/GraphicIcon10";
import PageOurServicesItem from "@/components/home/ui/PageOurServicesItem";
import PageOurServicesItem2 from "@/components/home/ui/PageOurServicesItem2";

export default function PageOurServicesSection() {
  return (
    <section className="main-page__our-services" data-v-c4136270="">
      <div className="our-services" data-v-c4136270="" data-v-8c030c1d="">
        <div className="our-services__decor-ball" data-v-8c030c1d="">
          <GraphicIcon9 />
        </div>
        <h2
          className="our-services__title [font-family:Bayon] text-[length:18.3125rem] not-italic font-[400] tracking-[-.36625rem] leading-[78%] uppercase max-[1025px]:text-[length:6.8125rem] max-[1025px]:tracking-[-.13625rem]"
          data-v-8c030c1d=""
        >
          our services
        </h2>
        <div className="our-services__arrow-wrap" data-v-8c030c1d="">
          <ArrowIcon />
        </div>
        <div className="our-services__content" data-v-8c030c1d="">
          <div className="our-services__content-wrap" data-v-8c030c1d="">
            <div className="our-services__big-circle" data-v-8c030c1d="" />
            <div className="our-services__walking" data-v-8c030c1d="">
              <p
                className="service__slide-num [font-family:Bayon] text-[length:6rem] not-italic font-[400] tracking-[-.12rem] leading-[78%] uppercase max-[1025px]:text-[length:3.5rem] max-[1025px]:tracking-[-.07rem]"
                data-v-8c030c1d=""
              >
                <span className="slide-num__zero" data-v-8c030c1d="">
                  0
                </span>
                <span className="slide-num__wrap" data-v-8c030c1d="">
                  <span data-v-8c030c1d="">1</span>
                </span>
              </p>
              <div className="services__slider-icons" data-v-8c030c1d="">
                <CircleActiveIcon />
                <div className="services__slider-icons-wrap" data-v-8c030c1d="">
                  <div className="toys-wrap hidden_toy first" data-v-8c030c1d="" data-v-010466b5="">
                    <PageOurServicesItem />
                  </div>
                  <div className="toys-wrap hidden_toy second" data-v-8c030c1d="" data-v-4384c2db="">
                    <GraphicIcon10 />
                  </div>
                  <div className="toys-wrap hidden_toy third" data-v-8c030c1d="" data-v-bf27fda9="">
                    <PageOurServicesItem2 />
                  </div>
                  <button className="toy-wrap active" data-v-8c030c1d="">
                    <div className="toys-wrap" data-v-8c030c1d="" data-v-010466b5="">
                      <PageOurServicesItem />
                    </div>
                  </button>
                  <button className="toy-wrap next" data-v-8c030c1d="">
                    <div className="toys-wrap" data-v-8c030c1d="" data-v-4384c2db="">
                      <GraphicIcon10 />
                    </div>
                  </button>
                  <button className="toy-wrap prev" data-v-8c030c1d="">
                    <div className="toys-wrap" data-v-8c030c1d="" data-v-bf27fda9="">
                      <PageOurServicesItem2 />
                    </div>
                  </button>
                  <button className="toy-wrap outside" data-v-8c030c1d="">
                    <div className="toys-wrap" data-v-8c030c1d="" data-v-bf27fda9="">
                      <PageOurServicesItem2 />
                    </div>
                  </button>
                </div>
              </div>
              <div className="our-services__walking-dog" data-v-8c030c1d="">
                <button className="btn-slide__mob prev" data-v-8c030c1d="">
                  <ArrowIcon />
                </button>
                <button className="btn-slide__mob next" data-v-8c030c1d="">
                  <ArrowIcon />
                </button>
                <img
                  src={withBasePath("/page-our-services/slide1.png")}
                  alt="our dog"
                  className="active page-our-services-image"
                  loading="lazy"
                  data-v-8c030c1d=""
                />
                <img
                  src={withBasePath("/page-our-services/slide2.png")}
                  alt="our dog"
                  className="page-our-services-image-2"
                  loading="lazy"
                  data-v-8c030c1d=""
                />
                <img
                  src={withBasePath("/page-our-services/slide3.png")}
                  alt="our dog"
                  className="page-our-services-image-3"
                  loading="lazy"
                  data-v-8c030c1d=""
                />
              </div>
              <a href="/book-now" className="book-now-label" data-v-8c030c1d="">
                <div className="button-wrap" data-v-8c030c1d="" data-v-a323671e="">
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
              <div className="our-services__walking-slide" data-v-8c030c1d="">
                <div className="walking-slide__progress-wrap" data-v-8c030c1d="">
                  <div className="progress-line" data-v-8c030c1d="" data-v-0a75fcd1="">
                    <span
                      className="start progress-line__fill"
                      style={{ transform: "scaleX(0%)" } as React.CSSProperties}
                      data-v-0a75fcd1=""
                    />
                  </div>
                </div>
                <div data-v-8c030c1d="">
                  <div className="slide-text__wrap-hidden mb24" data-v-8c030c1d="">
                    <p
                      className="walking-slide__title [font-family:Bayon] text-[length:6rem] not-italic font-[400] tracking-[-.12rem] leading-[78%] uppercase max-[1025px]:text-[length:3.5rem] max-[1025px]:tracking-[-.07rem]"
                      data-v-8c030c1d=""
                    >
                      {" dog walking "}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
