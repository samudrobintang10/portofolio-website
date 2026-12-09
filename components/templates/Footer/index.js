import SocialLinks from "../../elements/SocialLinks";

export default function Footer() {
  return (
    <footer className="pt-6 pb-2 lg:py-10 bg-primary-brown border-t-[1px] border-black">
      <div className="grid lg:flex container-page lg:justify-between lg:flex-row-reverse gap-y-3 items-center justify-center justify-items-center">
        <SocialLinks />
        <p className="font-pangolin text-xs lg:text-base text-black font-normal text-center">
          &copy; {new Date().getFullYear()} Bintang Samudro
        </p>
      </div>
    </footer>
  );
}
