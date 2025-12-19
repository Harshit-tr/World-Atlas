import { useEffect, useState } from "react";
import { fetchAllCountries } from "../api/countriesApi";
import { Link } from "react-router-dom";

const Countries = () => {
    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState("");
    const [region, setRegion] = useState("all");
    const [sortOrder, setSortOrder] = useState("");

    useEffect(() => {
        fetchAllCountries().then(setCountries);
    }, []);

    const handleSort = (order) => {
        if (sortOrder === order) {
            setSortOrder("");
        } else {
            setSortOrder(order);
        }
    };

    const filteredCountries = countries.filter((c) => {
        const matchesSearch = c.name.common
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesRegion =
            region === "all" || c.region === region;

        return matchesSearch && matchesRegion;
    });
    let sortedCountries = [...countries];

    if (sortOrder === "asc") {
        sortedCountries.sort((a, b) =>
            a.name.common.localeCompare(b.name.common)
        );
    } else if (sortOrder === "desc") {
        sortedCountries.sort((a, b) =>
            b.name.common.localeCompare(a.name.common)
        );
    }
    const displayCountries = sortOrder ? sortedCountries : filteredCountries;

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
            px-5 py-3
            rounded-full
            bg-black
            text-white
            border border-blue-500/40
            outline-none
            focus:ring-2 focus:ring-blue-500/40
          "
                />
                <div className="flex gap-6">
                    <button
                        onClick={() => handleSort("asc")}
                        className={`px-4 py-2 rounded-full border ${sortOrder === "asc"
                            ? "bg-blue-500 text-white"
                            : "bg-black text-white border-blue-500/40"
                            }`}
                    >
                        Asc
                    </button>

                    <button
                        onClick={() => handleSort("desc")}
                        className={`px-4 py-2 rounded-full border ${sortOrder === "desc"
                            ? "bg-blue-500 text-white"
                            : "bg-black text-white border-blue-500/40"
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
            border border-blue-500/40
            outline-none
            focus:ring-2 focus:ring-blue-500/40
          "
                >
                    <option value="all">All Continents</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">Americas</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                </select>

            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {displayCountries.map((c, i) => (
                    <div
                        key={i}
                        className="
              bg-black
              rounded-2xl
              px-2
              py-4
              min-h-[360px]
              flex flex-col
              gap-2
              border border-blue-500/40
              shadow-[0_0_20px_#1e40af]
              transition-transform
              hover:-translate-y-2
            "
                    >
                        <img
                            src={c.flags.svg}
                            alt={c.name.common}
                            className="h-32 w-full object-cover rounded-xl"
                        />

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

                        <div className="mt-auto pt-4">
                            <Link
                                to={`/country/${c.name.common}`}
                                className="text-blue-400 hover:underline"
                            >
                                Read More →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Countries;
