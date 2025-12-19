import countryFacts from "../api/countryData.json";

export const About = () => {
  return (
    <section className="py-16 bg-black text-white">

      <div className="max-w-4xl mx-auto text-center mb-12 px-4">
        <h2 className="text-3xl md:text-4xl font-bold leading-snug">
          Here are the Interesting Facts
          <br />
          we’re proud of
        </h2>
      </div>


      <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {countryFacts.map((country) => {
          const { id, countryName, capital, population, interestingFact } = country;

          return (
            <div
              key={id}
              className="bg-gradient-to-br from-blue-1000 via-blue-1000 to-blue-900 rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-semibold mb-2">{countryName}</h3>
              <p className="mb-1">
                <span className="font-semibold">Capital: </span>{capital}
              </p>
              <p className="mb-1">
                <span className="font-semibold">Population: </span>{population}
              </p>
              <p>
                <span className="font-semibold">Interesting Fact: </span>{interestingFact}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
