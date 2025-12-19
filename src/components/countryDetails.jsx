import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCountryByName } from "../api/countriesApi";

const CountryDetails = () => {
  const { name } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
   fetchCountryByName(name).then(setCountry);
  }, [name]);

  if (!country) return <p className="text-white">Loading...</p>;

 return (
  <div className="min-h-screen bg-black text-white px-6 py-12">
    <div className="max-w-6xl mx-auto">


      <button
        onClick={() => window.history.back()}
        className="
          mb-8
          px-6 py-2
          rounded-full
          border border-blue-500/40
          text-blue-400
          hover:bg-blue-500/10
        "
      >
        ← Go Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">


        <div>
          <img
            src={country.flags.svg}
            alt={country.name.common}
            className="
              w-full
              max-h-[320px]
              object-contain
              rounded-2xl
              border border-blue-500/30
              shadow-[0_0_30px_#1e40af]
            "
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">
            {country.name.common}
          </h1>

          <p><span className="text-gray-400">Capital:</span> {country.capital?.[0]}</p>
          <p><span className="text-gray-400">Region:</span> {country.region}</p>
          <p><span className="text-gray-400">Sub Region:</span> {country.subregion}</p>
          <p><span className="text-gray-400">Population:</span> {country.population.toLocaleString()}</p>

        </div>
      </div>
    </div>
  </div>
);
};

export default CountryDetails;
