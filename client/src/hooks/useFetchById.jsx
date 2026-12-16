import { useQuery } from "@tanstack/react-query"
import api from "../configs/api"

const useFetchById = (queryKey, url, id, options) =>{
  const enrichedUrl = `${url}/${id}`
  return useQuery({
    queryKey: [...queryKey, id],
    queryFn: async() =>{
      const resp = await api.get(enrichedUrl)
      return resp.data
    },
    ...options
  })
}

export default useFetchById