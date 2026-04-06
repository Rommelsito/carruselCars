const CarruselCard = ({ titulo, source }) => {
  return (
    <article>
      <img src={source} alt={`Imagen de ${titulo}`} />
      <h3>{titulo}</h3>
    </article>
  );
};

const CarruselComponent = () => {
  const carruselData = [
    { titulo: "Ferrari SF90 Stradale", source: "src/assets/Ferrari.jpg" },
    { titulo: "Ford GT", source: "src/assets/Ford GTR.jpg" },
    { titulo: "Mclaren 720S", source: "src/assets/Mclaren 720S.jpg" },
    { titulo: "Nissan GT-R Nismo", source: "src/assets/Nissan GT-R.jpg" },
    { titulo: "Porshe 911 GT3 RS", source: "src/assets/porshe 911.jpg" },
  ];

  return (
    <section className="carrusel-container">
      {carruselData.map((value, index) => (
        <CarruselCard key={index} titulo={value.titulo} source={value.source} />
      ))}
    </section>
  );
};

export default CarruselComponent;
