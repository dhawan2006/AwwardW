import PageShellEffects from "@/components/interactions/PageShellEffects";
import PreloaderInteraction from "@/components/interactions/PreloaderInteraction";
import HeaderInteraction from "@/components/interactions/HeaderInteraction";
import BlogInteraction from "@/components/interactions/BlogInteraction";
import InstagramBlockInteraction from "@/components/interactions/InstagramBlockInteraction";
import BlogPostsSection from "@/components/blog/sections/BlogPostsSection";
import PreloaderSvgIcon from "@/components/icons/PreloaderSvgIcon";
import GraphicIcon from "@/components/icons/GraphicIcon";

export default function BlogPage() {
  return (
    <>
      <div id="__nuxt">
        <div>
          <BlogPostsSection />
          <div className="preloader" data-v-52908708="">
            <PreloaderSvgIcon />
            <button className="preloader__ball-wrap" data-v-52908708="">
              <GraphicIcon />
            </button>
            <div className="preloader__content-wrap" data-v-52908708="">
              <p className="preloader__title" data-v-52908708="">
                bounce a ball to get to the site
              </p>
              <p className="preloader__title-mob" data-v-52908708="">
                loading 0%
              </p>
              <p className="preloader__description" data-v-52908708="">
                {" You've landed on a dog walking site. Follow our rules to keep your dog happy "}
              </p>
            </div>
          </div>
        </div>
      </div>
      <PageShellEffects />
      <PreloaderInteraction />
      <HeaderInteraction />
      <BlogInteraction />
      <InstagramBlockInteraction />
    </>
  );
}
