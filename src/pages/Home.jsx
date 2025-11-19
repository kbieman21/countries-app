import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [countries, setCountries] = useState([]);
  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags,cca3,borders`
        );
        // .then(res => res.json())
        // .then(data => setCountries(data)
        // )
        const data = await response.json();
         console.log(data);
        setCountries(data);
       
      } catch (error) {
        console.error(error);
      }
      
    };
    fetchCountry();
  }, []);

  return (
    <>
      <h1>All Countries</h1>
      {countries && countries.map((country) => (
        <Link to={`/country/${country.cca3}`}>
            <div>
                 <img src={country.flags.png} alt={country.name.common} />
            <h3>{country.name.common}</h3>
            </div>
           
        </Link>
      )
        
      )}
    </>
  );
}

export default Home;
