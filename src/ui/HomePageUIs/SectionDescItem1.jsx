import { HiOutlineBolt, HiOutlineGlobeAlt } from "react-icons/hi2";
import Button from "../Button";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
function SectionDescItem1() {
  return (
    <>
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="font-semibold text-grey-900-primary"
      >
        Emplowering Jigawa Through Digital Innovation.
      </motion.h1>
      <p className="text-xl">
        Connecting communities, fostering growth, and driving digital
        transformation across Jigawa State
      </p>

      <div className="flex flex-wrap items-center gap-3 sm:space-x-4">
        <Button to="/signup">Join the Network</Button>
        <Button to="/events">See Upcoming Events</Button>
      </div>

      <div className="flex flex-wrap gap-4 sm:gap-8">
        <p className="flex items-center gap-2">
          <span className="text-xl text-primary">
            <HiOutlineBolt />
          </span>
          100+ Innovators
        </p>
        <p className="flex items-center gap-2">
          <span className="text-xl text-primary">
            <HiOutlineBolt />
          </span>
          100+ Projects
        </p>
        <p className="flex items-center gap-2">
          <span className="text-xl text-primary">
            <HiOutlineGlobeAlt />
          </span>
          Digital Jigawa
        </p>
      </div>
    </>
  );
}

export default SectionDescItem1;
