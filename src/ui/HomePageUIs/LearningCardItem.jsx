function LearningCardItem({ learning }) {
  const { title, name, imgUrl, description, tooltip } = learning;
  return (
    <div className="">
      <div className="relative">
        <img src={imgUrl} alt={imgUrl} className="rounded-t-xl" />
        <div className="absolute right-5 top-5 rounded-[5px] bg-white-foreground px-3 py-1 text-sm">
          <p>{tooltip}</p>
        </div>
      </div>
      <div className="rounded-b-xl bg-white-foreground p-5">
        <p className="uppercase">{name}</p>
        <h4 className="font-bold">{title}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default LearningCardItem;
