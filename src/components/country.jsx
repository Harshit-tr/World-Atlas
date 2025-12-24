import { useEffect, useState } from "react";
import { fetchAllCountries } from "../api/countriesApi";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const Countries = () => {
    const [search, setSearch] = useState("");
    const [region, setRegion] = useState("all");
    const [sortOrder, setSortOrder] = useState("");

    const{data = [], isLoading, isError} = useQuery({
        queryKey: ['countries'],
        queryFn:fetchAllCountries,
    })

    const handleSort = (order) => {
    setSortOrder((prev) => (prev === order ? "" : order));
  };
     const filteredCountries = Array.isArray(data)
    ? data.filter((c) => {
        const matchesSearch = c.name.common
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchesRegion =
          region === "all" || c.region === region;

        return matchesSearch && matchesRegion;
      })
    : [];

   const displayCountries = [...filteredCountries].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.common.localeCompare(b.name.common);
    }
    if (sortOrder === "desc") {
      return b.name.common.localeCompare(a.name.common);
    }
    return 0; 
  });

    return (
        <div className="container mx-auto px-6 py-7">

            <div className="mb-10 flex flex-col sm:flex-row gap-4 justify-between">


                <input
                    type="text"
                    placeholder="Search country..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="
            w-full sm:w-80
            px-2 py-3
            bg-black
            text-white
            border border-white/50
          "
                />
                <div className="flex gap-6">
                    <button
                        onClick={() => handleSort("asc")}
                        className={`px-4 py-2 rounded-full border ${sortOrder === "asc"
                            ? "bg-white text-black"
                            : "bg-black text-white border-white/40"
                            }`}
                    >
                        Asc
                    </button>

                    <button
                        onClick={() => handleSort("desc")}
                        className={`px-4 py-2 rounded-full border ${sortOrder === "desc"
                            ? "bg-white text-black"
                            : "bg-black text-white border-white/40"
                            }`}
                    >
                        Desc
                    </button>
                </div>

                <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="
            w-full sm:w-56
            px-4 py-3
            rounded-full
            bg-black
            text-white
            border border-white/50
          "
                >
                    <option value="all">All</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">Americas</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                </select>

            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {displayCountries.map((c, i) => (
                    <div
                        key={i}
                        className="bg-black rounded-2xl mx-9 my-3 px-8 py-4 min-h-[200px] flex flex-col gap-2 border border-white/30">
                        <div className="flex justify-center">
                            <img
                                src={c.flags.svg}
                                alt={c.name.common}
                                className="h-36 w-56 object-cover"
                            />
                        </div>


                        <h2 className="text-lg font-semibold mt-4 text-white">
                            {c.name.common}
                        </h2>

                        <p className="text-sm text-gray-400">
                            Population: {c.population.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-400">
                            Region: {c.region}
                        </p>
                        <p className="text-sm text-gray-400">
                            Capital: {c.capital?.[0]}
                        </p>

                        <div className=" pt-2  ">
                            <Link
                                to={`/country/${c.name.common}`}
                                className="inline-block px-6 py-2 border border-white/30 rounded-2xl text-white "
                            >
                                Read More
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Countries;






