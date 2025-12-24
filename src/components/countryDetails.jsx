import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCountryByName } from "../api/countriesApi";
import { useQuery } from "@tanstack/react-query";

const CountryDetails = () => {
  const { name } = useParams();
  const{data: country, isLoading, isError} = useQuery({
    queryKey: ['country', name],
    queryFn: () => fetchCountryByName(name),
    enabled: !!name,
  })

  if (!country) return <p className="text-white">Loading...</p>;

  const nativeName = country.name.nativeName
    ? Object.values(country.name.nativeName)[0].common
    : "N/A";

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => c.name)
        .join(", ")
    : "N/A";

  const tld = country.tld ? country.tld.join(", ") : "N/A";

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-7xl mx-auto mt-6 mb-6 min-h-[calc(100vh-160px)] p-10 md:p-14 lg:p-16 border border-white/20 rounded-3xl shadow-[inset_0_60px_120px_-60px_rgba(255,255,255,0.15)]">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <img
            src={country.flags.svg}
            alt={country.name.common}
            className="w-full max-h-[220px] object-contain rounded-2xl"
          />

          <div className="space-y-8" style={{fontFamily: 'urbanist, monospace'}}>
            <h1 className="text-3xl font-bold ">{country.name.common}</h1>

            <p><span className="text-gray-400">Native Name:</span> {nativeName}</p>
            <p><span className="text-gray-400">Capital:</span> {country.capital?.[0]}</p>
            <p><span className="text-gray-400">Region:</span> {country.region}</p>
            <p><span className="text-gray-400">Sub Region:</span> {country.subregion}</p>
            <p><span className="text-gray-400">Population:</span> {country.population.toLocaleString()}</p>
            <p><span className="text-gray-400">Top Level Domain:</span> {tld}</p>
            <p><span className="text-gray-400">Currencies:</span> {currencies}</p>
            <p><span className="text-gray-400">Languages:</span> {languages}</p>
          </div>
        </div>

        <div className="flex justify-end mt-12">
          <button
            onClick={() => window.history.back()}
            className="px-8 py-2 rounded-full border border-white shadow-[inset_0_60px_120px_-60px_rgba(255,255,255,0.15)]"
          >
            <u>Go Back</u>
          </button>
        </div>

      </div>
    </div>
  );
};

export default CountryDetails;
