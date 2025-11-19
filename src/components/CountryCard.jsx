// import { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";

// function CountryCard() {
//   const { code } = useParams();
//   const [country, setCountry] = useState(null);
//    const [border, setBorder] = useState([]);

//   useEffect(() => {
//     const fetchCountry = async () => {
//       const response = await fetch(
//         `https://restcountries.com/v3.1/alpha/${code}`
//       );
//       const data = await response.json();
//       console.log(data[0]);

//       setCountry(data[0]);


//       const fetchBorder = cuntryData.borders.map((border) => fetch(`https://restcountries.com/v3.1/alpha/${border}`)) 
//       .then((res) => res.json())
//       .then((data) => console.log(data[0])
//       )



//       setBorder(data);
//     //   const fetchBorder = await fetch(`https://restcountries.com/v3.1/name/${country.name.common}?fullText=true`);
//     //   const borderData = await fetchBorder.json();
//     //   setBorder(borderData);
//     };
//     fetchCountry();
//   }, [code, border]);
//   console.log(border);
  

//   if (!country) return <h2>Loading...</h2>;
//   return (
//     <>
//       <Link to="/">BACK </Link>
//         <h1>{country.name.common}</h1>
//         <img src={country.flags.png} alt={country.name.common} />
//         <h3>Population: {country.population}</h3>
//         {/* {country.borders.map(border => (
//                 <li>{border}</li>
//               ))} */}
//         {country.borders &&
//           country.borders.map((country) => <h3>{country}</h3>)}
     
//     </>
//   );
// }

// export default CountryCard;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
function CountryCard() {
    const {code} = useParams()
    const [country, setCountry] = useState(null);
    const [border, setBorder] = useState([]);

  useEffect(() => {
    const fetchCountry = async () => {
      const response = await fetch(
        `https://restcountries.com/v3.1/alpha/${code}`
      );
      const data = await response.json();
      console.log(data[0]);
      setCountry(data[0]);
    
    };
    fetchCountry();
  }, [code]);
  
  if(!country) return <h2>Loading...</h2>
  if(country) {
    const fetchBorder = country.borders.map((border) => (
      fetch(
        `https://restcountries.com/v3.1/alpha/${border}`
      )
      .then((res => res.json()))
      //.then((data => console.log(data)))
      .then((res => console.log(res[0].name)))
      //.then(setBorder(prevBorder => [...prevBorder, res]))
      ))
  }
  return (
    <>
      <Link to='/'>Back</Link>
      <h2>{country.name.common}</h2>
      <img src ={country.flags.png} />
      <h3>Population: {country.population}</h3>
      <h3>Region: {country.region}</h3>
      <h3>Capital: {country.capital}</h3>
      {country.borders && country.borders.map((country) => (
        <h4>{country}</h4>
      ) ) }
    </>
  );
}
export default CountryCard;
