import airports from "./airports.json";

export interface Airport {
  city: string;
  country: string;
  airport: string;
  code: string;
}

const airportList = airports as Airport[];

// Smart search
export function getAirportByCity(city: string): Airport | null {
  const search = city.trim().toLowerCase();

  // Exact city match
  let airport = airportList.find(
    (a) => a.city?.toLowerCase() === search
  );

  if (airport) return airport;

  // Partial city match
  airport = airportList.find(
    (a) =>
      a.city?.toLowerCase().includes(search) ||
      search.includes(a.city?.toLowerCase())
  );

  if (airport) return airport;

  // Airport name match
  airport = airportList.find(
    (a) =>
      a.airport?.toLowerCase().includes(search) ||
      search.includes(a.airport?.toLowerCase())
  );

  if (airport) return airport;

  return null;
}

export function getAirportCode(city: string): string | null {
  return getAirportByCity(city)?.code ?? null;
}

export function getAirportByCode(code: string): Airport | null {
  return (
    airportList.find(
      (a) => a.code?.toUpperCase() === code.toUpperCase()
    ) || null
  );
}

export function searchAirport(query: string): Airport[] {
  const search = query.trim().toLowerCase();

  return airportList.filter(
    (a) =>
      a.city?.toLowerCase().includes(search) ||
      a.airport?.toLowerCase().includes(search) ||
      a.country?.toLowerCase().includes(search) ||
      a.code?.toLowerCase().includes(search)
  );
}