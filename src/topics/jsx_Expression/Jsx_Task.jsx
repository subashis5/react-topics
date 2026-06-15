const Jsx_Task = () => {
  const stringVal = "Subashis";
  const numberVal = 2345;
  const isActive = true;

  const arr = ["Subashis", "Rinku", "Tinku", "Shinu", "Saurabh", "Shiv"];

  const obj = {
    name: "Subashis",
    Age: 20,
    Address: {
      City: "Basudebpur",
      Dist: "Bhadrak",
      State: "Odisha",
    },
  };
  const {
    name,
    Age,
    Address: { City, Dist, State },
  } = obj;
  return (
    <div>
      Jsx_Task // TASK
      {/* String  WE HAVE TO PRINT THAT IN {}
            Number
            Boolean
            Array
            Object */}
      <h2>String Value : {stringVal}</h2>
      <h2>Number Val : {numberVal}</h2>
      <h2>Active : {isActive ? "True" : "False"}</h2>
      <h2>
        <ol>
          {arr.map((ele) => {
            return <li>{ele}</li>;
          })}
        </ol>
      </h2>
      <h2>Name : {name}</h2>
      <h2>Age : {Age}</h2>
      <h2>Asddresses : </h2>
      <h3>City : {City}</h3>
      <h3>Dist : {Dist}</h3>
      <h3>State : {State}</h3>
    </div>
  );
};

export default Jsx_Task;
