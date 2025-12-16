/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
function StoriesCardItem({ story }) {
  const { story: cardStory, name, title, imgUrl } = story;
  return (
    <motion.div
      className="space-y-5 rounded-[10px] bg-bg-grey-50 px-8 py-8"
      initial={{
        rotate: 0,
      }}
      whileHover={{
        rotate: 5,
      }}
    >
      <p>{cardStory}</p>
      <div className="flex items-center gap-3">
        <div>
          <img src={imgUrl} alt={imgUrl} />
        </div>
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm">{title}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default StoriesCardItem;
