import {
  FaSquareXTwitter,
  FaSquareFacebook,
  FaLinkedin,
  FaSquareInstagram,
} from "react-icons/fa6";
import NavLinks from "./NavLinks";
import ContactUs from "./HomePageUIs/ContactUs";

import Logo from "./Logo";

function Footer() {
  return (
    <footer className="mb-8">
      <div className="xl: flex flex-wrap justify-between leading-10">
        <div>
          <Logo />
          <p className="mt-5 text-sm">
            Jigawa Digital Network - Connecting Communitie, Diriving Innovation
          </p>
          <NavLinks />
        </div>
        <div>
          <ContactUs />
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-5">
        <div>
          &copy; {new Date().getFullYear()} Jigawa Network All right reserved
        </div>
        <div className="flex gap-4 text-4xl text-icon-disabled">
          <FaSquareXTwitter />
          <FaSquareFacebook />
          <FaLinkedin />
          <FaSquareInstagram />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
