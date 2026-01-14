
type TitleProps = {
  name: string;
  age?: number;
};


const Title = ({name,age}:TitleProps) => {
  return (
    <div>
      <h5>hola mundo {name} con edad {age}</h5>
    </div>
  );
}

export default Title;
