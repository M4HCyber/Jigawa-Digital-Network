import ListItem from "./ListItem";

function List() {
  return (
    <ul className="flex flex-col gap-4">
      <ListItem>Meet innovators and entrepreneurs.</ListItem>
      <ListItem>Access resources and entrepreneurs</ListItem>
      <ListItem>Collaborate and scale projects</ListItem>
      <ListItem>Join events= and discussion</ListItem>
    </ul>
  );
}

export default List;
