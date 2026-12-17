export function hashRouting(locationHash) {
  const [route, queryString = ''] = locationHash.split("?");
  const objectHash = {
    route,
  }
  if(queryString){
    objectHash.query = "?" + queryString
  }else{
    objectHash.query = queryString
  }
  return objectHash
}

