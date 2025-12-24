import axios from 'axios';
export const axiosInstance = axios.create({
    baseURL: 'https://restcountries.com/v3.1/',
    timeout: 10000,
});

export const  fetchAllCountries = async () => {
    const res = await axiosInstance.get('all');
    return res.status === 200 ? res.data : [];
}

export const  fetchCountryByName = async (name) => {
    const res = await axiosInstance.get(`name/${name}?fullText=true`);
    return res.status === 200 ? res.data[0] : null;
}