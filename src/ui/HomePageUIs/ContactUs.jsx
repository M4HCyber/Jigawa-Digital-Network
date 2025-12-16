import { FaSquareWhatsapp } from "react-icons/fa6";
import { HiOutlineEnvelope } from "react-icons/hi2";
function ContactUs() {
  return (
    <div>
      <p className="font-semibold text-primary">Contact Us</p>
      <p className="flex items-center gap-3">
        <span className="text-2xl">
          <HiOutlineEnvelope />
        </span>
        Info@jdn.com
      </p>
      <p className="flex items-center gap-3">
        <span className="text-2xl text-primary">
          <FaSquareWhatsapp />
        </span>
        +234 8135080092
      </p>
    </div>
  );
}

export default ContactUs;
