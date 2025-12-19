import countryFacts from "../api/countryData.json";

export const About = () => {
  return (
    <section className="py-16 bg-black text-white" style={{ fontFamily: 'urbanist, monospace' }}>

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
              className="bg-gradient-to-br from-black via-black to-black border border-violet-600/30 rounded-4xl p-8 shadow-[inset_0_60px_120px_-60px_rgba(255,255,255,0.15)]"
            >
              <h3 className="text-xl font-semibold mb-2">{countryName}</h3>
              <p className="mb-1">
                <span className="font-semibold" style={{ color: "#727070ff", fontFamily: 'urbanist, monospace' }}>Capital: </span>{capital}
              </p>
              <p className="mb-1">
                <span className="font-semibold" style={{ color: "#727070ff", fontFamily: 'urbanist, monospace' }}>Population: </span>{population}
              </p>
              <p>
                <span className="font-semibold" style={{ color: "#727070ff", fontFamily: 'urbanist, monospace' }}>Interesting Fact: </span>{interestingFact}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
