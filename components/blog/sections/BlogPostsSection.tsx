import { withBasePath } from "@/lib/base-path";
import Header from "@/components/blog/layout/Header";
import GraphicIcon2 from "@/components/blog/icons/GraphicIcon2";
import GraphicIcon3 from "@/components/blog/icons/GraphicIcon3";
import CardSection from "@/components/blog/sections/CardSection";
import CardSection2 from "@/components/blog/sections/CardSection2";
import CardSection3 from "@/components/blog/sections/CardSection3";
import CardSection4 from "@/components/blog/sections/CardSection4";
import CardSection5 from "@/components/blog/sections/CardSection5";
import CardSection6 from "@/components/blog/sections/CardSection6";
import CardSection7 from "@/components/blog/sections/CardSection7";
import GraphicIcon4 from "@/components/blog/icons/GraphicIcon4";
import InstIcon from "@/components/icons/InstIcon";
import InstMobSliderSection from "@/components/sections/InstMobSliderSection";
import Footer from "@/components/blog/layout/Footer";

export default function BlogPostsSection() {
  return (
    <main className="blog-page" data-v-2f659bdd="">
      <Header />
      <div className="page" data-v-2f659bdd="">
        <div className="blog-page__wrap" data-v-2f659bdd="">
          <div className="decor-circle-yellow" data-v-2f659bdd="" />
          <div className="decor-circle-yellow opacity" data-v-2f659bdd="" />
          <div className="blog-page__content" data-v-2f659bdd="">
            <div className="decor-ball" data-v-2f659bdd="">
              <GraphicIcon2 />
            </div>
            <h1
              className="blog__title h2 opacity-[0] [font-family:Bayon] text-[length:11.625rem] not-italic font-[400] tracking-[-.2325rem] leading-[78%] uppercase max-[1025px]:text-[length:5.5rem] max-[1025px]:tracking-[-.11rem]"
              data-v-2f659bdd=""
            >
              don’t board me blog
            </h1>
            <div className="blog__filter-wrap opacity-[0]" data-v-2f659bdd="">
              <div className="filter-block" data-v-2f659bdd="" data-v-e5e1ff7b="">
                <ul className="filter__categories" data-v-e5e1ff7b="">
                  <li className="category-item show-tab-anim" data-v-e5e1ff7b="">
                    <button
                      className="p2-medium [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
                      data-v-e5e1ff7b=""
                    >
                      {"all "}
                      <span className="active active-category-indicator" data-v-e5e1ff7b="" />
                    </button>
                  </li>
                </ul>
                <div className="filter__categories-mob show-tab-anim select-categories" data-v-e5e1ff7b="">
                  <div className="select" data-v-e5e1ff7b="" data-v-3618b444="">
                    <div className="select__current" data-v-3618b444="">
                      <p data-v-3618b444="">all</p>
                    </div>
                    <div className="select__icon" data-v-3618b444="">
                      <GraphicIcon3 />
                    </div>
                    <ul className="select__dropdown" data-v-3618b444="" />
                  </div>
                </div>
                <div className="filter__sort-wrap show-tab-anim" data-v-e5e1ff7b="">
                  <div className="select" data-v-e5e1ff7b="" data-v-3618b444="">
                    <div className="select__current" data-v-3618b444="">
                      <p data-v-3618b444="">newest</p>
                    </div>
                    <div className="select__icon" data-v-3618b444="">
                      <GraphicIcon3 />
                    </div>
                    <ul className="select__dropdown" data-v-3618b444="">
                      <li
                        className="other-item [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
                        data-v-3618b444=""
                      >
                        popular
                      </li>
                      <li
                        className="other-item [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
                        data-v-3618b444=""
                      >
                        oldest
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div id="blog__articles-wrap" className="blog__articles" data-v-2f659bdd="">
              <a
                href="/blog/what-you-need-to-know-about-bathing-your-pet"
                className="article-wrap first-load"
                data-id="6"
                data-v-2f659bdd=""
              >
                <CardSection />
              </a>
              <a
                href="/blog/a-couple-of-interesting-facts"
                className="article-wrap first-load"
                data-id="1"
                data-v-2f659bdd=""
              >
                <CardSection2 />
              </a>
              <a
                href="/blog/proper-care-for-dogs-involves-several-essential-aspects-to-ensure-their-well-being"
                className="article-wrap first-load"
                data-id="3"
                data-v-2f659bdd=""
              >
                <CardSection3 />
              </a>
              <a
                href="/blog/the-importance-of-vaccines"
                className="article-wrap first-load"
                data-id="7"
                data-v-2f659bdd=""
              >
                <CardSection4 />
              </a>
              <a
                href="/blog/make-your-decision-wisely"
                className="article-wrap first-load"
                data-id="4"
                data-v-2f659bdd=""
              >
                <CardSection5 />
              </a>
              <a
                href="/blog/the-first-steps-to-training"
                className="article-wrap first-load"
                data-id="2"
                data-v-2f659bdd=""
              >
                <CardSection6 />
              </a>
              <a
                href="/blog/what-food-is-better-to-choose"
                className="article-wrap first-load"
                data-id="5"
                data-v-2f659bdd=""
              >
                <CardSection7 />
              </a>
            </div>
          </div>
        </div>
        <div className="inst-block blog-page" data-v-2f659bdd="" data-v-591fe022="">
          <div className="inst-block__top-part" data-v-591fe022="">
            <p
              className="inst-block__text-blue inst-block__text-left [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
              data-v-591fe022=""
            >
              {" share the love "}
            </p>
            <p
              className="inst-block__text-blue inst-block__text-right [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
              data-v-591fe022=""
            >
              {" of your dog "}
            </p>
            <a
              href="https://www.instagram.com/dontboardme/"
              rel="noopener noreferrer"
              target="_blank"
              className="inst-block__found-us"
              data-v-591fe022=""
            >
              <div className="wrap" data-v-591fe022="" data-v-3738afe5="">
                <GraphicIcon4 />
                <InstIcon />
              </div>
            </a>
            <img className="inst-block__image" src={withBasePath("/section2/dog-ass.png")} alt="dog-ass" data-v-591fe022="" />
          </div>
          <div className="inst-block__content" data-v-591fe022="">
            <a
              className="link-inst [font-family:Bayon] text-[length:4.375rem] not-italic font-[400] tracking-[-.0875rem] leading-[78%] uppercase max-[1025px]:text-[length:2.5rem] max-[1025px]:tracking-[-.05rem]"
              href="https://www.instagram.com/dontboardme/"
              target="_blank"
              data-v-591fe022=""
            >
              @don’tboardme
            </a>
            <div className="how-it-works-box dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/medium-image-883ad1c84e.webp")} alt="" data-v-591fe022="" />
            </div>
            <div className="how-it-works-box-3 dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/medium-1547585-aa15f8ce2a.webp")} alt="" data-v-591fe022="" />
            </div>
            <div className="how-it-works-box-5 dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/medium-large-3e78beb56a.webp")} alt="" data-v-591fe022="" />
            </div>
            <div className="how-it-works-box-7 dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/section2-5.webp")} alt="" data-v-591fe022="" />
            </div>
            <div className="section2-box dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/medium-1618027531-13-p-sobaka-i-chelovek-sobaki-kr.webp")} alt="" data-v-591fe022="" />
            </div>
            <div className="section2-box-2 dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/medium-16fefe55f03c9bffd7bd870be9402df0c76aad3d-74.webp")} alt="" data-v-591fe022="" />
            </div>
            <div className="section2-box-3 dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/medium-089df56000232e2b8f0133d4adcd7674-a86e4d535b.webp")} alt="" data-v-591fe022="" />
            </div>
            <div className="section2-box-4 dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/medium-sobaka-pes-divchina-freepik-com-1200x675-ac.webp")} alt="" data-v-591fe022="" />
            </div>
            <div className="section2-box-5 dog-card" data-v-591fe022="">
              <img src={withBasePath("/section2/medium-dog-3344414-1920-1200x675-2dccbb4050.webp")} alt="" data-v-591fe022="" />
            </div>
            <InstMobSliderSection />
          </div>
          <Footer />
        </div>
      </div>
    </main>
  );
}
