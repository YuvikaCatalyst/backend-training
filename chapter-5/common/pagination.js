const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

export function getPagination(query) {
  // Math.floor: 1.5 -> 1. "|| default": missing, "abc" (NaN) or 0 -> default
  let page = Math.floor(Number(query.page)) || DEFAULT_PAGE;
  let limit = Math.floor(Number(query.limit)) || DEFAULT_LIMIT;

  if (page < 1) page = DEFAULT_PAGE; 
  if (limit < 1) limit = DEFAULT_LIMIT; 
  if (limit > MAX_LIMIT) limit = MAX_LIMIT; 

  return { page, limit, skip: (page - 1) * limit };
}
