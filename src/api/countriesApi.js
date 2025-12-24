import {axiosInstance} from './axiousInstance';
export const fetchAllCountries = async () => {
    const response = await axiosInstance.get('/all?fields=name,population,region,capital,flags');
    return response.data;
}

export const fetchCountryByName = async (name) => {
    const response = await axiosInstance.get(`/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`);
    return response.data[0];
}
